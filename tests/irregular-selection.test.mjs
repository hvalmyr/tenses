import assert from 'node:assert/strict';
import {summarizeIrregularVerbs} from '../src/irregular-selection.mjs';
const verbs=[
{id:'tener',countKey:'tener',lemma:'tener',derivation:{kind:'base'}},
{id:'tener-reflex',countKey:'tener',lemma:'tener',derivation:{kind:'base'}},
{id:'mantener',countKey:'mantener',lemma:'mantener',derivation:{kind:'prefixedDerivative'}},
{id:'tocar',countKey:'tocar',lemma:'tocar',derivation:{kind:'base'}},
{id:'hablar',countKey:'hablar',lemma:'hablar',derivation:{kind:'base'}},
{id:'defective',countKey:'defective',lemma:'defective',derivation:{kind:'unresolved'}},
{id:'unreviewed',countKey:'unreviewed',lemma:'unreviewed',derivation:{kind:'base'}}
];
const mk=(verbId,layer,status='reviewed',availability='available')=>({verbId,scopeId:'es',reviewStatus:status,realizations:[{availability,irregularityLayers:[layer],normativeStatus:'accepted'}]});
const assessments=[mk('tener','morphology'),mk('tener-reflex','morphology'),mk('mantener','morphology'),mk('tocar','orthography'),mk('defective','availability','reviewed','gap'),mk('unreviewed','morphology','pending')];
let r=summarizeIrregularVerbs(verbs,assessments,{scopeId:'es'});
assert.equal(r.count,2);assert.deepEqual(r.entries.map(x=>x.lemma),['mantener','tener']);
assert.equal(r.byDerivation.base,1);assert.equal(r.byDerivation.prefixedDerivative,1);
r=summarizeIrregularVerbs(verbs,assessments,{scopeId:'es',includeAvailability:true});assert.equal(r.count,3);
r=summarizeIrregularVerbs(verbs,assessments,{scopeId:'es',extended:true});assert.equal(r.count,3);
r=summarizeIrregularVerbs(verbs,assessments,{scopeId:'es',extended:true,includeAvailability:true});assert.equal(r.count,4);
r=summarizeIrregularVerbs(verbs,assessments,{scopeId:'another'});assert.equal(r.count,0);
console.log('Irregular-only counting tests passed');
