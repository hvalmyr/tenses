// Automated comparison against the regular simulation of conjugate-esp 2.3.6.
// This is a new classifier, not the previously audited ChatGPT Sites dataset.
export const ROWS = [
 ['indicative.present','Indicativo','Presente'],['indicative.imperfect','Indicativo','PreteritoImperfecto'],['indicative.preterite','Indicativo','PreteritoIndefinido'],['indicative.future','Indicativo','FuturoImperfecto'],['indicative.conditional','Indicativo','CondicionalSimple'],
 ['indicative.presentPerfect','Indicativo','PreteritoPerfecto'],['indicative.pluperfect','Indicativo','PreteritoPluscuamperfecto'],['indicative.preteriteAnterior','Indicativo','PreteritoAnterior'],['indicative.futurePerfect','Indicativo','FuturoPerfecto'],['indicative.conditionalPerfect','Indicativo','CondicionalCompuesto'],
 ['subjunctive.present','Subjuntivo','Presente'],['subjunctive.imperfect','Subjuntivo','PreteritoImperfectoRa','PreteritoImperfectoSe'],['subjunctive.future','Subjuntivo','FuturoImperfecto'],['subjunctive.presentPerfect','Subjuntivo','PreteritoPerfecto'],['subjunctive.pluperfect','Subjuntivo','PreteritoPluscuamperfectoRa','PreteritoPluscuamperfectoSe'],['subjunctive.futurePerfect','Subjuntivo','FuturoPerfecto'],
 ['imperative.affirmative','Imperativo','Afirmativo'],['imperative.negative','Imperativo','Negativo'],['nonfinite.infinitive','Impersonal','Infinitivo'],['nonfinite.perfectInfinitive','Impersonal','Participio'],['nonfinite.gerund','Impersonal','Gerundio'],['nonfinite.perfectGerund','Impersonal','Participio'],['nonfinite.participle','Impersonal','Participio']
].map(([id,mood,...keys])=>({id,mood,keys}));
export const COMPOUNDS=new Set(['indicative.presentPerfect','indicative.pluperfect','indicative.preteriteAnterior','indicative.futurePerfect','indicative.conditionalPerfect','subjunctive.presentPerfect','subjunctive.pluperfect','subjunctive.futurePerfect','nonfinite.perfectInfinitive','nonfinite.perfectGerund']);
export const CATEGORIES=[
 ['exceptional','Exceptional forms','Исключительные формы','Formas excepcionales'],
 ['go','-go','-go','-go'],['zco','-zco','-zco','-zco'],['oy','-oy','-oy','-oy'],
 ['eie','e → ie','e → ie','e → ie'],['oue','o → ue','o → ue','o → ue'],['ei','e → i','e → i','e → i'],['ou','o → u','o → u','o → u'],['uue','u → ue','u → ue','u → ue'],['iie','i → ie','i → ie','i → ie'],
 ['strong','Strong past stem','Особая основа прошедшего','Raíz fuerte del pretérito'],['future','Future/conditional stem','Особая основа будущего','Raíz de futuro/condicional'],
 ['participle','Irregular participle','Неправильное причастие','Participio irregular'],['dual','Alternative participles','Варианты причастия','Participios alternativos'],['other','Other morphological change','Иное изменение формы','Otro cambio morfológico'],
 ['spelling','Spelling','Орфография','Ortografía'],['sound','Sound/stress','Звуки / ударение','Fonología / acento'],['gap','Restricted or missing forms','Дефектность / ограничения','Formas restringidas'],['unclassified','Unclassified difference','Не классифицировано','Sin clasificar']
].map(([id,en,ru,es])=>({id,en,ru,es}));
const set=(arr)=>new Set(arr);
export const MORPH=set(CATEGORIES.slice(0,15).map(c=>c.id));
const accents=s=>String(s).replace(/[áéíóú]/g,c=>({á:'a',é:'e',í:'i',ó:'o',ú:'u'}[c]));
const absent=s=>s==null||String(s).trim()===''||String(s).trim()==='-';
const variants=s=>String(s??'').split('/').map(x=>x.trim()).filter(x=>!absent(x));
function spellingExpected(lemma,expected){
 const plain=lemma.replace(/se$/,'');
 let s=expected;
 const changes=[[/car$/,/c(?=[eé])/g,'qu'],[/gar$/,/g(?=[eé])/g,'gu'],[/zar$/,/z(?=[eé])/g,'c'],[/g[ei]r$/,/g(?=[aoáó])/g,'j'],[/guir$/,/gu(?=[aoáó])/g,'g'],[/quir$/,/qu(?=[aoáó])/g,'c'],[/guar$/,/gu(?=[eé])/g,'gü'],[/cer$|cir$/,/c(?=[aoáó])/g,'z']];
 for(const [suffix,rx,to] of changes) if(suffix.test(plain)) s=s.replace(rx,to);
 return s;
}
function tagsFor(lemma,row,actual,expected){
 if(actual===expected||absent(expected))return [];
 if(absent(actual))return ['gap'];
 const a=accents(actual),e=accents(expected),sp=accents(spellingExpected(lemma,expected));
 if(a===e)return ['sound'];
 if(a===sp)return ['spelling'];
 if(a===e.replace(/([aeou])i(?=[aeiou])/g,'$1y')||a===e.replace(/(ñ|ll)i(?=[eo])/g,'$1'))return ['sound'];
 const tags=[];
 if(row==='nonfinite.participle')return ['participle'];
 if(/(?:future|conditional)$/.test(row)&&row.startsWith('indicative.'))tags.push('future');
 if(row==='indicative.preterite'||row==='subjunctive.imperfect'||row==='subjunctive.future'){
   if(/(?:anduv|estuv|tuv|hub|cup|sup|pus|pud|quis|vin|hic|hiz|dij|traj|duj)/.test(a)&&!/(?:anduv|estuv|tuv|hub|cup|sup|pus|pud|quis|vin|hic|hiz|dij|traj|duj)/.test(e))tags.push('strong');
 }
 if(/^(?:ser|ir|haber|dar|estar|ver)(?:se)?$/.test(lemma)&&!tags.length)tags.push('exceptional');
 if(/go(?:s)?$/.test(a)&&!/(?:go|gos)$/.test(e))tags.push('go');
 if(/zc[ao]/.test(a)&&! /zc[ao]/.test(e))tags.push('zco');
 if(/oy$/.test(a)&&!/oy$/.test(e))tags.push('oy');
 for(const [from,to,id] of [['e','ie','eie'],['o','ue','oue'],['e','i','ei'],['o','u','ou'],['u','ue','uue'],['i','ie','iie']]){
   for(let i=0;i<sp.length;i++) if(sp[i]===from&&sp.slice(0,i)+to+sp.slice(i+1)===a){tags.push(id);break;}
 }
 if(!tags.length)tags.push('other');
 return [...new Set(tags)];
}
export function normalizeInventory(raw){
 const all=new Set(raw);return raw.filter(v=>!v.endsWith('se')||!all.has(v.slice(0,-2))).sort((a,b)=>a.localeCompare(b,'es'));
}
function slotValues(table,row,region){
 if(!table)return [];
 const value=(k)=>table[row.mood]?.[k];
 let a=row.keys.flatMap(k=>Array.isArray(value(k))?value(k):[value(k)]);
 if(row.mood==='Imperativo'){
   a=[...a];
   const sub=table.Subjuntivo?.Presente||[];
   if(region!=='formal'){
     // Commands addressed as usted/ustedes use the present subjunctive.
     if(absent(a[2])&&!absent(sub[2]))a[2]=(row.id.endsWith('negative')?'no ':'')+sub[2];
     if(region==='castellano'&&absent(a[5])&&!absent(sub[5]))a[5]=(row.id.endsWith('negative')?'no ':'')+sub[5];
   }
 }
 if(row.id==='nonfinite.perfectInfinitive'||row.id==='nonfinite.perfectGerund'){
   const aux=row.id.endsWith('Infinitive')?'haber ':'habiendo ';
   a=[variants(a[0]).map(x=>aux+x).join('/')];
 }
 return a;
}
export function analyze(verb,results,region,simulate){
 const byRow={},forms={},models=new Set(),problems=[];
 for(const result of results){
   const model=result.info?.model;models.add(model||'?');
   let actual=result.conjugation;
   let regular;
   try{regular=simulate(verb,model,region)}catch(e){problems.push('baseline: '+String(e.message||e));}
   if(!regular){problems.push('missing baseline: '+model);continue;}
   // Current DPD: abolir is regular; upstream may retain an obsolete defective variant.
   if(verb==='abolir')actual=regular;
   // DPD correction: sobrescrito is the licensed participle.
   if(verb==='sobrescribir'){
     const fix=s=>typeof s==='string'?[...new Set(s.replace(/\bsobrescripto\b|\bsobrescribido\b/g,'sobrescrito').split('/'))].join('/'):s;
     actual={...actual,Impersonal:{...actual.Impersonal,Participio:'sobrescrito'}};
     for(const row of ROWS.filter(x=>COMPOUNDS.has(x.id)&&x.mood!=='Impersonal')){
       actual[row.mood]={...actual[row.mood]};
       for(const key of row.keys)if(Array.isArray(actual[row.mood][key]))actual[row.mood][key]=actual[row.mood][key].map(fix);
     }
   }
   const participles=variants(actual.Impersonal?.Participio),expectedPart=variants(regular.Impersonal?.Participio);
   const pTags=new Set();
   for(const p of participles)if(!expectedPart.includes(p))for(const tag of tagsFor(verb,'nonfinite.participle',p,expectedPart[0]??''))pTags.add(tag);
   if(participles.length>1&&pTags.has('participle'))pTags.add('dual');
   for(const row of ROWS){
     const x=slotValues(actual,row,region),y=slotValues(regular,row,region);
     const tags=new Set(),evidence=[];
     for(let i=0;i<Math.max(x.length,y.length);i++){
       const real=x[i],base=y[i];
       if(absent(real)&&!absent(base)){tags.add('gap');evidence.push({slot:i,actual:'—',expected:base,tags:['gap']});continue;}
       if(absent(real)||absent(base))continue;
       if(COMPOUNDS.has(row.id)||row.id==='nonfinite.participle'){
         if(pTags.size){for(const t of pTags)tags.add(t);evidence.push({slot:i,actual:real,expected:base,tags:[...pTags]});}
         continue;
       }
       for(const form of variants(real)){
         if(variants(base).includes(form))continue;
         const found=tagsFor(verb,row.id,form,variants(base)[0]??'');
         for(const t of found)tags.add(t);
         if(found.length)evidence.push({slot:i,actual:form,expected:base,tags:found});
       }
     }
     if(tags.size){byRow[row.id]??=new Set();for(const t of tags)byRow[row.id].add(t);}
     forms[row.id]??=[];forms[row.id].push({model,values:x,examples:evidence.slice(0,8)});
   }
 }
 return {lemma:verb,models:[...models],byRow:Object.fromEntries(Object.entries(byRow).map(([k,v])=>[k,[...v]])),forms,problems};
}
export function tagsOf(v,row='all'){
 return row==='all'?[...new Set(Object.values(v.byRow).flat())]:(v.byRow[row]||[]);
}
export function matches(v,{row='all',mode='morph',category='all'}={}){
 const tags=tagsOf(v,row);
 if(category!=='all')return tags.includes(category);
 return mode==='morph'?tags.some(t=>MORPH.has(t)):mode==='morphGap'?tags.some(t=>MORPH.has(t)||t==='gap'):tags.some(t=>t!=='unclassified');
}
