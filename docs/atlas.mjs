import {TENSE_LABELS} from './i18n.js';
import {ROWS,CATEGORIES,MORPH,COMPOUNDS,normalizeInventory,analyze,matches,tagsOf} from './core.mjs';
import {GLOSSES,BASE,DERIVED,glossFor,lookup} from './dictionary.mjs';
const $=id=>document.getElementById(id);
const text=(id,value)=>$(id).textContent=value;
const make=(tag,content,cls)=>{const e=document.createElement(tag);if(content!=null)e.textContent=content;if(cls)e.className=cls;return e;};
const M={
ru:{title:'Неправильные испанские глаголы',subtitle:'Все времена и формы · русский и английский · только исключения',lang:'Язык',count:'Исключения в выборке',inventory:'Проверено программой',rows:'Времён и форм',mode:'Тип',region:'Обращение',derivation:'Происхождение',modes:['Морфология','Морфология + дефектность','Все отклонения'],derivations:['Все','Непроизводные','Производные','Не установлено'],matrix:'Матрица исключений',list:'Глаголы',expand:'Все категории',collapse:'Свернуть категории',reset:'Все времена',search:'Глагол / RU / EN',all:'Все',morph:'Морфология',loading:'Загружаю библиотеку спряжения…',progress:'Анализ исходного списка',done:'Автоматический анализ завершён',error:'Библиотека недоступна. Ниже учебные значения; матрица и полные списки недоступны.',matrixNote:'Нажмите число, чтобы открыть соответствующий список. Суммы категорий пересекаются; в общей колонке глаголы не дублируются.',method:'Новая автоматическая классификация по регулярной симуляции версии 2.3.6. Это не нормативный аудит прежнего атласа. Морфологические категории эвристические; модель спряжения не означает происхождение. Сложные времена учитывают лексическое причастие; ограничения по формам учитываются отдельно. Русские и английские статьи загружаются из Wiktionary для видимых карточек без перевода и при раскрытии карточки; краткие встроенные переводы — учебные, неполные.',none:'Нет совпадений',details:'Формы и значения',hide:'Свернуть',dictionary:'Полные словарные значения',fetch:'Загрузить RU / EN',missing:'Нет доступного словарного значения',failed:'Ошибка загрузки словаря',loadingDef:'Загрузка…',source:'Источник',sample:'Учебный список (не полный)',noForms:'Нет форм: библиотека не загружена.',base:'Непроизводный',derived:'Производный',unresolved:'Происхождение не установлено',model:'Модель',sampleGloss:'Краткие учебные значения',reference:'Регулярная форма',select:'Выборка',errors:'Ошибок / неоценённых записей',partial:'Подсчёт ещё не завершён',groups:['Изъявительное','Сослагательное','Повелительное','Неличные формы']},
en:{title:'Spanish irregular verbs',subtitle:'Every tense and form · Russian and English · exceptions only',lang:'Language',count:'Exceptions in selection',inventory:'Analyzed by program',rows:'Tense/form views',mode:'Coverage',region:'Address',derivation:'Ancestry',modes:['Morphology','Morphology + gaps','All differences'],derivations:['All','Base','Derived','Unresolved'],matrix:'Exception matrix',list:'Verbs',expand:'All categories',collapse:'Collapse categories',reset:'All tenses',search:'Verb / RU / EN',all:'All',morph:'Morphology',loading:'Loading conjugation library…',progress:'Analyzing source inventory',done:'Automated analysis complete',error:'Library unavailable. Learning glosses below; matrix and full lists are unavailable.',matrixNote:'Select a count to see the matching list. Categories overlap; the total deduplicates lemmas.',method:'New automated classification against the regular simulation in 2.3.6, not the previous normative audit. Morphological category tags are heuristic; conjugation models are not ancestry. Compound rows count the lexical participle, with gaps separately. Russian and English articles are fetched from Wiktionary for visible cards without learning glosses, or when a card is opened; embedded glosses are concise and incomplete.',none:'No matches',details:'Forms and meanings',hide:'Collapse',dictionary:'Dictionary meanings',fetch:'Load RU / EN',missing:'No available dictionary sense',failed:'Dictionary request failed',loadingDef:'Loading…',source:'Source',sample:'Learning sample (not exhaustive)',noForms:'Forms unavailable: library not loaded.',base:'Base',derived:'Derived',unresolved:'Unresolved ancestry',model:'Model',sampleGloss:'Short learning glosses',reference:'Regular baseline',select:'Selection',errors:'Errors / unassessed entries',partial:'Analysis not finished',groups:['Indicative','Subjunctive','Imperative','Non-finite forms']},
es:{title:'Verbos irregulares españoles',subtitle:'Todos los tiempos y formas · ruso e inglés · solo excepciones',lang:'Idioma',count:'Excepciones seleccionadas',inventory:'Analizados por el programa',rows:'Tiempos y formas',mode:'Cobertura',region:'Tratamiento',derivation:'Derivación',modes:['Morfología','Morfología + restricciones','Todos los cambios'],derivations:['Todos','Base','Derivados','Sin resolver'],matrix:'Matriz de excepciones',list:'Verbos',expand:'Todas las categorías',collapse:'Contraer categorías',reset:'Todos los tiempos',search:'Verbo / RU / EN',all:'Total',morph:'Morfología',loading:'Cargando biblioteca…',progress:'Analizando inventario',done:'Análisis automático finalizado',error:'Biblioteca no disponible. Glosas de aprendizaje; matriz e inventario completo no disponibles.',matrixNote:'Seleccione un número para ver la lista. Las categorías se solapan; el total elimina duplicados.',method:'Clasificación automática nueva según la simulación regular de 2.3.6; no es la revisión normativa anterior. Las etiquetas morfológicas son heurísticas. En los tiempos compuestos se cuenta el participio léxico; las restricciones se cuentan por separado. Wiktionary en ruso e inglés para tarjetas visibles sin glosas y al abrirlas; glosas breves no exhaustivas.',none:'Sin coincidencias',details:'Formas y significados',hide:'Contraer',dictionary:'Definiciones',fetch:'Cargar RU / EN',missing:'No hay definición disponible',failed:'Error de consulta',loadingDef:'Cargando…',source:'Fuente',sample:'Muestra didáctica (no exhaustiva)',noForms:'Formas no disponibles.',base:'Base',derived:'Derivado',unresolved:'Derivación sin resolver',model:'Modelo',sampleGloss:'Glosas didácticas breves',reference:'Forma regular',select:'Selección',errors:'Errores / sin evaluar',partial:'Análisis incompleto',groups:['Indicativo','Subjuntivo','Imperativo','Formas no personales']}
};
let lang=localStorage.getItem('atlas-lang')||'ru';if(!M[lang])lang='ru';$('lang').value=lang;
let state={row:'all',category:'all',page:0,expanded:false};
let data=[],allInventory=0,scanned=0,errors=0,phase='loading',engine=null,inventory=[],run=0,defs=0;
const pageSize=10;
const fallbackMorph=new Set('abrir acertar acordar adquirir advertir agradecer almorzar andar aparecer apretar aprobar asir atender atraer avergonzar bendecir caber caer calentar ceñir cerrar cocer colgar comenzar competir componer conducir conocer conseguir consentir contar contener contradecir convertir corregir costar crecer cubrir dar decir defender deshacer despertar despedir devolver disponer disolver doler dormir elegir empezar encender encontrar entender envolver erguir errar escribir establecer estar exponer extender forzar freír haber hacer helar herir hervir impedir imponer imprimir inducir introducir ir jugar lucir maldecir mantener medir mentir moler morder morir mostrar mover nacer negar obtener ofrecer oír oler oponer parecer pedir pensar perder poder poner predecir preferir probar producir proponer querer reconocer recordar reducir regar reír rehacer remover repetir reponer requerir resolver retener revolver romper saber salir satisfacer seguir sentar sentir ser servir soler soltar sonar soñar sostener sugerir suponer tener tender teñir torcer traducir traer tropezar valer venir ver verter vestir volar volcar volver yacer'.split(' '));
let pendingDefinitions=[],activeDefinitions=0;
function pumpDefinitions(){
 while(activeDefinitions<2&&pendingDefinitions.length){
   const {card,load}=pendingDefinitions.shift();
   if(!card.isConnected)continue;
   activeDefinitions++;Promise.resolve(load()).catch(console.warn).finally(()=>{activeDefinitions--;pumpDefinitions();});
 }
}
const visibleDefinitions=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
   visibleDefinitions.unobserve(entry.target);
   if(entry.target.loadMeanings){pendingDefinitions.push({card:entry.target,load:entry.target.loadMeanings});pumpDefinitions();}
 }
},{rootMargin:'100px'}):null;
const tr=()=>M[lang];
const rowLabel=id=>id==='all'?tr().all:(TENSE_LABELS.find(r=>r.id===id)?.[lang]??id);
const catLabel=id=>id==='all'?tr().all:id==='morph'?tr().morph:(CATEGORIES.find(c=>c.id===id)?.[lang]??id);
const derivation=lemma=>BASE.has(lemma)?'base':DERIVED[lemma]?'derived':'unresolved';
const normalize=s=>String(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
function queryFilter(v){
 const q=normalize($('query').value.trim());const d=$('derivation').value;const g=glossFor(v.lemma);
 return (d==='all'||derivation(v.lemma)===d)&&(!q||[v.lemma,g?.ru,g?.en,...(v.models||[])].some(s=>s&&normalize(s).includes(q)));
}
const eligible=()=>data.filter(queryFilter);
const current=()=>eligible().filter(v=>matches(v,{row:state.row,mode:$('mode').value,category:state.category}));
const displayCount=n=>phase==='scanning'?(n?'≥'+n:'—'):phase==='error'?'—':String(n);
function setUI(){
 const t=tr();document.documentElement.lang=lang;
 for(const [id,key] of Object.entries({title:'title',subtitle:'subtitle',langLabel:'lang',countLabel:'count',inventoryLabel:'inventory',rowsLabel:'rows',modeLabel:'mode',regionLabel:'region',derivationLabel:'derivation',matrixTitle:'matrix',listTitle:'list',matrixNote:'matrixNote',reset:'reset',method:'method'}))text(id,t[key]);
 $('query').placeholder=t.search;
 [...$('mode').options].forEach((o,i)=>o.textContent=t.modes[i]);[...$('derivation').options].forEach((o,i)=>o.textContent=t.derivations[i]);
 text('expand',state.expanded?t.collapse:t.expand);
}
function status(){
 const t=tr();
 const message=phase==='loading'?t.loading:phase==='error'?t.error:phase==='scanning'?t.progress+' '+scanned.toLocaleString(lang)+' / '+allInventory.toLocaleString(lang):t.done+' · '+t.errors+': '+errors;
 text('status',message);text('inventory',phase==='error'?'—':scanned.toLocaleString(lang)+' / '+(allInventory?allInventory.toLocaleString(lang):'—'));
}
function matrix(){
 const table=$('matrix');table.replaceChildren();const vs=eligible(),mode=$('mode').value;
 const cols=state.expanded?['all',...CATEGORIES.map(c=>c.id)]:['all','morph','spelling','sound','gap'];
 const thead=make('thead'),head=make('tr');head.append(make('th',tr().matrix));
 for(const c of cols)head.append(make('th',catLabel(c)));thead.append(head);table.append(thead);
 const body=make('tbody');let group=-1;
 for(const r of [{id:'all',mood:'all'},...ROWS]){
   const g=['Indicativo','Subjuntivo','Imperativo','Impersonal'].indexOf(r.mood);
   if(g>=0&&g!==group){group=g;const row=make('tr',null,'group'),td=make('td',tr().groups[g]);td.colSpan=cols.length+1;row.append(td);body.append(row);}
   const row=make('tr');row.append(make('td',rowLabel(r.id)));
   for(const c of cols){
     const n=phase==='error'?0:vs.reduce((s,v)=>s+Number(c==='morph'?matches(v,{row:r.id,mode:'morph'}):matches(v,{row:r.id,mode,category:c})),0);
     const td=make('td'),btn=make('button',displayCount(n),n?'':'zero');btn.disabled=phase==='error';
     if(state.row===r.id&&state.category===c)btn.classList.add('active');
     btn.onclick=()=>{state.row=r.id;state.category=c==='morph'?'all':c;if(c==='morph')$('mode').value='morph';state.page=0;render();};td.append(btn);row.append(td);
   }body.append(row);
 }
 table.append(body);
}
function sourceLink(lang,lemma,revision){
 const u='https://'+lang+'.wiktionary.org/wiki/'+encodeURIComponent(lemma)+(revision?'?oldid='+revision:'');
 const a=make('a','Wiktionary '+lang.toUpperCase(),'source');a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function meaningBox(label,value){
 const box=make('div');box.append(make('span',label),make('div',value));return box;
}
function createVerb(v){
 const t=tr(),card=make('article',null,'verb'),head=make('div',null,'verbHead'),name=make('div'),lem=make('span',v.lemma,'lemma');name.append(lem,document.createTextNode(' '),make('span',t[derivation(v.lemma)],'tag'));head.append(name);
 const btn=make('button',t.details);head.append(btn);card.append(head);
 if(v.models?.length)card.append(make('div',t.model+': '+v.models.join(' / ')+' · 2.3.6','small muted'));
 const g=glossFor(v.lemma);const meanings=make('div',null,'meaning');
 const ru=meaningBox('RU',g?.ru||t.fetch),en=meaningBox('EN',g?.en||t.fetch);meanings.append(ru,en);card.append(meanings);
 if(g)card.append(make('div',t.sampleGloss,'small muted'));
 const tags=tagsOf(v,state.row);
 if(tags.length){const tagrow=make('div',null,'small muted');tagrow.style.marginTop='6px';tagrow.textContent=tags.map(catLabel).join(' · ');card.append(tagrow);}
 const details=make('div',null,'details');details.hidden=true;card.append(details);
 let loaded=false;
 async function loadDefinitions(){
   if(loaded)return;loaded=true;const marker=make('div',t.loadingDef,'muted small');details.prepend(marker);
   const results=await Promise.all(['ru','en'].map(l=>lookup(v.lemma,l)));
   marker.remove();
   const panel=make('div',null,'meaning');
   results.forEach((result,i)=>{
     const l=['ru','en'][i],entry=make('div');entry.append(make('span',l.toUpperCase()));
     if(result.senses.length){const ul=make('ol');for(const s of result.senses)ul.append(make('li',s));entry.append(ul);if(!g?.[l]){const dest=i===0?ru:en;dest.lastElementChild.textContent=result.senses[0];}}
     else{entry.append(make('p',result.status==='error'?t.failed:t.missing,'muted'));if(!g?.[l]){const dest=i===0?ru:en;dest.lastElementChild.textContent=result.status==='error'?t.failed:t.missing;}}
     entry.append(sourceLink(l,v.lemma,result.revision));panel.append(entry);
   });details.prepend(panel);
 }
 btn.onclick=()=>{
   details.hidden=!details.hidden;btn.textContent=details.hidden?t.details:t.hide;if(details.hidden)return;
   if(!details.dataset.built){details.dataset.built='yes';const links=make('p',null,'small');const rae=make('a','RAE / DLE');rae.href='https://dle.rae.es/'+encodeURIComponent(v.lemma);rae.target='_blank';rae.rel='noopener noreferrer';links.append(rae,document.createTextNode(' · '),sourceLink('ru',v.lemma),document.createTextNode(' · '),sourceLink('en',v.lemma));details.append(links);
     const box=make('div',null,'forms');
     for(const r of ROWS.filter(r=>state.row==='all'||r.id===state.row)){
       const fs=v.forms?.[r.id];if(!fs?.length)continue;const line=make('div',null,'formRow');line.append(make('strong',rowLabel(r.id)));
       for(const f of fs){line.append(make('p',f.values.filter(x=>x&&x!=='-').join(' · ')));for(const e of f.examples||[])line.append(make('p',e.actual+' ← '+e.expected+' ('+e.tags.map(catLabel).join(', ')+')','muted small'));}box.append(line);
     }
     if(!box.children.length)box.append(make('div',t.noForms,'muted small'));details.append(box);
   }
   loadDefinitions();
 };
 // Missing embedded glosses are explicitly marked until the dictionary is queried.
 if(!g){ru.style.cursor=en.style.cursor='pointer';ru.onclick=en.onclick=()=>{if(details.hidden)btn.click();};if(phase==='done'||phase==='error'){card.loadMeanings=loadDefinitions;if(visibleDefinitions)visibleDefinitions.observe(card);else queueMicrotask(()=>{if(card.isConnected){pendingDefinitions.push({card,load:loadDefinitions});pumpDefinitions();}});}}
 return card;
}
function list(){
 const t=tr();const vs=phase==='error'?Object.keys(GLOSSES).filter(v=>fallbackMorph.has(v)).map(lemma=>({lemma,models:[],byRow:{},forms:{}})).filter(queryFilter):current();
 const pages=Math.max(1,Math.ceil(vs.length/pageSize));state.page=Math.max(0,Math.min(state.page,pages-1));for(const node of $('list').children)visibleDefinitions?.unobserve(node);$('list').replaceChildren();
 text('selection',(phase==='error'?t.sample:rowLabel(state.row)+' · '+catLabel(state.category))+' · '+(phase==='scanning'?'≥':'')+vs.length.toLocaleString(lang));
 text('count',displayCount(phase==='error'?0:vs.length));
 for(const v of vs.slice(state.page*pageSize,(state.page+1)*pageSize))$('list').append(createVerb(v));
 if(!vs.length)$('list').append(make('p',phase==='scanning'?t.partial:t.none,'muted'));
 text('page',(state.page+1)+' / '+pages);$('prev').disabled=state.page===0;$('next').disabled=state.page===pages-1;$('csv').disabled=phase!=='done';
}
function render(){setUI();status();matrix();list();}
function download(){
 const vs=current();const quote=x=>'"'+String(x??'').replace(/"/g,'""')+'"';
 const content=['lemma,ru_learning_gloss,en_learning_gloss,ancestry,models,categories',...vs.map(v=>[v.lemma,glossFor(v.lemma)?.ru,glossFor(v.lemma)?.en,derivation(v.lemma),v.models.join('|'),tagsOf(v,state.row).join('|')].map(quote).join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob(['\ufeff'+content],{type:'text/csv;charset=utf-8'}));const a=make('a');a.href=url;a.download='tenses-exceptions.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
$('lang').onchange=()=>{lang=$('lang').value;localStorage.setItem('atlas-lang',lang);render();};$('query').oninput=()=>{state.page=0;render();};$('derivation').onchange=()=>{state.page=0;render();};$('mode').onchange=()=>{state.category='all';state.page=0;render();};
$('expand').onclick=()=>{state.expanded=!state.expanded;render();};$('reset').onclick=()=>{state.row='all';state.category='all';state.page=0;render();};
$('prev').onclick=()=>{state.page--;list();};$('next').onclick=()=>{state.page++;list();};$('csv').onclick=download;
$('region').onchange=()=>{state.row='all';state.category='all';state.page=0;if(engine)scan();};
async function scan(){
 const thisRun=++run;phase='scanning';data=[];scanned=0;errors=0;allInventory=inventory.length;render();
 const region=$('region').value;
 // Internal factory adapter checked against documented regular-simulation design.
 const factory=engine.factory;
 if(!factory||typeof factory.getModel!=='function'){phase='error';render();return;}
 const simulate=(verb,model,profile)=>factory.getModel(verb,model,profile,{},true).getConjugation();
 for(let i=0;i<inventory.length;i++){
   if(thisRun!==run)return;
   const lemma=inventory[i];
   try{
     const results=engine.conjugateSync(lemma,region);
     if(!Array.isArray(results)||!results.length)errors++;
     else{const v=analyze(lemma,results,region,simulate);if(v.problems.length)errors++;if(Object.keys(v.byRow).length)data.push(v);}
   }catch(e){errors++;}
   scanned++;
   if(i%200===199){status();await new Promise(r=>setTimeout(r,0));}
   if(i%1200===1199){render();await new Promise(r=>setTimeout(r,0));}
 }
 if(thisRun!==run)return;phase='done';render();
}
async function start(){
 render();
 for(const url of ['https://esm.sh/@jirimracek/conjugate-esp@2.3.6?bundle','https://cdn.jsdelivr.net/npm/@jirimracek/conjugate-esp@2.3.6/+esm']){
   try{
     const m=await import(url);const Constructor=m.Conjugator||m.default?.Conjugator;
     if(!Constructor)throw Error('Missing Conjugator');
     const c=new Constructor('2010');c.useHighlight(false);
     const raw=c.getVerbListSync();if(!Array.isArray(raw)||raw.length<10000)throw Error('Source inventory too short');
     // Cache the source list; the upstream conjugator sorts it on each call.
     const rawSet=new Set(raw);Object.defineProperty(raw,'includes',{value:v=>rawSet.has(v),configurable:true});
     c.getVerbListSync=()=>raw;
     if(!c.factory?.getModel)throw Error('Regular simulation unavailable');
     const test=c.conjugateSync('tener','castellano');if(!Array.isArray(test)||!test.length)throw Error('Source self-test failed');
     const smoke=analyze('tener',test,'castellano',(v,m,r)=>c.factory.getModel(v,m,r,{},true).getConjugation());
     if(!matches(smoke,{mode:'morph'}))throw Error('Classifier self-test failed');
     engine=c;inventory=normalizeInventory(raw);scan();return;
   }catch(e){console.warn('Conjugation source unavailable',url,e);}
 }
 phase='error';render();
}
start();
