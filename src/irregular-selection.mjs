/** Canonical classification of exception-bearing lemmas. UI filtering must use
 * the same predicate as matrix totals and CSV exports.
 * This module does not supply or infer an unreviewed full verb inventory.
 */
export const CLASSIFICATION_LAYERS = Object.freeze(['morphology','phonologyProsody','orthography','availability']);
const ACCEPTED = new Set(['accepted','reviewed']);

export function isQualifyingAssessment(a, {scopeId=null, includeAvailability=false, extended=false}={}) {
  if (!a || a.reviewStatus !== 'reviewed') return false;
  if (scopeId != null && a.scopeId !== scopeId) return false;
  return (a.realizations || []).some(r => {
    if (!r || r.availability === 'unknown' || r.availability === 'notApplicable') return false;
    if (r.normativeStatus && !ACCEPTED.has(r.normativeStatus)) return false;
    const layers = new Set(r.irregularityLayers || []);
    if (layers.has('morphology')) return true;
    if (includeAvailability && (layers.has('availability') || r.availability === 'gap')) return true;
    if (extended && (layers.has('orthography') || layers.has('phonologyProsody'))) return true;
    return false;
  });
}

/** Returns unique canonical lemma keys; never infer derivation from model names. */
export function irregularLemmaKeys(verbEntries, assessments, opts={}) {
  const eligible = new Set();
  const byId = new Map(verbEntries.map(v => [v.id,v]));
  for (const a of assessments) {
    if (!isQualifyingAssessment(a,opts)) continue;
    const verb = byId.get(a.verbId);
    if (verb?.countKey) eligible.add(verb.countKey);
  }
  return eligible;
}

export function filterIrregularVerbs(verbEntries, assessments, opts={}) {
  const keys = irregularLemmaKeys(verbEntries,assessments,opts);
  return verbEntries.filter(v => keys.has(v.countKey));
}

export function summarizeIrregularVerbs(verbEntries, assessments, opts={}) {
  const keys = irregularLemmaKeys(verbEntries,assessments,opts);
  const representative = new Map();
  for (const verb of verbEntries)
    if (keys.has(verb.countKey) && !representative.has(verb.countKey)) representative.set(verb.countKey,verb);
  const entries = [...representative.values()].sort((a,b)=>a.lemma.localeCompare(b.lemma,'es'));
  const byDerivation = {base:0,prefixedDerivative:0,otherDerived:0,unresolved:0};
  for (const v of entries) {
    const k=v.derivation?.kind;
    byDerivation[k && Object.hasOwn(byDerivation,k) ? k : 'unresolved']++;
  }
  return {count:entries.length,entries,byDerivation};
}
