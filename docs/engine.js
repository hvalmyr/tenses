/* Verbo — immutable inventory indexes with lazy conjugation evidence. */
(function (root) {
  'use strict';
  const normalize = value => String(value == null ? '' : value).normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').replace(/\s+/g, ' ').trim();
  const unique = values => Array.from(new Set(values));
  const keyOf = verb => String(verb.countKey || verb.id);
  const caches = new WeakMap();
  const limitedSet = (map, key, value, limit = 64) => {
    if (map.size >= limit) map.delete(map.keys().next().value);
    map.set(key, value); return value;
  };
  const profileOf = (data, filters) => filters.profile || data.profiles?.[0]?.id || 'es-tuteo';
  const filterKey = (data, filters) => JSON.stringify([profileOf(data, filters), normalize(filters.query),
    filters.derivation || 'all', filters.cefr || 'all', filters.optional || 'all', filters.changeScope || (filters.irregularOnly ? 'morphology' : 'all')]);

  function createContext(data) {
    const groupMap = new Map();
    for (const verb of data.verbs || []) {
      const key = keyOf(verb);
      if (!groupMap.has(key)) groupMap.set(key, []);
      groupMap.get(key).push(verb);
    }
    const groups = Array.from(groupMap, ([key, entries]) => {
      const roles = unique(entries.map(verb => verb.kind === 'base' ? 'base' :
        ['prefixedDerivative', 'otherDerived'].includes(verb.kind) ? 'derived' : 'unresolved'));
      const kinds = unique(entries.map(verb => verb.kind));
      const role = roles.length === 1 ? roles[0] : 'unresolved';
      const kind = role === 'unresolved' || kinds.length > 1 ? 'unresolved' : entries[0].kind;
      return { key, entries, role: kind === 'unresolved' ? 'unresolved' : role,
        verb: { ...entries[0], countKey: key, kind, entryIds: entries.map(verb => verb.id) },
        metadataText: normalize(entries.map(v => [v.lemma, v.translation, v.patternId, v.familyId,
          v.baseVerbId, ...(v.aliases || []), ...(v.sourceEntryIds || [])].filter(Boolean).join(' ')).join(' ')) };
    }).sort((a, b) => a.verb.lemma.localeCompare(b.verb.lemma, 'es'));
    const groupById = new Map();
    groups.forEach((group, index) => { group.index = index; });
    for (const group of groups) {
      groupById.set(group.key, group);
      for (const entry of group.entries) groupById.set(entry.id, group);
    }
    return { data, groups, groupById, categoryMap: new Map((data.categories || []).map(c => [c.id, c])),
      groupIds: (data.groups || []).map(g => g.id), nodeIds: new Set((data.nodes || []).map(n => n.id)),
      profileIds: new Set((data.profiles || []).map(p => p.id)), summaries: new Map(), assessments: new Map(),
      targets: new Map(), filters: new Map(), cells: new Map(), overviews: new Map(), categorySearch: new Map() };
  }
  function context(data) {
    // Embedded fixtures may be edited by callers. Only the versioned adapter data is cached.
    if (typeof data.getSummary !== 'function' || typeof data.getAssessment !== 'function') return createContext(data);
    if (!caches.has(data)) caches.set(data, createContext(data));
    return caches.get(data);
  }
  function prepareProfile(ctx, profile) {
    if (ctx.activeProfile && ctx.activeProfile !== profile) {
      ctx.summaries.clear(); ctx.overviews.clear(); ctx.categorySearch.clear(); ctx.cells.clear(); ctx.assessments.clear();
    }
    ctx.activeProfile = profile;
  }
  function levelsOf(verb) {
    return (Array.isArray(verb.cefr) ? verb.cefr : [verb.cefr]).map(a => typeof a === 'string' ? a : a?.level)
      .filter(level => /^(A1|A2|B1|B2|C1|C2)$/.test(level || ''));
  }
  function targetOf(ctx, id = 'all') {
    if (ctx.targets.has(id)) return ctx.targets.get(id);
    let target;
    if (!id || id === 'all') target = { valid: true, ids: new Set(ctx.categoryMap.keys()), groups: ctx.groupIds };
    else if (ctx.groupIds.includes(id)) target = { valid: true,
      ids: new Set([...ctx.categoryMap.values()].filter(c => c.groupId === id).map(c => c.id)), groups: [id] };
    else if (!ctx.categoryMap.has(id)) target = { valid: false, ids: new Set(), groups: ctx.groupIds };
    else {
      const descendants = new Set([id]); let changed = true;
      while (changed) { changed = false; for (const item of ctx.categoryMap.values()) {
        if (descendants.has(item.parentId) && !descendants.has(item.id)) { descendants.add(item.id); changed = true; }
      } }
      target = { valid: true, ids: descendants,
        groups: unique([...ctx.categoryMap.values()].filter(c => descendants.has(c.id)).map(c => c.groupId)) };
    }
    ctx.targets.set(id, target); return target;
  }
  function uniqueRecords(records) {
    const result = new Map();
    for (const record of records) {
      const categoryIds = unique(record.categoryIds || []).sort();
      const key = JSON.stringify([record.surface, record.slot, record.variantId, categoryIds,
        record.availability, record.note, record.optional, record.normativeStatus]);
      if (result.has(key)) {
        const existing = result.get(key);
        existing.sourceIds = unique([...existing.sourceIds, ...(record.sourceIds || [])]);
      } else result.set(key, { ...record, categoryIds, sourceIds: unique(record.sourceIds || []) });
    }
    return [...result.values()];
  }
  function assessmentFor(ctx, group, profile, nodeId) {
    const key = `${profile}\0${nodeId}\0${group.key}`;
    if (ctx.assessments.has(key)) return ctx.assessments.get(key);
    const valid = ctx.nodeIds.has(nodeId) && (!ctx.profileIds.size || ctx.profileIds.has(profile));
    const assessments = group.entries.map(verb => valid ?
      (typeof ctx.data.getAssessment === 'function' ? ctx.data.getAssessment(verb.id, profile, nodeId) :
        verb.assessments?.[profile]?.[nodeId]) : undefined);
    const present = assessments.filter(Boolean);
    const result = {
      status: assessments.every(a => a && ['reviewed', 'classified'].includes(a.status)) ? 'reviewed' : 'pending',
      records: uniqueRecords(present.flatMap(a => a.records || [])),
      reviewedGroups: ctx.groupIds.filter(id => assessments.every(a => a &&
        (['reviewed', 'classified'].includes(a.status) || (a.reviewedGroups || []).includes(id)))),
      note: unique(present.map(a => a.note).filter(Boolean)).join(' '),
      obligationReviewed: assessments.every(a => a?.obligationReviewed === true)
    };
    return limitedSet(ctx.assessments, key, result, 6000);
  }
  function matchingRecords(ctx, assessment, target, filters) {
    return assessment.records.filter(record => {
      if (['unknown', 'notApplicable'].includes(record.availability)) return false;
      if (record.normativeStatus && record.normativeStatus !== 'accepted') return false;
      if (filters.optional === 'required' && record.obligatory !== true) return false;
      return (record.categoryIds || []).some(id => target.ids.has(id) &&
        (record.availability !== 'gap' || ctx.categoryMap.get(id)?.groupId === 'availability'));
    });
  }
  function summaryFor(ctx, group, profile, nodeId, filters = {}) {
    const key = `${profile}\0${nodeId}\0${filters.optional || 'all'}`;
    let row = ctx.summaries.get(key);
    if (!row) { row = []; ctx.summaries.set(key, row); }
    if (row[group.index]) return row[group.index];
    let result;
    if (typeof ctx.data.getSummary === 'function' && filters.optional !== 'required' &&
        ctx.nodeIds.has(nodeId) && (!ctx.profileIds.size || ctx.profileIds.has(profile))) {
      const parts = group.entries.map(v => ctx.data.getSummary(v.id, profile, nodeId));
      if (parts.length === 1 && parts[0]) {
        const part = parts[0];
        result = { categoryIds: part.categoryIds || [], complete: part.complete === true,
          reviewedGroups: part.complete ? ctx.groupIds : (part.reviewedGroups || []),
          available: part.available === true, hasEvidence: part.hasEvidence === true,
          sourceIds: part.sourceIds || [], obligationReviewed: part.obligationReviewed === true };
      } else result = {
        categoryIds: unique(parts.flatMap(s => s?.categoryIds || [])),
        complete: parts.every(s => s?.complete === true),
        reviewedGroups: ctx.groupIds.filter(id => parts.every(s => s && (s.complete || (s.reviewedGroups || []).includes(id)))),
        available: parts.some(s => s?.available === true), hasEvidence: parts.some(s => s?.hasEvidence === true),
        sourceIds: unique(parts.flatMap(s => s?.sourceIds || [])),
        obligationReviewed: parts.every(s => s?.obligationReviewed === true)
      };
    } else {
      const assessment = assessmentFor(ctx, group, profile, nodeId);
      const known = !assessment.records.some(r => r.availability === 'unknown');
      const obligation = filters.optional !== 'required' || assessment.obligationReviewed;
      result = {
        categoryIds: unique(matchingRecords(ctx, assessment, targetOf(ctx, 'all'), filters).flatMap(r => r.categoryIds)),
        complete: known && obligation && assessment.status === 'reviewed',
        reviewedGroups: known && obligation ? assessment.reviewedGroups : [],
        available: assessment.records.some(r => r.surface && !['unknown', 'notApplicable', 'gap'].includes(r.availability)),
        hasEvidence: assessment.records.length > 0,
        sourceIds: unique(assessment.records.flatMap(r => r.sourceIds || [])),
        obligationReviewed: assessment.obligationReviewed
      };
    }
    row[group.index] = result; return result;
  }
  const isComplete = (summary, target) => target.valid &&
    (summary.complete || target.groups.every(id => summary.reviewedGroups.includes(id)));
  function overviewFor(ctx, group, profile, filters = {}) {
    const key = `${profile}\0${group.key}\0${filters.optional || 'all'}`;
    if (ctx.overviews.has(key)) return ctx.overviews.get(key);
    const nodes = (ctx.data.nodes || []).map(node => ({ nodeId: node.id, ...summaryFor(ctx, group, profile, node.id, filters) }));
    const result = { verb: group.verb, profile, nodes,
      categoryIds: unique(nodes.flatMap(s => s.categoryIds)),
      completeNodes: nodes.filter(s => s.complete).length,
      markedNodes: nodes.filter(s => s.categoryIds.length).length };
    ctx.overviews.set(key, result); return result;
  }
  function categoryText(ctx, group, profile) {
    const key = `${profile}\0${group.key}`;
    if (!ctx.categorySearch.has(key)) {
      const ids = overviewFor(ctx, group, profile).categoryIds;
      ctx.categorySearch.set(key, normalize(ids.map(id => {
        const c = ctx.categoryMap.get(id); return c ? `${c.label} ${c.shortLabel || ''} ${c.id}` : '';
      }).join(' ')));
    }
    return ctx.categorySearch.get(key);
  }
  function filterGroups(ctx, filters = {}) {
    const key = filterKey(ctx.data, filters);
    if (ctx.filters.has(key)) return ctx.filters.get(key);
    const profile = profileOf(ctx.data, filters), terms = normalize(filters.query).split(' ').filter(Boolean);
    const groups = ctx.groups.filter(group => {
      if (['base', 'derived', 'unresolved'].includes(filters.derivation) && group.role !== filters.derivation) return false;
      if (filters.cefr && filters.cefr !== 'all') {
        const levels = unique(group.entries.flatMap(levelsOf));
        if (filters.cefr === 'unknown' ? levels.length > 0 : !levels.includes(filters.cefr)) return false;
      }
      const changeScope = filters.changeScope || (filters.irregularOnly ? 'morphology' : 'all');
      if (changeScope !== 'all' && !(ctx.data.nodes || []).some(node => {
        const ids = summaryFor(ctx, group, profile, node.id, filters).categoryIds;
        return changeScope === 'any' ? ids.length > 0 : ids.some(id => ctx.categoryMap.get(id)?.groupId === 'morphology');
      })) return false;
      if (!terms.length || terms.every(term => group.metadataText.includes(term))) return true;
      const fullText = group.metadataText + ' ' + categoryText(ctx, group, profile);
      return terms.every(term => fullText.includes(term));
    });
    return limitedSet(ctx.filters, key, groups, 48);
  }
  function filterVerbs(data, filters = {}) {
    filters = filters || {}; const ctx = context(data); prepareProfile(ctx, profileOf(data, filters));
    return filterGroups(ctx, filters).map(g => g.verb);
  }
  class LazyMatch {
    constructor(ctx, group, query, summary) {
      this.verb = group.verb; this.summary = summary;
      Object.defineProperties(this, { _ctx: { value: ctx }, _group: { value: group }, _query: { value: query },
        _evidence: { value: null, writable: true } });
    }
    get assessment() { return assessmentFor(this._ctx, this._group, this._query.profile, this._query.nodeId); }
    get records() { return this._evidence || (this._evidence = matchingRecords(this._ctx, this.assessment, this._query.target, this._query.filters)); }
    toJSON() { return { verb: this.verb, summary: this.summary, records: this.records, assessment: this.assessment }; }
  }
  function cell(data, nodeId, categoryOrGroupId = 'all', filters = {}) {
    filters = filters || {};
    const ctx = context(data), profile = profileOf(data, filters);
    prepareProfile(ctx, profile);
    const cacheKey = `${filterKey(data, filters)}\0${nodeId}\0${categoryOrGroupId}`;
    if (ctx.cells.has(cacheKey)) return ctx.cells.get(cacheKey);
    const groups = filterGroups(ctx, filters);
    const rawTarget = targetOf(ctx, categoryOrGroupId), target = { ...rawTarget, valid: rawTarget.valid && ctx.nodeIds.has(nodeId) };
    const matchingGroups = [], pendingVerbs = []; let reviewed = 0, base = 0, derived = 0, unresolved = 0, available = 0;
    const summaryKey = `${profile}\0${nodeId}\0${filters.optional || 'all'}`;
    let summaryRow = ctx.summaries.get(summaryKey);
    if (!summaryRow) { summaryRow = []; ctx.summaries.set(summaryKey, summaryRow); }
    for (const group of groups) {
      const summary = summaryRow[group.index] || summaryFor(ctx, group, profile, nodeId, filters);
      if (isComplete(summary, target)) reviewed++; else pendingVerbs.push(group.verb);
      if (summary.available) available++;
      if (target.valid && summary.categoryIds.some(id => target.ids.has(id))) {
        matchingGroups.push(group);
        if (group.role === 'base') base++; else if (group.role === 'derived') derived++; else unresolved++;
      }
    }
    const count = matchingGroups.length, denominator = groups.length, complete = target.valid && pendingVerbs.length === 0;
    let matches;
    const query = { nodeId, profile, target, filters };
    const result = { nodeId, categoryId: categoryOrGroupId || 'all', count, denominator, reviewed,
      pending: pendingVerbs.length, complete, percentage: complete && denominator > 0 ? 100 * count / denominator : null,
      availableDenominator: available, base, derived, unresolved, pendingVerbs,
      label: complete ? String(count) : count ? `≥${count}` : '—', validTarget: target.valid,
      denominatorLabel: 'canonical inventory lemmas', profile };
    Object.defineProperty(result, 'matches', { enumerable: true, get: () => matches || (matches = matchingGroups.map(group =>
      new LazyMatch(ctx, group, query, summaryFor(ctx, group, profile, nodeId, filters)))) });
    return limitedSet(ctx.cells, cacheKey, result, 1200);
  }
  function verbOverview(data, verbId, filters = {}) {
    const ctx = context(data), group = ctx.groupById.get(verbId);
    prepareProfile(ctx, profileOf(data, filters));
    return group ? overviewFor(ctx, group, profileOf(data, filters), filters) : null;
  }
  function verbSummary(data, verbId, filters = {}) {
    filters = filters || {};
    const ctx = context(data), group = ctx.groupById.get(verbId); if (!group) return null;
    const profile = profileOf(data, filters), target = targetOf(ctx, 'all');
    prepareProfile(ctx, profile);
    const nodes = (data.nodes || []).map(node => {
      const summary = summaryFor(ctx, group, profile, node.id, filters), assessment = assessmentFor(ctx, group, profile, node.id);
      const markedRecords = matchingRecords(ctx, assessment, target, filters), categoryIds = summary.categoryIds;
      const complete = isComplete(summary, target);
      return { node, nodeId: node.id, assessment, records: assessment.records, markedRecords,
        categoryIds, categories: categoryIds.map(id => ctx.categoryMap.get(id)).filter(Boolean), complete,
        status: complete ? 'reviewed' : 'pending', hasEvidence: assessment.records.length > 0,
        sourceIds: unique(assessment.records.flatMap(r => r.sourceIds || [])) };
    });
    const sourceIds = unique([...group.entries.flatMap(v => v.sources || []), ...nodes.flatMap(n => n.sourceIds)]);
    return { verb: group.verb, profile, nodes, rows: nodes, reviewedNodes: nodes.filter(n => n.complete).length,
      pendingNodes: nodes.filter(n => !n.complete).length, markedNodes: nodes.filter(n => n.categoryIds.length).length,
      categoryIds: unique(nodes.flatMap(n => n.categoryIds)), sourceIds,
      sources: (data.sources || []).filter(s => sourceIds.includes(s.id)) };
  }
  function coverage(data, profile) {
    const ctx = context(data); let complete = 0, available = 0;
    prepareProfile(ctx, profile || profileOf(data, {}));
    for (const group of ctx.groups) for (const node of data.nodes || []) {
      const summary = summaryFor(ctx, group, profile || profileOf(data, {}), node.id);
      if (summary.complete) complete++; if (summary.available) available++;
    }
    return { complete, available, total: ctx.groups.length * (data.nodes || []).length, lemmas: ctx.groups.length };
  }
  function csv(rows) {
    if (!Array.isArray(rows) || !rows.length) return '';
    let table = rows;
    if (rows[0] && typeof rows[0] === 'object' && !Array.isArray(rows[0])) {
      const headers = unique(rows.flatMap(row => Object.keys(row || {})));
      table = [headers, ...rows.map(row => headers.map(header => row?.[header]))];
    }
    const encode = value => {
      if (value == null) return '';
      let text = typeof value === 'object' ? JSON.stringify(value) : String(value);
      if (typeof value === 'string' && /^[\s]*[=+@-]/.test(text)) text = "'" + text;
      return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
    };
    return table.map(row => (Array.isArray(row) ? row : [row]).map(encode).join(',')).join('\r\n') + '\r\n';
  }
  root.AtlasEngine = Object.freeze({ filterVerbs, cell, verbSummary, verbOverview, coverage, csv, normalize,
    clearCache: data => caches.delete(data) });
})(globalThis);
