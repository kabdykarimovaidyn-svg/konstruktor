/* Same player runs in author preview and in the exported SCORM package. */
(function(root){
'use strict';
const sectionIcons=Object.fromEntries(Object.entries({
 folder:['Папка','<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
 browser:['Браузер','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18"/>'],
 mail:['Почта','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>'],
 shield:['Защита','<path d="m12 3 8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6z"/><path d="m9 12 2 2 4-4"/>'],
 book:['Руководство','<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14"/>'],
 clipboard:['Чек-лист','<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-5"/>'],
 document:['Документ','<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>'],
 chart:['Отчёт и аналитика','<path d="M4 4v16h16M8 16v-5m4 5V7m4 9v-7m4 7V5"/>'],
 table:['Таблица','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/>'],
 monitor:['Рабочий экран','<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8"/>'],
 keyboard:['Клавиатура','<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h1m4 0h1m4 0h1M8 14h8"/>'],
 phone:['Телефон','<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'],
 video:['Видео','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>'],
 person:['Профиль','<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'],
 team:['Команда','<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m2-15a3 3 0 0 1 0 6m4 9v-2a5 5 0 0 0-3-5"/>'],
 chat:['Диалог','<path d="M4 4h16v12H9l-5 4zM8 9h8m-8 3h5"/>'],
 search:['Поиск','<circle cx="10" cy="10" r="5"/><path d="m14 14 6 6"/>'],
 calendar:['Календарь','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3"/>'],
 clock:['Время','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
 lock:['Доступ и пароль','<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>'],
 settings:['Настройки','<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="8" cy="7" r="2" fill="white"/><circle cx="15" cy="12" r="2" fill="white"/><circle cx="10" cy="17" r="2" fill="white"/>'],
 workflow:['Процесс','<rect x="8" y="3" width="8" height="5" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M12 8v4m-5 4v-4h10v4"/>'],
 target:['Цель','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'],
 award:['Результат','<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7m-6-5 1 1 3-3"/>'],
 help:['Справка','<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-1 .5-1 1.2-1 2.2m0 3h.01"/>'],
 globe:['Сайт и интернет','<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'],
 tools:['Инструменты','<path d="M14 5a5 5 0 0 0-7 6l-4 5a2 2 0 0 0 3 3l5-4a5 5 0 0 0 6-7l-3 3-3-3z"/>'],
 briefcase:['Работа','<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12c6 3 12 3 18 0m-9 1v3"/>'],
}).map(([id,[label,svg]])=>[id,{label,markup:'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+svg+'</svg>'}]));

function run(course,runtimeFactory,visualMarkup,icons=window.ScenaPlayer?.sectionIcons,crm=window.ScenaCRM?.mountCRM){
 if(!visualMarkup&&window.ScenaVisuals)visualMarkup=window.ScenaVisuals.markup;
 const guided=course.mode==='guided';
 let exam=course.mode==='test',learning=course.mode==='learn'||guided;
 const byId=Object.fromEntries(course.steps.map(s=>[s.id,s]));
 const sectionMenus=course.steps.filter(s=>s.template==='sections');
 const sectionPreview=course.previewScope==='step';
 const canPreviewSections=course.preview===true&&guided&&!sectionPreview;
 let freePreview=canPreviewSections;
 const complete=card=>visited(course.steps.indexOf(byId[card.finish]));
 const nextSection=menu=>menu.sections.find(card=>!complete(card));
 function routeLinks(step){
  if(step.template==='sections')return [nextSection(step)?.next||step.next];
  for(const menu of sectionMenus){
   const i=menu.sections.findIndex(card=>card.finish===step.id);
   if(i>=0)return [menu.sections[i+1]?.next||menu.next];
  }
  return [...(step.options?step.options.filter(o=>!o.wrong).map(o=>o.next):[step.next]),...(step.jumps||[]).map(j=>j.next)];
 }
 const api=course.preview?{connected:false,warnings:[],get:()=>'',save:()=>true,finish:()=>true}:runtimeFactory(window);
 const freshState=()=>({v:4,mode:guided?'learn':course.mode||'legacy',scored:!learning,values:{},progress:'',course:course.id,step:course.start,errors:0,done:false,score:0,time:0,refs:{},salt:''});
 let state=freshState(),currentVideo=null,lastSave=0,generation=0;let frames=new Map(),screenValues=new Map(),rememberScreen=null,replay=null;
 const imageRatios=new Map();
 try{const v=JSON.parse(api.get('cmi.suspend_data'));if([1,2,3,4].includes(v.v)&&v.course===course.id&&(guided?['learn','test'].includes(v.mode):!v.mode||v.mode===(course.mode||'legacy'))&&byId[v.step]&&Number.isInteger(v.errors)&&v.errors>=0&&typeof v.done==='boolean'&&Number.isFinite(v.score)&&v.score>=0&&v.score<=100)state={...state,...v,done:(guided?v.mode==='test'&&v.trained:byId[v.step].type==='end')&&v.done,time:Math.max(0,Number(v.time)||0)};}catch{}
 if(guided){
  state.trained=state.trained===true;
  if(state.mode==='test'&&!state.trained)state=freshState();
  exam=state.mode==='test';learning=!exam;
 }else state.mode=course.mode||'legacy';
 state.scored=!learning;if(learning){state.errors=0;state.score=0;}
 const allSections=sectionMenus.flatMap(menu=>menu.sections.map(card=>({menu,card})));
 const sectionRoutes=allSections.map(({menu,card})=>({card,steps:sectionSteps(menu,card)}));
 const crmActions={
  account:1,'organization-search':5,'account-amend':1,'account-trunk':1,offer:4,review:1,details:6,
  'amend-services':3,'amend-once':4,'trunk-client':4,'trunk-number':1,'change-order':4,
  'account-replace':1,'replace-offer':1,'replace-order':2,'account-remove':1,'remove-order':10,
  'follow-search':1,'follow-read':2,'follow-address':1
 };
 const currentCrmActions=new Set();
 const allPassed=()=>allSections.length>0&&allSections.every(({card})=>complete(card));
 const penalty=Number.isFinite(course.penalty)?course.penalty:10,passingScore=80;
 const failedSection=()=>allSections.find(({card})=>card.next===state.failed);
 const $=id=>document.getElementById(id);$('title').textContent=course.title;
 const crmNavigation=$('crm-navigation'),workspace=$('course-workspace');
 const crmHistory=new Map();
 let crmSection=null,crmViewport=null,reviewedCrmStep=null,liveCrmNodes=null,crmStepError=null;
 const editorPreview=course.preview&&!!course.previewToken;
 const closePreview=$('close-preview');
 if(closePreview){
  closePreview.hidden=!editorPreview;
  closePreview.onclick=editorPreview?()=>window.parent?.postMessage({type:'scena-preview-close',token:course.previewToken},'*'):null;
 }
 const previewNote=$('preview-note');
 if(previewNote){
  const note=editorPreview?course.previewNote||'':'';
  previewNote.hidden=!note;
  previewNote.textContent=previewNote.title=note;
 }
 const refKey=(step,field)=>step+'/'+field,needed=new Set();
 for(const step of course.steps)for(const f of step.type==='input'?[{id:'single',remember:step.remember}]:step.fields||[]){if(f.remember)needed.add(refKey(step.id,f.id));if(f.rule==='match'&&f.match)needed.add(refKey(f.match.stepId,f.match.fieldId));}
 state.refs=Object.fromEntries(Object.entries(state.refs||{}).filter(([k,v])=>needed.has(k)&&typeof v==='string'&&/^[a-f0-9]{64}$/.test(v)));
 if(!/^[a-f0-9]{32}$/.test(state.salt||'')){state.salt='';state.refs={};}
 function salt(){if(state.salt)return state.salt;if(!window.crypto?.getRandomValues)return '';const data=new Uint8Array(16);window.crypto.getRandomValues(data);return state.salt=Array.from(data,b=>b.toString(16).padStart(2,'0')).join('');}
 // Salted fingerprints only: learner-entered passwords never enter suspend_data in plain text.
 function hash(value){const bytes=new TextEncoder().encode(value),size=Math.ceil((bytes.length+9)/64)*64,data=new Uint8Array(size);data.set(bytes);data[bytes.length]=128;const view=new DataView(data.buffer);view.setUint32(size-4,bytes.length*8,false);const k=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],result=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];const rotr=(x,n)=>(x>>>n)|(x<<(32-n));for(let at=0;at<size;at+=64){const w=new Uint32Array(64);for(let i=0;i<16;i++)w[i]=view.getUint32(at+i*4,false);for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=(w[i-16]+(rotr(a,7)^rotr(a,18)^(a>>>3))+w[i-7]+(rotr(b,17)^rotr(b,19)^(b>>>10)))>>>0;}let [a,b,c,d,e,f,g,h]=result;for(let i=0;i<64;i++){const t1=(h+(rotr(e,6)^rotr(e,11)^rotr(e,25))+((e&f)^(~e&g))+k[i]+w[i])>>>0,t2=((rotr(a,2)^rotr(a,13)^rotr(a,22))+((a&b)^(a&c)^(b&c)))>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}[a,b,c,d,e,f,g,h].forEach((v,i)=>result[i]=(result[i]+v)>>>0);}return result.map(v=>v.toString(16).padStart(8,'0')).join('');}
 const autofillKeys=new Set();for(const step of course.steps)for(const f of step.fields||[])if(f.autofill)autofillKeys.add(refKey(f.autofill.stepId,f.autofill.fieldId));
 state.values=Object.fromEntries(Object.entries(state.values||{}).filter(([k,v])=>autofillKeys.has(k)&&typeof v==='string'&&v.length<=64));
 state.progress=typeof state.progress==='string'&&/^[0-9a-f]*$/.test(state.progress)&&state.progress.length<=125?state.progress:'';
 const theme=course.theme||{},color=/^#[0-9a-f]{6}$/i.test(theme.color||'')?theme.color:'#005ca9',font=['Arial','Verdana','Georgia','Tahoma','Trebuchet MS'].includes(theme.font)?theme.font:'Arial';
 if(document.documentElement?.style){document.documentElement.style.setProperty('--accent',color);document.documentElement.style.setProperty('--course-font',font);for(const [name,key]of [['--heading-color','titleColor'],['--text-color','textColor']])document.documentElement.style.setProperty(name,/^#[a-f0-9]{6}$/i.test(theme[key]||'')?theme[key]:'#21384f');}
 if($('course-logo')&&theme.logo){$('course-logo').src=theme.logo;$('course-logo').hidden=false;}
 function visited(index){return !!(parseInt(state.progress[Math.floor(index/4)]||'0',16)&(1<<(index%4)));}
 function mark(id){const i=course.steps.findIndex(s=>s.id===id);if(i<0)return;const a=state.progress.padEnd(Math.ceil(course.steps.length/4),'0').split('');a[Math.floor(i/4)]=(parseInt(a[Math.floor(i/4)],16)|(1<<(i%4))).toString(16);state.progress=a.join('');}
 function progress(){
  const bar=$('course-progress');
  if(!bar)return;
  bar.replaceChildren();
  const current=state.step;
  const section=sectionRoutes.find(({card,steps})=>replay?card===replay.card:steps.has(current));
  bar.hidden=byId[current].type==='intro'||((sectionMenus.length>0||course.previewSectionMenu)&&!section);
  if(bar.hidden)return;
  const finish=section?.card.finish;
  const isPage=step=>step.type!=='return'&&!(finish===step.id&&step.template==='section-end')&&(!section||section.steps.has(step.id));
  const done=new Set(course.steps.filter((step,index)=>visited(index)&&isPage(step)));
  const queue=[[current]],seen=new Set();
  let rest=[byId[current]];
  while(queue.length){
   const path=queue.shift(),id=path.at(-1),step=byId[id];
   if(!step||seen.has(id))continue;
   seen.add(id);
   if(finish?id===finish:step.type==='end'){
    rest=path.map(id=>byId[id]);
    break;
   }
   for(const to of routeLinks(step))if(to&&!seen.has(to))queue.push([...path,to]);
  }
  const pages=new Set([...done,...rest.filter(isPage)]);
  for(const page of pages){
   const active=page.id===current&&page.type!=='end';
   const passed=!active&&done.has(page);
   const seg=el('span',undefined,bar,active?'current':passed?'complete':'pending');
   seg.setAttribute('aria-label',active?'Текущий слайд':passed?'Пройдено':'Впереди');
   if(active&&page.template==='crm'&&currentCrmActions.size){
    const fill=currentCrmActions.size/(1+crmActions[page.crmScreen])*100;
    seg.style.backgroundImage='linear-gradient(to right, var(--accent) '+fill+'%, transparent '+fill+'%)';
   }
  }
  bar.setAttribute('aria-label','Прогресс: '+done.size+' из '+pages.size+' слайдов');
  if(crmSection)$('crm-navigation-count').textContent='Пройдено '+done.size+' из '+pages.size;
 }
 let finished=false,finishing=false;
 function stats(){if($('errors'))$('errors').textContent=replay?.free?'Просмотр раздела':replay?'Повторение · без оценки':learning?'Обучение · без оценки':'Ошибок: '+state.errors;}
 function warning(message){const e=$('session-warning');if(e){e.textContent=message||'';e.hidden=!message;}}

 function save(){if(finished||replay)return true;if(currentVideo&&byId[state.step].type==='video'&&Number.isFinite(currentVideo.currentTime))state.time=currentVideo.currentTime;let ok=false;try{ok=api.save(state);}catch{}if(!ok&&api.connected)warning('Не удалось сохранить прогресс. Сохранение повторится при следующем действии.');else warning('');return ok;}
 function el(tag,value,parent,cls){const e=document.createElement(tag);if(value!==undefined)e.textContent=String(value);if(cls)e.className=cls;if(parent)parent.append(e);return e;}
 function button(label,fn,parent,cls){const b=el('button',label,parent,cls);b.type='button';b.onclick=fn;return b;}
 let taskErrorTimer=null,restoreHiddenTask=false;
 function clearTaskError(){
  if(taskErrorTimer===null)return;
  clearTimeout(taskErrorTimer);
  taskErrorTimer=null;
  $('task-error').hidden=true;
  $('task-error-message').textContent='';
  if(restoreHiddenTask)$('task-banner').hidden=true;
  restoreHiddenTask=false;
 }
 function showTaskError(message){
  const banner=$('task-banner'),layer=$('task-error'),text=$('task-error-message');
  if(!banner||!layer||!text)return false;
  if(taskErrorTimer!==null)clearTimeout(taskErrorTimer);
  restoreHiddenTask=restoreHiddenTask||banner.hidden;
  banner.hidden=false;
  layer.hidden=false;
  text.textContent=message;
  taskErrorTimer=setTimeout(clearTaskError,5000);
  return true;
 }
 function wrong(message){
  if(!learning&&!replay)state.errors++;
  stats();
  const step=byId[state.step];
  const fallback='Неверное действие. Попробуйте ещё раз.';
  const error=exam?fallback:message||step.error||fallback;
  if(crmSection)showCrmStepError(error);
  else if(step.template!=='crm'||!showTaskError(error)){
   $('feedback').textContent=error;
   $('feedback').className='error';
  }
  save();
 }
 function go(id,record=true){if(!byId[id]){$('feedback').textContent='Переход не настроен. Обратитесь к автору курса.';return;}
  if(replay&&id===replay.menu.id){exitReplay();return;}
  if(!sectionPreview){
   for(const menu of sectionMenus){
    const card=menu.sections.find(section=>section.next===id);
    const required=nextSection(menu);
    if((card&&card!==(replay?.card||required))||(id===menu.next&&(required||replay))){
     $('feedback').textContent='Пройдите разделы по порядку.';
     return;
    }
   }
  }
  if(guided&&!replay&&byId[id].type==='end'&&!allPassed()){
   $('feedback').textContent='Сначала пройдите все разделы.';return;
  }
  if(guided&&exam&&!replay&&state.attempt){
   const section=allSections.find(({card})=>card.next===state.attempt.start);
   if(section){
    const leaving=section.card.finish===state.step&&section.menu.id===id;
    const arriving=section.card.finish===id&&byId[id].template==='section-end';
    if((leaving||arriving)&&100-(state.errors-state.attempt.errors)*penalty<passingScore){failSection(section);return;}
    if(leaving)delete state.attempt;
   }
  }
  if(record&&crmSection?.steps.has(id)&&crmViewport){
   for(const dialog of crmViewport.querySelectorAll('dialog[open]'))dialog.close();
   crmHistory.set(state.step,crmViewport);
  }
  rememberScreen?.();if(currentVideo){if(byId[id].type==='choice'&&byId[id].video===state.step){state.frameId=state.step;state.frameTime=Number.isFinite(currentVideo.currentTime)?currentVideo.currentTime:0;try{const c=document.createElement('canvas');c.width=currentVideo.videoWidth;c.height=currentVideo.videoHeight;if(c.width&&c.height){c.getContext('2d').drawImage(currentVideo,0,0);frames.set(state.step,c.toDataURL('image/jpeg',.85));if(frames.size>6)frames.delete(frames.keys().next().value);}}catch{}}currentVideo.pause();currentVideo=null;}if(record)mark(state.step);state.step=id;state.time=0;save();render();}
 function overlay(e,r){if(r){e.style.position='absolute';e.style.left=r.x+'%';e.style.top=r.y+'%';e.style.width=r.w+'%';e.style.height=r.h+'%';}}
 function fit(e){e.onloadedmetadata=()=>{if(Number.isFinite(e.duration)&&e.duration>0){e.currentTime=Math.max(0,e.duration-.04);e.pause();}};e.onseeked=()=>e.pause();}

 function stopVideo(){
  currentVideo?.pause();currentVideo=null;lastSave=0;
 }
 function startReplay(menu,card,practice=false,free=false){
  if(replay||sectionPreview||(!practice&&!free&&!complete(card)))return;
  rememberScreen?.();
  if(currentVideo&&Number.isFinite(currentVideo.currentTime))state.time=currentVideo.currentTime;
  stopVideo();
  replay={state,frames,screenValues,card,menu,exam,learning,practice,free};
  state={...state,step:card.next,time:0,progress:'',values:{...state.values},refs:{...state.refs}};
  if(practice||free){exam=false;learning=true;}
  frames=new Map();screenValues=new Map();
  render();
 }
 function exitReplay(){
  if(!replay)return;
  stopVideo();
  ({state,frames,screenValues,exam,learning}=replay);
  replay=null;
  render();
 }
 function selectSection(menu,card){
  if(freePreview){startReplay(menu,card,false,true);return;}
  if(sectionPreview){go(card.next);return;}
  if(replay||state.failed)return;
  if(complete(card)){startReplay(menu,card);return;}
  if(card!==nextSection(menu)||state.attempt)return;
  if(guided&&exam)state.attempt={start:card.next,progress:state.progress,errors:state.errors};
  go(card.next,false);
 }
 function sectionSteps(menu,card){
  const pending=[card.next],steps=new Set();
  while(pending.length){
   const id=pending.pop(),step=byId[id];
   if(!step||step.template==='sections'||step.type==='end'||id===menu.id||steps.has(id))continue;
   steps.add(id);
   if(id!==card.finish)pending.push(...routeLinks(step));
  }
  return steps;
 }
 function clearSectionData(steps){
  for(const key of Object.keys(state.values))if(steps.has(key.split('/')[0]))delete state.values[key];
  for(const key of Object.keys(state.refs))if(steps.has(key.split('/')[0]))delete state.refs[key];
  for(const id of steps){frames.delete(id);screenValues.delete(id);}
  if(steps.has(state.frameId)){delete state.frameId;delete state.frameTime;}
 }
 function backToSections(menu){
  if(!learning||sectionPreview)return;
  if(replay){exitReplay();return;}
  const card=nextSection(menu);
  if(card){
   const steps=sectionSteps(menu,card);
   if(steps.has(state.step)){
    if(state.step===card.finish&&byId[state.step].template==='section-end'){go(menu.id);return;}
    const progress=state.progress.split('');
    course.steps.forEach((step,index)=>{
     const cell=Math.floor(index/4);
     if(steps.has(step.id)&&progress[cell])progress[cell]=(parseInt(progress[cell],16)&~(1<<(index%4))).toString(16);
    });
    state.progress=progress.join('');
    clearSectionData(steps);
   }
  }
  // Direct navigation from the header never marks the screen that was abandoned.
  stopVideo();
  state.step=menu.id;state.time=0;
  save();render();
 }
 function failSection({menu,card}){
  const attempted=state.attempt;
  stopVideo();
  clearSectionData(sectionSteps(menu,card));
  state.failedScore=Math.max(0,100-(state.errors-attempted.errors)*penalty);
  state.failed=card.next;state.progress=attempted.progress;state.errors=attempted.errors;
  state.step=menu.id;state.time=0;delete state.attempt;
  save();render();
 }
 function retryExam(menu,card){
  if(state.failed!==card.next)return;
  delete state.failed;delete state.failedScore;
  selectSection(menu,card);
 }
 function startExam(){
  if(!guided||!learning||replay||!state.trained||!allPassed())return;
  const previous=state;
  state={...freshState(),mode:'test',scored:true,trained:true,step:sectionMenus[0].id};
  if(!save()){state=previous;return;}
  stopVideo();frames.clear();screenValues.clear();exam=true;learning=false;render();
 }
 function submitExam(){
  if(!exam||state.done||!allPassed()||state.attempt||state.failed)return;
  state.score=Math.round(100-state.errors*penalty/allSections.length);
  state.done=true;
  if(!save()){state.done=false;state.score=0;return;}
  render();
 }
 function alignCrmNavigation(){
  if(!crmSection)return;
  const back=$('course-section-return').getBoundingClientRect();
  if(back.width)workspace.style.setProperty('--crm-navigation-width',workspace.getBoundingClientRect().right-back.left+'px');
  else workspace.style.removeProperty('--crm-navigation-width');
 }
 if(crmNavigation&&typeof ResizeObserver==='function'){
  const observer=new ResizeObserver(alignCrmNavigation);
  for(const element of [workspace,$('course-section-return'),$('errors')])observer.observe(element);
 }
 function updateCrmNavigation(step){
  if(!crmNavigation)return;
  const previous=crmSection;
  crmSection=step.template==='crm'?sectionRoutes.find(({card,steps})=>replay?card===replay.card:steps.has(step.id)):null;
  if(crmSection!==previous)crmHistory.clear();
  crmNavigation.hidden=!crmSection;
  workspace.classList.toggle('has-crm-navigation',!!crmSection);
  const bar=$('course-progress'),main=$('course-main');
  if(crmSection){
   $('crm-navigation-head').append(bar);
   alignCrmNavigation();
   renderCrmNavigation();
  }else if(bar.parentElement!==main)main.prepend(bar);
 }
 function renderCrmNavigation(focus=false){
  const list=$('crm-navigation-list'),scroll=list.scrollTop;
  list.replaceChildren();
  const slides=Array.from(crmSection.steps,id=>byId[id]).filter(step=>step.template==='crm');
  for(const [position,step] of slides.entries()){
   const id=step.id;
   if(id!==state.step&&!visited(course.steps.indexOf(step)))continue;
   const card=button(undefined,()=>reviewCrmStep(id),list,'crm-nav-step');
   el('strong',position+1+'. '+(step.title||step.taskTitle||'Практическое задание'),card,'crm-nav-title');
   const task=el('span',undefined,card,'crm-nav-task');
   const lines=instruction(step).split(/(?<=\.)\s+(?=[А-ЯЁ])/g);
   for(const line of lines)el('span',lines.length>2?'• '+line:line,task);
   if(id===(reviewedCrmStep||state.step))card.setAttribute('aria-current','step');
   if(id===state.step){
    card.setAttribute('data-crm-live-step','');
    if(crmStepError)list.append(crmStepError);
   }
  }
  list.scrollTop=scroll;
  const active=list.querySelector('[aria-current]');
  if(!active)return;
  if(focus)active.focus({preventScroll:true});
  revealCrmNavigation(list,reviewedCrmStep?active:crmStepError||active);
 }
 function revealCrmNavigation(list,element){
  const frame=list.getBoundingClientRect(),item=element.getBoundingClientRect();
  if(item.bottom>frame.bottom)list.scrollTop+=item.bottom-frame.bottom+8;
  else if(item.top<frame.top)list.scrollTop-=frame.top-item.top+8;
 }
 function showCrmStepError(message){
  const list=$('crm-navigation-list');
  if(!crmStepError){
   crmStepError=el('div',undefined,undefined,'crm-step-error');
   crmStepError.setAttribute('role','alert');
   el('strong','Ошибка',crmStepError);
   el('p',undefined,crmStepError);
   list.querySelector('[data-crm-live-step]').after(crmStepError);
  }
  crmStepError.lastElementChild.textContent=message;
  revealCrmNavigation(list,crmStepError);
 }
 function reviewCrmStep(id){
  if(id===(reviewedCrmStep||state.step))return;
  const area=$('screen');
  clearTaskError();
  if(id===state.step){
   area.replaceChildren(...liveCrmNodes);
   liveCrmNodes=null;
   reviewedCrmStep=null;
  }else{
   liveCrmNodes??=Array.from(area.childNodes);
   reviewedCrmStep=id;
   const step=byId[id],cached=crmHistory.get(id);
   area.replaceChildren();
   const view=cached||el('div',undefined,area,'media-viewport');
   if(cached)area.append(view);
   if(!cached){
    const stage=el('div',undefined,view,'stage');
    const controls=el('div',undefined,stage,'controls crm-host');
    crm?.(controls,step.crmScreen,{address:state.crmAddress,amendment:state.crmAmendment,rules:exam?{...step.crmRules,...step.examCrmRules}:step.crmRules});
   }
   view.firstElementChild.inert=true;
   el('div','Просмотр пройденного шага',area,'crm-review-note');
  }
  renderCrmNavigation(true);
 }
 function sectionControls(){
  const nav=$('course-section-return'),menu=replay?.menu||sectionMenus[0];
  if(!nav)return;
  const current=byId[state.step];
  const previewMenu=course.preview&&course.previewSectionMenu;
  const crmGuide=current.template==='guide'&&current.guideVariant==='crm';
  const canReturn=menu&&!sectionPreview&&!crmGuide&&!['intro','end'].includes(current.type)&&current.template!=='sections';
  nav.hidden=!learning||!(previewMenu||canReturn);
  nav.onclick=nav.hidden?null:previewMenu
   ?()=>window.parent?.postMessage({type:'scena-preview-sections',token:course.previewToken},'*')
   :()=>backToSections(menu);
 }
 function renderSectionModes(menu,header){
  const counts=el('div',undefined,header,'section-mode-picker');
  counts.setAttribute('role','group');
  counts.setAttribute('aria-label','Режим прохождения');
  const total=menu.sections.length;
  const done=menu.sections.filter(complete).length;
  const trainingCount=exam&&state.trained?total:done;
  const examCount=exam?done:0;
  const training=button(undefined,()=>{
   const failed=failedSection();
   if(failed)startReplay(failed.menu,failed.card,true);
  },counts,'section-mode-button');
  training.disabled=learning||!state.failed;
  training.setAttribute('aria-pressed',String(learning));
  el('strong','Обучение',training);
  el('span','Пройдено '+trainingCount+' из '+total,training);
  const test=button(undefined,()=>{if(learning&&allPassed())go(menu.next,false);},counts,'section-mode-button');
  test.disabled=exam||!allPassed();
  test.setAttribute('aria-pressed',String(exam));
  el('strong','Экзамен',test);
  el('span','Сдано '+examCount+' из '+total,test);
  const hint=el('div',undefined,header,'section-mode-hint');
  const descriptions=el('p',undefined,hint);
  el('strong','Обучение',descriptions);
  descriptions.append(' — с подсказками и без оценки. ');
  el('strong','Экзамен',descriptions);
  descriptions.append(' — без подсказок, ошибки влияют на оценку.');
  const order=menu.sections.length>1?'Начните с первого раздела. Каждый следующий откроется после прохождения предыдущего. ':'';
  el('p',order+'Экзамен откроется после прохождения всех разделов обучения.',hint);
 }
 function renderFailedSection(panel,{menu,card}){
  const notice=el('div',undefined,panel,'section-failure');
  notice.setAttribute('role','status');
  el('strong','Раздел не сдан',notice);
  el('p',card.label+' · '+state.failedScore+' из 100. Для сдачи нужно '+passingScore+'.',notice);
  const actions=el('div',undefined,notice,'section-failure-actions');
  button('Вернуться к обучению',()=>startReplay(menu,card,true),actions,'restart-button');
  button('Повторить экзамен по разделу',()=>retryExam(menu,card),actions);
 }
 function renderGuidedResult(area){
  const card=el('div',undefined,area,'completion-card guided-result');
  const actions=el('div',undefined,undefined,'completion-actions');
  if(learning){
   if(!state.trained&&allPassed()){state.trained=true;save();sectionControls();}
   el('h2','Обучение завершено',card,'completion-title');
   el('p','После начала экзамена обучение будет доступно только при провале раздела.',card,'completion-hint');
   button('Начать экзамен',startExam,actions);
  }else if(state.done){
   el('h2','Экзамен сдан',card,'completion-title');
   el('p','Результат: '+state.score+' из 100',card,'completion-hint');
   button('На начальную страницу',()=>go(course.start),actions);
  }else{
   el('h2','Все разделы экзамена пройдены',card,'completion-title');
   button('Сдать экзамен',submitExam,actions);
  }
  card.append(actions);
 }
 function restartLearning(){
  if(!learning||finished||finishing)return;if(!save())return;
  generation++;if(currentVideo)currentVideo.pause();currentVideo=null;rememberScreen=null;
  frames.clear();screenValues.clear();state=freshState();lastSave=0;render();save();
 }
 function finishCourse(buttonElement,status){if(finishing||finished)return;finishing=true;buttonElement.disabled=true;let ok=false;const wasConnected=api.connected;try{ok=api.finish(state)===true;}catch{}if(!ok){status.textContent='Не удалось сохранить завершение. Проверьте соединение и нажмите «Завершить» ещё раз.';status.className='finish-status failure';buttonElement.disabled=false;finishing=false;return;}finished=true;finishing=false;$('screen').querySelectorAll?.('.restart-button').forEach(b=>b.disabled=true);warning('');buttonElement.textContent='Завершено';status.textContent=course.preview?'Просмотр завершён.':wasConnected?'Результат сохранён. Если окно не закрылось, закройте просмотр в системе обучения.':'Просмотр завершён. Для учёта результата открывайте курс из системы обучения.';status.className='finish-status';if(course.preview){try{window.parent?.postMessage({type:'scena-preview-finished',token:course.previewToken},'*');}catch{}return;}try{if(!window.parent||window.parent===window){if(typeof window.close==='function')window.close();}else window.parent.postMessage({type:'scena-course-finished',courseId:course.id,status:'completed'},'*');}catch{}}
 function instruction(s){
  const examText=exam&&typeof s.examInstruction==='string'&&s.examInstruction.trim();
  const assignment=examText||s.instruction?.trim();
  if(s.template==='crm'&&s.crmScreen==='amend-services'){
   const rules=exam?{...s.crmRules,...s.examCrmRules}:s.crmRules;
   const services=[rules?.services1,rules?.services2].filter(Boolean);
   if(services.length&&(!assignment||assignment.includes('любые два сервиса'))){
    const selection=services.map(name=>'«'+name+'»').join(' и ');
    const extra=services.length===1?' и ещё один сервис на выбор':'';
    return 'Откройте «Дополнительные сервисы» и отметьте '+selection+extra+'. Вернитесь в «Основную информацию» и нажмите «Сохранить».';
   }
  }
  if(assignment)return assignment;
  return ({video:byId[s.next]?.showMode==='time'?'Посмотрите видео до появления вариантов и выберите действие.':'Посмотрите видео до конца и продолжите выполнение задания.',choice:s.selectBeforeContinue?'Выберите вариант ответа, затем нажмите «Далее».':'Выберите один из вариантов ответа.',form:'Заполните поля на экране и нажмите кнопку продолжения.',input:'Введите данные и нажмите «Далее».',click:'Нажмите нужную кнопку на экране программы.',message:'Ознакомьтесь с пояснением и продолжите.',slide:'Изучите слайд и нажмите «Далее».'})[s.type]||'';
 }
 let mediaViewport=null,mediaStage=null,mediaRatio=16/9,mediaZoom=1;
 function fitFields(){
  if(!mediaStage?.querySelectorAll)return;
  for(const input of mediaStage.querySelectorAll('select,input[type=text],input[type=password]')){
   const height=input.getBoundingClientRect().height;
   if(!height)continue;
   // Size each screenshot field from its own rectangle, including zoom/resize.
   const font=Math.max(1,Math.min(24*mediaZoom,Math.max(1,height-2)*.58));
   input.style.fontSize=font+'px';
   input.style.padding='0 '+Math.min(6,height*.16)+'px';
   input.style.lineHeight='1.2';
   input.style.minHeight='0';
  }
 }
 function fitMedia(){if(!mediaViewport?.getBoundingClientRect||!mediaStage)return;const box=mediaViewport.getBoundingClientRect(),cs=window.getComputedStyle(mediaViewport),innerW=mediaViewport.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),innerH=mediaViewport.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),w=Math.max(1,Math.floor(Math.min(innerW,innerH*mediaRatio)-1))*mediaZoom;mediaStage.style.width=w+'px';mediaStage.style.height=w/mediaRatio+'px';if(mediaStage.style.setProperty)mediaStage.style.setProperty('--field-font',Math.max(9,Math.min(20,w/60))+'px');fitFields();}
 function watchMedia(stage,viewport,ratio=16/9){mediaStage=stage;mediaViewport=viewport;mediaRatio=ratio;fitMedia();}
 function footer(area){
  const footer=el('div',undefined,area,'screen-footer');
  if(replay)button(replay.practice?'К результату раздела':replay.state.step===replay.menu.id?'К разделам':'Вернуться к прохождению',exitReplay,footer,'screen-control');
  else el('span',$('step').textContent,footer,'page-caption');
  return el('div',undefined,footer,'screen-actions');
 }
 let fullscreenControl,previewExpanded=false;
 function updateFullscreen(){
  if(!fullscreenControl)return;
  const active=previewExpanded||document.fullscreenElement===document.documentElement&&!!document.fullscreenElement;
  fullscreenControl.textContent=active?'Свернуть':'На весь экран';
  fullscreenControl.setAttribute('aria-label',active?'Выйти из полноэкранного режима':'На весь экран');
  fullscreenControl.setAttribute('aria-pressed',String(active));
 }
 function expandPreview(expanded){
  previewExpanded=expanded;
  window.parent?.postMessage({type:'scena-preview-expand',token:course.previewToken,expanded},'*');
  updateFullscreen();
 }
 async function toggleFullscreen(){
  const root=document.documentElement;
  if(previewExpanded){expandPreview(false);return;}
  if(!root?.requestFullscreen){
   if(editorPreview)expandPreview(true);
   else $('feedback').textContent='Полноэкранный режим недоступен в этом браузере.';
   return;
  }
  try{
   if(document.fullscreenElement===root)await document.exitFullscreen();
   else await root.requestFullscreen();
  }catch{
   if(editorPreview&&document.fullscreenElement!==root)expandPreview(true);
   else $('feedback').textContent='Контейнер LMS или браузер не разрешает полноэкранный режим.';
  }
 }
 if(editorPreview){
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&previewExpanded){event.preventDefault();expandPreview(false);}
  });
  window.addEventListener('message',event=>{
   if(event.source!==window.parent||event.data?.token!==course.previewToken||event.data.type!=='scena-preview-restore')return;
   previewExpanded=false;
   updateFullscreen();
  });
 }
 function resizeLayout(){fitMedia();}
 const requestFit=()=>{if(typeof window.requestAnimationFrame==='function')window.requestAnimationFrame(resizeLayout);else resizeLayout();};
 if(window.ResizeObserver){const observer=new ResizeObserver(requestFit);observer.observe($('screen'));if($('task-banner'))observer.observe($('task-banner'));}
 window.addEventListener('resize',requestFit);
 document.addEventListener('fullscreenchange',()=>{updateFullscreen();requestFit();});
 function navigation(area){
  const nav=el('div',undefined,area,'navigation'),step=byId[state.step];
  if(step.template==='guide')nav.classList.add('guide-navigation');
  if(['form','click'].includes(step.type)){
   const visible=step.showNext??!(step.jumps?.length||step.submitRect);
   if(!visible)nav.style.display='none';
  }
  return nav;
 }
 function decorateOptions(step,parent){const positioned=step.options.some(o=>o.rect);if(positioned){parent.classList.add('positioned-options');}for(const o of step.options){const b=button(o.label,()=>o.wrong?wrong(o.error):go(o.next),parent,'choice-button');if(o.rect)overlay(b,o.rect);if(/^#[a-f0-9]{6}$/i.test(o.color||'')){b.style.background=o.color;b.style.borderColor=o.color;}if(/^#[a-f0-9]{6}$/i.test(o.textColor||''))b.style.color=o.textColor;if(Number(o.fontSize)>=10&&Number(o.fontSize)<=32)b.style.fontSize=o.fontSize+'px';b.style.borderRadius=o.rounded===false?'0':'6px';}}
 function marker(element,number){
  element.classList.add('guide-marked');
  el('span',number,element,'guide-marker');
  return element;
 }
 function renderCRMGuide(step,guide){
  const oldBody=[
  'Задание над CRM|Прочитайте задание и выполните указанные действия в интерфейсе. Строка остаётся видна, когда открывается окно.',
  'Поля и окна|Нажимайте кнопки и строки таблиц, выбирайте значения из списков и вводите данные в поля. Подтверждайте выбор кнопкой «ОК» там, где этого требует задание.',
  'Кнопки CRM|Для перехода используйте кнопку, указанную в задании, например «Перейти к заказу» или «Далее». Другие элементы видны, как в CRM, и могут быть недоступны в этом сценарии.',
  'Подсказки и ошибки|В режиме обучения подсветка помогает найти нужный элемент. Если действие неверное, прочитайте сообщение, исправьте данные и попробуйте снова.',
  'Разделы и повтор|Пройденный раздел можно открыть снова на странице выбора разделов кнопкой «Пройти заново».'
 ].join('\n');
  const body=step.body===oldBody?'':step.body;
  const notes=new Map((body||'').split('\n').map(line=>{
   const split=line.indexOf('|');
   return split<0?[line.trim(),'']:[line.slice(0,split).trim(),line.slice(split+1).trim()];
  }).filter(([title])=>title));
  const modes=el('p',undefined,guide,'crm-guide-modes');
  el('strong','Обучение',modes);
  modes.append(' — с подсказками и без оценки. ');
  if(guided||exam){
   el('strong','Экзамен',modes);
   modes.append(' — без подсказок, ошибки влияют на оценку.');
  }
  if(guided)el('p','Проходите разделы обучения по порядку. Экзамен откроется после завершения всех разделов.',guide,'guide-subtitle');
  function example(number,title,description,noteTitles=[]){
   const section=el('section',undefined,guide,'crm-guide-example');
   const heading=el('h3',undefined,section);
   el('span',number,heading,'guide-number');
   el('span',title,heading);
   el('p',description,section);
   const preview=el('div',undefined,section,'crm-guide-preview');
   preview.setAttribute('inert','');
   preview.setAttribute('aria-hidden','true');
   for(const key of noteTitles){
    const extra=notes.get(key);
    if(extra)el('p',extra,section,'crm-guide-extra');
    notes.delete(key);
   }
   return preview;
  }
  const progress=example(1,'Следите за прогрессом','Счётчик и шкала в панели «Шаги раздела» показывают, сколько шагов вы прошли в текущем разделе. По мере прохождения справа появляются новые задания.');
  const bar=el('div',undefined,progress,'segmented-progress');
  for(let i=0;i<5;i++)el('span',undefined,bar,'progress-segment'+(i<2?' complete':i===2?' current':''));
  const task=example(2,'Читайте задание в панели шагов','Под синим названием шага написано, что сделать на текущем экране. В обучении подсветка помогает найти нужный элемент.',['Задание над CRM','Задание в панели шагов']);
  const taskCard=el('div',undefined,task,'crm-guide-card');
  el('strong','1. Главная CRM',taskCard,'crm-nav-title');
  el('span','Откройте раздел «Заказы» в верхнем меню.',taskCard,'crm-nav-task');
  const address=example(3,'Выполняйте действия в CRM','Выбирайте значения в полях и подтверждайте ввод кнопкой «ОК». В сопровождении заказа дождитесь результатов поиска, откройте описание через «…» и при необходимости прокрутите таблицу вправо до кнопки «Передать».',['Поля и окна','Кнопки CRM']);
  crm?.(address,'guide-address');
  const error=example(4,'Исправьте ошибку','Красное сообщение появится под заданием справа и останется до перехода на следующий шаг. Исправьте действие и продолжите выполнение задания.',['Подсказки и ошибки']);
  const errorBanner=el('div',undefined,error,'crm-step-error');
  el('strong','Ошибка',errorBanner);
  el('p','Введите номер дома от 1 до 9999.',errorBanner);
  const sections=example(5,'Вернитесь к выбору разделов','В обучении кнопка «Перейти к выбору разделов» находится сверху. Если выйти до завершения раздела, при повторном входе он начнётся с первого задания. Пройденный раздел можно открыть заново.',['Разделы и повтор']);
  el('button','Перейти к выбору разделов',sections,'course-section-return');
  const review=example(6,'Просмотрите уже пройденный шаг','Выберите предыдущий шаг в правой панели, чтобы посмотреть его. Затем вернитесь к текущему шагу через ту же панель и продолжите с того места, где остановились.');
  const reviewCard=el('div',undefined,review,'crm-guide-card');
  el('strong','2. Список заказов',reviewCard,'crm-nav-title');
  el('span','Откройте первый лицевой счёт.',reviewCard,'crm-nav-task');
  if(notes.size){
   const extra=el('div',undefined,guide,'crm-guide-custom');
   for(const [title,description] of notes){
    el('strong',title,extra);
    if(description)el('p',description,extra);
   }
  }
  const label=step.button&&!['Далее','К выбору раздела','К выбору разделов'].includes(step.button)?step.button:'Приступить!';
  button(label,()=>go(step.next),el('div',undefined,guide,'crm-guide-actions'));
 }
 function renderGuide(step,parent){
  const guide=el('section',undefined,parent,'learner-guide');
  el('h2',step.title||'Как проходить тренажёр',guide);
  if(step.guideVariant==='crm'){
   renderCRMGuide(step,guide);
   return;
  }
  if(learning)el('p',guided?'Ошибки объясняются без штрафов. Экзамен откроется после всех разделов обучения.':'Ошибки объясняются без штрафов. После завершения можно пройти обучение заново.',guide,'guide-note');
  if(exam)el('p',guided?'Экзамен проходит без подсказок. Для сдачи раздела нужно '+passingScore+' баллов. При провале можно повторить раздел или вернуться к обучению.':'Экзамен: без подсветки и подсказок. Ошибки влияют на оценку. Кнопки повторного прохождения нет.',guide,'guide-note');
  el('p','Посмотрите, что означают элементы на экране.',guide,'guide-subtitle');
  const grid=el('div',undefined,guide,'guide-layout');
  const demo=el('div',undefined,grid,'guide-demo');
  demo.setAttribute('aria-hidden','true');
  const progress=marker(el('div',undefined,demo,'guide-progress'),1);
  for(let i=0;i<6;i++)el('i',undefined,progress,i<3?'complete':'');
  const top=el('div',undefined,demo,'guide-demo-top');
  el('span','Прогресс',top);
  marker(el('span',learning?'Обучение · без оценки':'Ошибок: 0',top),2);
  marker(el('div','Задание | Заполните данные клиента',demo,'guide-task'),3);
  el('h3','Карточка клиента',demo);
  el('p','Телефон',demo);
  marker(el('div','+7 701',demo,'guide-field'),4);
  el('p','Тип обращения',demo);
  marker(el('div','▾',demo,'guide-field'),5);
  marker(el('div','Открыть заказы',demo,'guide-active'),6);
  marker(el('p','☑ Данные проверены',demo),7);
  marker(el('div','Проверьте номер телефона',demo,'guide-error'),8);
  marker(el('small','Увеличить ↗',demo),9);
  const list=el('div',undefined,grid,'guide-list');
  const order=['Прогресс','Счётчик ошибок','Задание','Поле ввода','Выпадающий список','Активная область','Галочка','Сообщение об ошибке','Увеличить'];
  const lines=(step.body||'').split('\n').filter(Boolean);
  const rank=line=>{const index=order.indexOf(line.split('|')[0]);return index<0?order.length:index;};
  lines.sort((a,b)=>rank(a)-rank(b));
  for(const [i,line] of lines.entries()){
   const separator=line.indexOf('|');
   const item=el('div',undefined,list,'guide-item');
   el('span',i+1,item,'guide-number');
   const text=el('div',undefined,item);
   el('strong',separator<0?line:line.slice(0,separator),text);
   if(separator>=0)el('p',learning&&line==='Счётчик ошибок|Справа сверху показано количество неверных действий.'?'В обучении ошибки объясняются без подсчёта и снижения оценки.':line.slice(separator+1),text);
  }
  if(allSections.length&&!sectionPreview){
   const navigation=el('div',undefined,guide,'guide-section-navigation');
   el('strong','Выбор разделов',navigation);
   el('p','Разделы открываются по порядку. На странице выбора видны пройденные, следующий доступный и закрытые разделы.',navigation);
   if(learning){
    el('span','Перейти к выбору разделов',navigation,'course-section-return guide-section-button');
    el('p','Эта кнопка находится сверху. Пройденные разделы сохраняются. Если выйти из незавершённого, при следующем входе он начнётся сначала.',navigation);
   }
   if(guided)el('p','Режим выбирается на странице разделов. В экзамене кнопки выхода к разделам нет, а прогресс учитывается отдельно от обучения.',navigation);
  }
  el('p','При переходе между экранами введённые данные сохраняются в текущем прохождении.',guide,'guide-note');
 }
 function renderBusinessBrand(cover){
  const brand=el('div',undefined,cover,'business-brand');
  const logo=theme.logo||(!theme.coverLogoHidden&&course.coverLogo);
  if(logo){const image=el('img',undefined,brand,'business-logo');image.src=logo;image.alt='Корпоративный университет Казахтелеком';}
 }
 function renderBusinessFooter(cover){
  const bottom=el('div',undefined,cover,'business-bottom');
  el('span','ПРОФЕССИОНАЛЬНОЕ РАЗВИТИЕ',bottom);
  el('span','Корпоративный университет',bottom);
 }
 function renderSections(menu,area){
  area.classList.add('sections-screen');
  const active=nextSection(menu);
  const reference=byId[(active||menu.sections[0])?.next]?.background||course.steps.find(step=>step.background)?.background;
  const viewport=el('div',undefined,area,'media-viewport');
  const stage=el('div',undefined,viewport,'stage sections-stage');
  watchMedia(stage,viewport,imageRatios.get(reference)||16/9);
  const version=generation;
  if(reference&&!imageRatios.has(reference)){
   const probe=el('img');
   probe.onload=()=>{
    if(!probe.naturalWidth||!probe.naturalHeight)return;
    const ratio=probe.naturalWidth/probe.naturalHeight;
    imageRatios.set(reference,ratio);
    if(version===generation){mediaRatio=ratio;requestFit();}
   };
   probe.src=reference;
  }
  const panel=el('section',undefined,stage,'business-cover sections-panel');
  renderBusinessBrand(panel);
  const header=el('header',undefined,panel,'sections-heading');
  el('h2',menu.title||'Выберите раздел',header,'business-title');
  const count=sectionPreview?0:menu.sections.filter(complete).length;
  if(freePreview)el('p','Любой раздел можно открыть сразу.',header,'section-summary');
  else if(!guided||sectionPreview)el('p','Пройдено '+count+' из '+menu.sections.length,header,'section-summary').setAttribute('role','status');
  const body=el('div',undefined,panel,'sections-body');
  const failed=freePreview?null:failedSection();
  if(failed)renderFailedSection(body,failed);
  const list=el('ol',undefined,body,'sections-list');
  if(menu.sections.length===4)list.classList.add('sections-list-four');
  for(const [index,card] of menu.sections.entries()){
   const done=!sectionPreview&&!freePreview&&complete(card),needsRetry=failed?.card===card;
   const open=freePreview||sectionPreview||card===active&&!failed;
   const slot=el('li',undefined,list,'section-slot');
   const style='section-card '+(done?'section-done':open?'section-open':'section-locked');
   const item=open?button(undefined,()=>selectSection(menu,card),slot,style):el('div',undefined,slot,style);
   const icon=el('span',undefined,item,'section-icon');
   icon.setAttribute('aria-hidden','true');
   icon.innerHTML=icons[Object.hasOwn(icons,card.icon)?card.icon:'folder'].markup;
   const details=el('span',undefined,item,'section-details');
   const label=(index+1)+'. '+card.label;
   el('span',label,details,'section-label');
   const status=done?(exam?'Сдан':'Пройден'):needsRetry?'На пересдачу':open?'Доступен сейчас':'После раздела '+index;
   el('span',status,details,'section-status');
   if(done){
    const action=button('Пройти заново',()=>startReplay(menu,card),item,'section-retry');
    action.title='Пройти заново';
    action.setAttribute('aria-label','Пройти заново: '+card.label);
   }
  }
  if(guided&&!sectionPreview&&!freePreview)renderSectionModes(menu,body);
  if(canPreviewSections){
   const toggle=button('Свободный просмотр',()=>{freePreview=!freePreview;render();},body,'section-preview-toggle screen-control');
   toggle.setAttribute('aria-pressed',String(freePreview));
  }
  renderBusinessFooter(panel);
  if(!freePreview&&((!active&&!failed&&(!guided||exam))||sectionPreview))button(guided&&exam?'К итогам экзамена':'К завершению курса',()=>go(menu.next),navigation(area),'sections-finish');
 }
 function render(){
  clearTaskError();
  crmStepError?.remove();crmStepError=null;
  reviewedCrmStep=null;liveCrmNodes=null;crmViewport=null;
  currentCrmActions.clear();
  fullscreenControl=null;
  generation++;rememberScreen=null;mediaViewport=null;mediaStage=null;mediaZoom=1;const version=generation;const s=byId[state.step],area=$('screen');area.replaceChildren();area.className=(['intro','end'].includes(s.type)||s.template==='section-end')?'terminal-screen':'content-screen';const header=$('title').parentElement,coverOnly=s.type==='intro'&&!(course.preview&&course.previewSectionMenu&&learning);if(header){header.hidden=coverOnly&&!editorPreview;header.classList.toggle('preview-cover',coverOnly&&editorPreview);}requestFit();$('feedback').textContent='';$('feedback').className='';$('task').textContent=instruction(s);$('step').textContent=s.type==='video'?'Видеоматериал':s.type==='choice'?'Вопрос':s.type==='message'?'Пояснение':s.type==='slide'?'Презентация':'Практическое задание';stats();if($('task-title'))$('task-title').textContent=s.taskTitle||({video:'Просмотр видео',choice:'Выбор решения',form:'Работа в программе',click:'Работа в программе',message:'Изучение материала',slide:'Презентация'})[s.type]||'Учебный шаг';if($('task-banner')){const banner=$('task-banner');banner.hidden=['end','intro'].includes(s.type)||['guide','section-end'].includes(s.template);banner.style.visibility=s.template==='sections'?'hidden':'';}if($('work-bar'))$('work-bar').hidden=['end','intro'].includes(s.type);
  document.documentElement?.setAttribute('data-course-mode',exam?'test':'learn');
  sectionControls();
  updateCrmNavigation(s);
  progress();
  if(guided&&s.type==='end'){
   area.className='terminal-screen';
   renderGuidedResult(area);return;
  }
  if(s.type==='return'){
   if(!learning&&!replay&&s.penalty!==false)state.errors++;
   // Return nodes are explicit in the graph; target must be a choice, so no automatic loop.
   go(s.next);return;
  }
  if(s.type==='intro'){
   const card=el('div',undefined,area,'business-cover');
   renderBusinessBrand(card);
   const center=el('div',undefined,card,'business-center');
   el('div','КОРПОРАТИВНОЕ ОБУЧЕНИЕ',center,'business-eyebrow');
   el('h2',course.title,center,'business-title');
   if(s.body?.trim())el('p',s.body,center,'business-description');
   if(guided&&state.done)el('p','Экзамен сдан',center,'business-description');
   else button('Начать',()=>go(s.next),center,'business-start');
   renderBusinessFooter(card);
   return;
  }
  if(s.type==='end'){mark(s.id);progress();state.done=true;state.score=learning?0:Math.max(0,100-state.errors*(Number.isFinite(course.penalty)?course.penalty:10));const card=el('div',undefined,area,'completion-card');el('div','✓',card,'completion-icon');el('div',course.previewScope==='step'?'ПРОВЕРКА ШАГА ЗАВЕРШЕНА':exam?'ЭКЗАМЕН ЗАВЕРШЁН':'ОБУЧЕНИЕ ЗАВЕРШЕНО',card,'completion-kicker');el('h2',course.title,card,'completion-title');el('p',s.body||'Вы прошли все необходимые задания.',card,'completion-description');const metrics=el('div',undefined,card,'completion-metrics');if(learning)el('span','Обучение завершено · без оценки',metrics);else{el('span','Ошибок: '+state.errors,metrics);el('span','Результат: '+state.score+' из 100',metrics);}el('p',learning?'Можно пройти обучение заново или нажать «Завершить», чтобы закрыть прохождение.':course.preview?'Нажмите «Завершить», чтобы закрыть предпросмотр.':'Нажмите «Завершить», чтобы закончить просмотр и передать результат.',card,'completion-hint');const status=el('p','',card,'finish-status');status.setAttribute('role','status');const actions=el('div',undefined,card,'completion-actions');if(learning)button('Пройти заново',restartLearning,actions,'restart-button');const endButton=button('Завершить',()=>finishCourse(endButton,status),actions,'finish-button');save();return;}
  if(s.template==='sections'){renderSections(s,area);return;}
  if(s.template==='section-end'){
   const card=el('section',undefined,area,'completion-card section-completion');
   el('div','✓',card,'completion-icon').setAttribute('aria-hidden','true');
   el('h2',course.title,card,'completion-title');
   el('h3',s.sectionTitle||'Раздел',card,'section-completion-title');
   el('p',s.body||'Раздел завершён.',card,'section-completion-note');
   button(byId[s.next]?.template==='sections'?'К выбору разделов':'Продолжить',()=>go(s.next),card,'finish-button');
   return;
  }
  const viewport=el('div',undefined,area,'media-viewport');const stage=el('div',undefined,viewport,'stage');const actions=footer(area),navSlot=el('div',undefined,actions,'screen-next');let controls=stage,confirmForm=null;
  if(s.background){const img=el('img',undefined,stage);img.src=s.background;img.alt='Экран программы';watchMedia(stage,viewport);img.onload=()=>{if(version!==generation)return;mediaRatio=img.naturalWidth/img.naturalHeight||16/9;imageRatios.set(s.background,mediaRatio);requestFit();};const zoom=button('Увеличить',()=>{mediaZoom=mediaZoom===1?2:1;zoom.textContent=mediaZoom===1?'Увеличить':'Вписать';viewport.classList.toggle('zoomed',mediaZoom>1);fitMedia();},actions,'screen-control zoom-button');img.onerror=()=>{$('feedback').textContent='Не удалось загрузить скриншот.';};stage.classList.add('screenshot');}
  else{controls=el('div',undefined,stage,'controls');}
  if(crmSection)actions.parentElement?.remove();
  else if(!course.previewAutoExpanded){
   fullscreenControl=button('На весь экран',toggleFullscreen,actions,'screen-control fullscreen-button');
   updateFullscreen();
  }
  if(s.background&&visualMarkup)for(const visual of s.decorations||[])stage.insertAdjacentHTML('beforeend',visualMarkup(visual));
  const backgroundVideo=s.video&&byId[s.video];
  if(s.type==='choice'&&backgroundVideo){stage.replaceChildren();stage.classList.add('video-stage');watchMedia(stage,viewport);if(frames.has(s.video)){const img=el('img',undefined,stage);img.src=frames.get(s.video);img.alt='Последний кадр ситуации';img.onload=()=>{if(version===generation){mediaRatio=img.naturalWidth/img.naturalHeight||16/9;requestFit();}};}else{const v=el('video',undefined,stage);v.src=backgroundVideo.src;v.preload='auto';v.playsInline=true;v.muted=true;v.setAttribute('aria-label','Последний кадр ситуации');v.addEventListener('loadedmetadata',()=>{if(version===generation){mediaRatio=v.videoWidth/v.videoHeight||16/9;requestFit();}});fit(v);if(s.showMode==='time')v.onloadedmetadata=()=>{v.currentTime=Math.min(Number(s.showAt)||0,Math.max(0,v.duration-.04));v.pause();};if(state.frameId===s.video&&state.frameTime>0){v.onloadedmetadata=()=>{v.currentTime=state.frameTime;v.pause();};}v.onerror=()=>{$('feedback').textContent='Не удалось загрузить последний кадр видео.';};}controls=el('div',undefined,stage,'video-options');}
  if(s.template==='crm'){
   crmViewport=viewport;
   const next=(address,amendment)=>{
    if(typeof address==='string')state.crmAddress=address;
    if(amendment)state.crmAmendment=amendment;
    go(s.next);
   };
   const advance=action=>{
    if(version!==generation||currentCrmActions.has(action)||currentCrmActions.size>=(crmActions[s.crmScreen]||0))return;
    currentCrmActions.add(action);
    progress();
   };
   const orderGuide=['orders','account','offer','review'].includes(s.crmScreen)||s.crmScreen==='home'&&byId[s.next]?.crmScreen==='orders';
   if(crm?.(controls,s.crmScreen,{next,wrong,advance,learn:!exam,orderGuide,address:state.crmAddress,amendment:state.crmAmendment,rules:exam?{...s.crmRules,...s.examCrmRules}:s.crmRules})){
    controls.classList.add('crm-host');
   }else el('p','Не удалось открыть экран учебной CRM.',controls);
   return;
  }
  if(s.type==='slide'){if(!s.background)el('p','Слайд не найден.',controls);button('Далее',()=>go(s.next),navigation(navSlot));return;}
  if(s.type==='message'){
   if(s.template==='guide'){
    renderGuide(s,controls);
    if(s.guideVariant!=='crm')button(s.button||'Далее',()=>go(s.next),navigation(navSlot));
    return;
   }
   if(s.template==='cards'){const cards=el('div',undefined,controls,'template-cards');(s.body||'').split('\n').filter(Boolean).forEach(t=>el('p',t,cards));}else if(s.template==='dialog'){(s.body||'').split('\n').filter(Boolean).forEach((t,i)=>el('p',t,controls,'dialog-bubble '+(i%2?'reply':'')));}else el('p',s.body||'',controls,'message');button(s.button||'Далее',()=>go(s.next),navigation(navSlot));return;
  }
  if(s.type==='video'){
   stage.classList.add('video-stage');watchMedia(stage,viewport);stage.replaceChildren();const v=el('video',undefined,stage);v.controls=true;v.setAttribute('controlsList','nofullscreen');v.playsInline=true;v.preload='metadata';v.src=s.src;currentVideo=v;v.addEventListener('loadedmetadata',()=>{if(version!==generation)return;mediaRatio=v.videoWidth/v.videoHeight||16/9;requestFit();});
   const loading=el('span','Загрузка видео…',stage,'video-loading');v.oncanplay=()=>loading.remove();v.onwaiting=()=>{loading.textContent='Загрузка видео…';if(!loading.parentNode)stage.append(loading);};const choice=byId[s.next];let shown=false;function timedChoice(){if(shown||choice?.type!=='choice'||choice.video!==s.id||choice.showMode!=='time'||v.currentTime<Number(choice.showAt||0))return;shown=true;v.pause();state.time=v.currentTime;const box=el('div',undefined,stage,'video-options timed-options');decorateOptions(choice,box);save();}
   const resume=state.time;v.onloadedmetadata=()=>{if(version!==generation)return;if(resume>0&&resume<v.duration)v.currentTime=resume;};
   v.ontimeupdate=()=>{timedChoice();if(version===generation&&Date.now()-lastSave>5000){lastSave=Date.now();save();}};
   v.onerror=()=>{$('feedback').textContent='Видео не загрузилось. Проверьте файл или кодек.';};
   v.onended=()=>{if(version!==generation)return;if(choice?.showMode==='time'&&choice.video===s.id){timedChoice();if(shown)return;}if(s.options){const choices=el('div',undefined,stage,'video-options');s.options.forEach(o=>button(o.label,()=>o.wrong?wrong(o.error):go(o.next),choices));}else go(s.next);};
   const promise=v.play();if(promise?.catch)promise.catch(()=>{});return;
  }
  function options(parent){if(s.video){decorateOptions(s,parent);return;}s.options.forEach(o=>{const b=button(o.label,()=>o.wrong?wrong(o.error):go(o.next),parent,'choice-button');if(s.background&&o.rect){overlay(b,o.rect);b.classList.add('hotspot');}});}
  if(s.type==='choice'){
   if(s.selectBeforeContinue){const form=el('form',undefined,controls);form.id='choice-form';s.options.forEach((o,i)=>{const label=el('label',undefined,form,'radio-label');const input=el('input',undefined,label);input.type='radio';input.name='choice';input.value=String(i);input.setAttribute('aria-label',o.label);if(s.background&&o.rect){overlay(label,o.rect);label.classList.add('screen-radio');}else label.append(document.createTextNode(o.label));});const b=el('button','Далее',navigation(navSlot));b.type='submit';b.setAttribute('form','choice-form');form.onsubmit=e=>{e.preventDefault();const checked=form.querySelector('input:checked');if(!checked){wrong(s.error);return;}const o=s.options[Number(checked.value)];if(o.wrong)wrong(o.error);else go(o.next);};}else options(controls);
  }else if(s.type==='input'||s.type==='form'){
   const fields=s.type==='input'?[{id:'single',label:s.label||'Введите значение',expected:s.expected,rule:s.rule||'exact',caseSensitive:s.caseSensitive,rect:s.rect,placeholder:s.placeholder}]:s.fields;
   const form=el('form',undefined,controls);form.id='step-form';const inputs=[];
   const previous=screenValues.get(s.id);
   fields.forEach(field=>{
    let f=field;
    if(exam&&['select','radio'].includes(field.kind)){
     const choices=field.examChoices?.trim()||field.choices||'';
     const initial=choices.split('\n').some(option=>option.trim()===field.initial)?field.initial:'';
     f={...field,choices,initial,expected:field.examExpected?.trim()||field.expected};
    }
    const kind=f.kind||'text',label=el('label',s.background?'':f.label,form,'field-label kind-'+kind);if(s.background)overlay(label,f.rect);let input;if(kind==='selection'){
 input=el('button',s.background?'':'Выбрать',label,'screen-selection');
 input.type='button';input.checked=!!f.initialChecked;
 input.setAttribute('aria-pressed',String(input.checked));
 input.setAttribute('data-selected',String(input.checked));
 input.onclick=()=>{input.checked=!input.checked;input.setAttribute('aria-pressed',String(input.checked));input.setAttribute('data-selected',String(input.checked));if(!s.background)input.textContent=input.checked?'Выбрано':'Выбрать';};
}else if(kind==='select'){input=el('select',undefined,label);el('option','',input).value='';for(const t of (f.choices||'').split('\n').map(t=>t.trim()).filter(Boolean)){el('option',t,input).value=t;}input.value=f.initial||'';}else if(kind==='checkbox'){input=el('input',undefined,label);input.type='checkbox';input.checked=!!f.initialChecked;if(!s.background)el('span',f.label,label);}else if(kind==='radio'){input=el('div',undefined,label,'radio-group');for(const [i,t] of (f.choices||'').split('\n').map(t=>t.trim()).filter(Boolean).entries()){const item=el('label',undefined,input),r=el('input',undefined,item);r.type='radio';r.name=f.id;r.value=t;r.checked=t===f.initial;r.setAttribute('aria-label',f.label+': '+t);el('span',t,item);} }else{input=el('input',undefined,label);input.type=f.inputType==='password'?'password':'text';input.autocomplete=f.inputType==='password'?'new-password':'off';input.spellcheck=false;input.placeholder=exam?'':f.placeholder||'';}
   input.setAttribute('aria-label',f.label||'Поле ввода');const read=()=>['checkbox','selection'].includes(kind)?String(input.checked):kind==='radio'?(input.querySelector('input:checked')?.value||''):input.value;const set=value=>{if(kind==='selection'){input.checked=value==='true';input.setAttribute('aria-pressed',String(input.checked));input.setAttribute('data-selected',String(input.checked));if(!s.background)input.textContent=input.checked?'Выбрано':'Выбрать';}else if(kind==='checkbox')input.checked=value==='true';else if(kind==='radio')input.querySelectorAll('input').forEach(r=>r.checked=r.value===value);else input.value=value;};if(f.autofill){const value=state.values[refKey(f.autofill.stepId,f.autofill.fieldId)];if(value!==undefined)set(value);else {$('feedback').textContent='Для автозаполнения сначала заполните исходное поле.';$('feedback').className='error';}}if(previous?.has(f.id))set(previous.get(f.id));inputs.push({f,input,read,set});});
   if(s.background)rememberScreen=()=>screenValues.set(s.id,new Map(inputs.map(item=>[item.f.id,item.read()])));
   const submit=el('button',s.button||'Далее',navigation(navSlot));submit.type='submit';submit.setAttribute('form','step-form');
   if(s.background&&s.submitRect){const hit=el('button',s.button||'Далее',stage,'hotspot');hit.type='submit';hit.setAttribute('form','step-form');overlay(hit,s.submitRect);}
   form.onsubmit=(e,next=s.next)=>{e.preventDefault();if(!next)return;let failed=null,message='';const raw=new Map(inputs.map(item=>[item.f.id,item.read()]));for(const item of inputs){message='';const {f,input}=item,value=item.read(),kind=f.kind||'text';let valid=true;if(kind==='selection'){valid=f.selectionRequired!==true||value==='true';if(!valid)message='Сначала выберите область «'+f.label+'».';}else if(kind==='checkbox')valid=value===String(f.expectedChecked!==false);else if(['select','radio'].includes(kind))valid=value===f.expected;else if(f.rule==='match'){const source=f.match;if(source?.stepId===s.id&&raw.has(source.fieldId))valid=value===raw.get(source.fieldId);else{const expected=source&&state.refs[refKey(source.stepId,source.fieldId)];if(!expected||!state.salt){$('feedback').textContent=exam?'Для продолжения требуется исходный шаг. Начните прохождение с него.':'Исходное значение не заполнено. Пройдите исходный шаг.';$('feedback').className='error';return;}valid=hash(state.salt+'\0'+value)===expected;}message='Значение должно в точности совпадать с исходным полем. Проверьте регистр и пробелы.';}else{let v=f.trim===false?value:value.trim(),expected=f.trim===false?String(f.expected||''):String(f.expected||'').trim();if(!f.caseSensitive){v=v.toLocaleLowerCase();expected=expected.toLocaleLowerCase();}if(f.rule==='any')valid=!!v.trim();else if(f.rule==='oneOf')valid=(f.accepted||'').split('\n').filter(t=>t.trim()).some(t=>(f.caseSensitive?(f.trim===false?t:t.trim()):(f.trim===false?t:t.trim()).toLocaleLowerCase())===v);else if(f.rule==='range'){const number=Number(value.trim().replace(',','.'));valid=/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value.trim())&&number>=Number(f.min)&&number<=Number(f.max);}else if(f.rule==='email')valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());else if(f.rule==='phone')valid=/^\+?[\d\s()-]+$/.test(value.trim())&&value.replace(/\D/g,'').length>=10&&value.replace(/\D/g,'').length<=15;else {if(f.rule==='url'){v=v.replace(/^https?:\/\//,'').replace(/\/$/,'');expected=expected.replace(/^https?:\/\//,'').replace(/\/$/,'');}valid=v===expected;}}if(!valid){failed=item;break;}}
   inputs.forEach(({input})=>input.removeAttribute('aria-invalid'));if(failed){if(!exam){failed.input.setAttribute('aria-invalid','true');failed.input.focus();}const label=failed.f.label||'без названия',kind=failed.f.kind;const fallback=kind==='select'?'В списке «'+label+'» выбран неверный вариант.':kind==='radio'?'Проверьте вариант в «'+label+'».':'Проверьте поле «'+label+'».';wrong(failed.f.error||message||(fallback+(s.error?' '+s.error:'')));return;}
   const nextValues={...state.values},nextRefs={...state.refs};for(const item of inputs){const k=refKey(s.id,item.f.id),value=item.read();if(autofillKeys.has(k)){if(value.length>64){wrong('Для автозаполнения используйте значение не длиннее 64 символов.');return;}nextValues[k]=value;}if(needed.has(k)){if(!salt()){$('feedback').textContent='В браузере недоступно сопоставление полей.';return;}nextRefs[k]=hash(state.salt+'\0'+value);}}if(JSON.stringify({...state,values:nextValues,refs:nextRefs}).length>3600){$('feedback').textContent='Превышен объём сохраняемых данных. Сократите значения для автозаполнения.';return;}state.values=nextValues;state.refs=nextRefs;go(next);};
   confirmForm=next=>form.onsubmit({preventDefault(){}},next);

  }else if(s.type==='click'){
   if(s.rect||!s.jumps?.length){const hit=button(s.label||'Продолжить',()=>go(s.next),stage,s.background?'hotspot':'');if(s.background)overlay(hit,s.rect);}
   if(s.showNext===true&&s.next)button('Далее',()=>go(s.next),navigation(navSlot));
  }
  if(s.background)for(const j of s.jumps||[]){
   const hit=button(j.label,()=>{
    const check=j.checkBeforeJump??s.fields?.some(f=>f.kind!=='selection'||f.selectionRequired===true);
    if(check&&confirmForm)confirmForm(j.next);
    else go(j.next);
   },stage,'hotspot');
   overlay(hit,j.rect);
  }
  requestFit();
  stage.addEventListener('click',e=>{if(s.countMissClicks===true&&(e.target===stage||e.target.tagName==='IMG'))wrong();});
 }
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save();});window.addEventListener('pagehide',e=>{if(e.persisted)save();else api.finish(replay?.state||state);});if($('save'))$('save').onclick=save;render();save();
 return {getState:()=>({...state,refs:{...state.refs}}),destroy(){clearTaskError();generation++;if(currentVideo)currentVideo.pause();api.finish(replay?.state||state);}};
}
const css=`:root{--accent:#005ca9;--course-font:Arial;--heading-color:#21384f;--text-color:#21384f}*{box-sizing:border-box}html{height:100%;overflow:hidden}body{margin:0;height:100vh;height:100dvh;display:flex;flex-direction:column;background:#f4f7fb;color:var(--text-color);font:14px/1.45 var(--course-font),sans-serif;overflow:hidden;padding:10px 16px;gap:8px}.course-header{display:flex;align-items:center;gap:12px;min-height:24px;flex-shrink:0}.course-header h1{font-size:13px;font-weight:600;color:var(--heading-color);margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#course-logo{max-width:100px;max-height:24px;object-fit:contain}#course-logo[hidden]{display:none}.error-counter{white-space:nowrap;font-size:11px;color:#647b91;padding:3px 7px;background:#fff;border:1px solid #d8e2ec;border-radius:4px}main{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}.segmented-progress{display:flex;gap:4px;height:4px;flex-shrink:0;margin:0 0 2px}.segmented-progress span{flex:1;min-width:1px;background:#d8e4ef;border-radius:2px}.segmented-progress .complete{background:var(--accent)}.segmented-progress .current{background:#79aad5}.task-banner{display:flex;align-items:flex-start;gap:12px;padding:9px 13px;background:var(--accent);color:white;border-radius:5px;flex-shrink:0;min-height:38px}.task-banner[hidden]{display:none}.task-label{font-size:12px;white-space:nowrap;padding-right:12px;border-right:1px solid #ffffff55;line-height:20px}#task,#task-error-message{font-size:13px;line-height:20px;margin:0;min-width:0;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-wrap;flex:1}.task-banner.expanded #task{display:block;max-height:25vh;overflow:auto}button{font:inherit;border:1px solid var(--accent);background:var(--accent);color:white;cursor:pointer;border-radius:4px;padding:8px 18px;margin:0}button:hover{filter:brightness(.94)}button:disabled{opacity:.65;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #75b1eb;outline-offset:2px}#more-task{padding:0;border:0;background:none;text-decoration:underline;font-size:11px;line-height:20px;white-space:nowrap}#more-task[hidden]{display:none}#work-bar{display:none}#feedback:empty{display:none}#feedback{position:fixed;z-index:25;bottom:55px;left:24px;right:24px;box-shadow:0 3px 14px #78301b18;font-size:12px;padding:7px 11px;border-left:3px solid #bb4030;color:#a23827;background:#fff0ec;border-radius:3px;max-height:13vh;overflow:auto}#screen{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}.media-viewport{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;background:#e9eef4;border:1px solid #d4dfea;border-radius:5px;padding:8px}.media-viewport.zoomed{align-items:flex-start;justify-content:flex-start}.stage{position:relative;flex-shrink:0;border-radius:3px;background:white;border:1px solid #d1dce7;overflow:hidden;width:100%;height:100%}.stage:has(>.controls){overflow:auto}.controls.crm-host{display:flex;max-width:none;height:100%;padding:0}.controls{padding:22px;max-width:950px;margin:auto}.stage.screenshot>img,.video-stage>video,.video-stage>img{display:block;width:100%;height:100%;object-fit:contain}.video-stage{background:#102137;border-color:#102137}.page-caption{font-size:10px;color:#7b8fa2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.navigation{position:absolute;bottom:0;right:0;display:flex;justify-content:flex-end;max-width:65%;min-height:32px}.navigation button{font-size:12px;padding:7px 20px;min-width:115px}.video-options{position:absolute;left:5%;right:5%;bottom:14%;display:flex;gap:12px;flex-wrap:wrap;justify-content:center;background:#102b46dc;padding:12px;border-radius:5px}.video-options .choice-button{flex:1;min-width:150px}.positioned-options{inset:0!important;padding:0!important;background:none!important;display:block!important;pointer-events:none}.positioned-options button{pointer-events:auto;min-width:0!important;margin:0;padding:4px 7px;overflow:auto}.video-loading{position:absolute;top:10px;left:10px;background:#102137cc;color:#fff;font-size:11px;padding:5px 10px}.field-label{display:block;margin:14px 0;font-size:13px}.field-label input,.field-label select{display:block;width:420px;max-width:100%;padding:10px;font:inherit;border:1px solid #b5c8da;border-radius:4px;background:white;color:#24364b}.screenshot .field-label{position:absolute;display:flex;align-items:center;margin:0;padding:0;gap:5px}.screenshot .field-label input:not([type=checkbox]):not([type=radio]),.screenshot .field-label select{width:100%;height:100%;min-width:0;max-width:100%;padding:2px 6px;margin:0;font-size:var(--field-font,14px);border-radius:4px}.kind-checkbox{display:flex;align-items:center;gap:7px}.kind-checkbox input{width:auto;accent-color:var(--accent)}.screenshot .kind-checkbox input{width:100%;height:100%;margin:0;accent-color:var(--accent)}input[aria-invalid=true],select[aria-invalid=true],.radio-group[aria-invalid=true]{outline:2px solid #bc4431}.radio-label{display:flex;gap:10px;align-items:center;padding:12px 0}.radio-label input{accent-color:var(--accent)}.screen-radio{margin:0;padding:0 10px;cursor:pointer;background:transparent}.screen-radio input{width:clamp(12px,1.8vw,22px);height:clamp(12px,1.8vw,22px);margin:0}.radio-group{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%;height:100%;background:#ffffffed}.radio-group label{display:flex;align-items:center;gap:6px;margin:2px;font-size:var(--field-font,13px)}.radio-group input{width:auto;padding:0;accent-color:var(--accent)}.hotspot{opacity:0;margin:0;border:0;padding:0;min-width:0;min-height:0}.hotspot:focus-visible{opacity:.65;outline:3px solid #005ca9}.choice-button{display:block;margin:6px 0}.message{white-space:pre-wrap;line-height:1.8}.template-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}.template-cards p{border-top:3px solid var(--accent);background:#f2f7fb;padding:18px}.dialog-bubble{background:#edf3fa;border-radius:10px;padding:16px;max-width:80%;white-space:pre-wrap}.dialog-bubble.reply{margin-left:auto;background:var(--accent);color:white}.terminal-screen{align-items:center;justify-content:center;overflow:auto}.completion-card{max-width:750px;width:100%;max-height:100%;overflow:auto;text-align:center;background:white;border:1px solid #d1dfeb;border-top:4px solid var(--accent);border-radius:7px;padding:28px 32px}.completion-title{font-size:25px;line-height:1.3;color:var(--heading-color);margin:12px auto 16px;overflow-wrap:anywhere}.completion-kicker{font-size:10px;letter-spacing:1px;color:#7890a6;font-weight:600}.completion-description{white-space:pre-wrap;overflow-wrap:anywhere;font-size:20px;font-weight:700;line-height:1.5;margin:12px 0;color:#005ca9}.completion-icon{display:grid;place-items:center;margin:0 auto 18px;width:52px;height:52px;border-radius:50%;background:#edf5fc;color:var(--accent);font-size:28px}.intro-logo{max-width:180px;max-height:60px;margin-bottom:18px}.completion-metrics{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:20px 0}.completion-metrics span{background:#f2f7fb;padding:8px 13px;font-size:12px;border:1px solid #dae7f2;border-radius:4px}.completion-hint,.finish-status{font-size:11px;color:#7890a6;line-height:1.7;margin-top:18px}.finish-status:empty{display:none}.finish-status.failure{color:#a33e2d;background:#fff0ec;padding:9px}.finish-button{display:block;margin:20px auto 0;min-width:170px}#session-warning{font-size:11px;padding:6px 10px;background:#fff7df;color:#7c652e;max-height:10vh;overflow:auto;flex-shrink:0}#session-warning[hidden]{display:none}@media(max-width:600px){body{padding:8px;gap:6px}main{gap:6px}.course-header{gap:6px}.course-header h1{font-size:11px}.error-counter{font-size:10px}.task-banner{padding:7px 9px;gap:8px}.task-label{font-size:11px;padding-right:8px}#task,#task-error-message{font-size:12px}.segmented-progress{gap:2px}.media-viewport{padding:3px}.navigation button{font-size:11px;min-width:90px;padding:7px 12px}.page-caption{display:none}.positioned-options button{font-size:clamp(9px,2.7vw,15px)!important;padding:2px}.video-options{padding:6px;gap:6px}.video-options .choice-button{min-width:100px;font-size:11px}.controls{padding:15px}.completion-card{padding:20px 16px}.completion-title{font-size:21px}.completion-description{font-size:18px}.completion-metrics{margin:12px 0}.completion-hint{margin-top:12px}.finish-button{margin-top:14px}}

html{overflow:auto}body{overflow:auto}.task-banner{position:relative;align-items:flex-start}
.task-error{position:absolute;inset:0;padding:inherit;gap:inherit;display:flex;align-items:flex-start;background:#a12b24;color:#fff;border-radius:inherit;z-index:2;overflow:auto}
.task-error[hidden]{display:none}
#task-error-message{display:block;overflow:visible;overflow-wrap:anywhere}

#task{display:block;-webkit-line-clamp:unset;overflow:visible;white-space:pre-wrap;overflow-wrap:anywhere}
#more-task{display:none!important}#screen.content-screen{min-height:180px}
.hotspot{opacity:1;color:transparent;background:rgba(0,92,169,.05)}
.hotspot,.screenshot .field-label{border:1px solid rgba(0,92,169,.65);border-radius:4px;animation:area-outline 4.5s ease-in-out infinite}
.hotspot:focus-visible{opacity:1;color:transparent}
.hotspot:hover,.hotspot:focus-visible,.screenshot .field-label:focus-within{animation:none}
@keyframes area-outline{0%,100%{border-color:transparent}50%{border-color:rgba(0,92,169,.65)}}
@media(prefers-reduced-motion:reduce){.hotspot,.screenshot .field-label{animation:none}}

.navigation.guide-navigation{left:0;right:0;max-width:100%;justify-content:center}
.learner-guide h2{color:var(--heading-color);font-size:clamp(22px,3vw,34px);margin:0 0 5px}
.guide-subtitle{margin:0 0 20px;color:#51677e}
.crm-guide-modes{margin:10px 0 5px;color:#405a72}
.crm-guide-actions{display:flex;justify-content:center;margin-top:20px}
.crm-guide-actions button{min-width:180px;padding:10px 20px}

/* Section selection shares the fitted media frame with the practice screens. */
.stage.sections-stage{container-type:inline-size;background:#fff}
.business-cover.sections-panel{height:100%;min-height:0;padding:clamp(12px,3.5cqw,42px);border-inline:0;border-bottom:0;box-shadow:none}
.sections-panel .business-brand{min-height:0;padding-bottom:clamp(6px,1.5cqw,18px)}
.sections-panel .business-logo{width:clamp(140px,18.9vw,238px)}
.sections-heading{display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;padding-top:clamp(8px,2.3cqw,28px)}
.sections-heading .business-title{font-size:clamp(20px,3.8cqw,45px)}
.section-summary{margin:0;color:#56718b;font-size:clamp(11px,1.35cqw,15px);font-variant-numeric:tabular-nums}
.sections-body{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px;padding-block:clamp(8px,2cqw,24px)}
.sections-panel .business-bottom{padding-top:clamp(5px,1.3cqw,16px);gap:6px 12px}
.sections-list{flex:none;display:flex;flex-wrap:wrap;justify-content:center;gap:14px;list-style:none;margin:0 auto auto;padding:8px 10px 16px;width:min(100%,960px)}
.sections-list-four{max-width:655px}
.section-slot{flex:1 1 250px;max-width:304px;min-width:0}
.section-card{width:100%;height:100%;min-height:78px;display:grid;grid-template-columns:36px minmax(0,1fr);align-items:center;text-align:left;gap:12px;padding:12px;border:1px solid #e3eaf1;border-radius:11px;background:#fff;color:#21384f;box-shadow:0 2px 3px #17395808,0 8px 18px #1739580f}
.section-open{border-color:#aec8de;box-shadow:0 2px 4px #1739580a,0 9px 20px #1739581a}
.section-open:hover{border-color:#8cacc8;background:#f6faff;filter:none}
.section-done{grid-template-columns:36px minmax(0,1fr) 30px;border-color:#c8ded1}
.section-locked{background:#f2f4f6;border-color:#d4dae0;box-shadow:none}
.section-locked .section-icon{background:#e7ebef;color:#697581}
.section-locked .section-label{color:#4e5b68}
.section-icon{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:#f0f4f8;color:#587087}
.section-open .section-icon{background:#e9f3fd;color:#005398}
.section-done .section-icon{background:#eaf5ee;color:#236346}
.section-icon svg{display:block;width:19px;height:19px}
.section-details{min-width:0}
.section-label{display:block;margin:0;color:#20364b;font-size:14px;font-weight:650;line-height:1.3;overflow-wrap:anywhere}
.section-status{display:inline-flex;align-items:center;gap:5px;margin-top:4px;font-size:11px;line-height:1.3;color:#586d80}
.section-done .section-status{color:#236346;font-weight:600}
.section-done .section-status::before{content:'✓';font-size:12px}
.section-retry{display:grid;place-items:center;width:30px;height:30px;padding:0;border:1px solid #d7e5dc;border-radius:7px;background:#f6fbf8;color:#236346;font-size:0;line-height:1}
.section-retry::before{content:'↻';font-size:17px}
.section-retry:hover{border-color:#9bbca8;background:#eaf5ee}
@container(max-width:340px){
 .sections-list{padding-inline:4px}
 .section-card{gap:8px;padding:9px}
}
.guide-layout{display:grid;grid-template-columns:minmax(230px,1fr) minmax(260px,1.15fr);gap:25px;align-items:start}
.guide-marked{position:relative}
.guide-marker{position:absolute;left:-15px;top:50%;transform:translateY(-50%);display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--accent);color:white;border:2px solid white;box-shadow:0 1px 4px #183e6240;font:700 12px Arial,sans-serif;z-index:2}
.guide-demo-top .guide-marked{padding-left:16px}
.guide-demo-top .guide-marker{left:-10px}
.guide-demo small.guide-marked{display:block;padding-left:16px}
.guide-progress{margin-top:18px!important}
.guide-demo{border:1px solid #c9d9e9;border-radius:10px;padding:20px;background:#f5f9fd;position:sticky;top:0}
.guide-demo-top{display:flex;justify-content:space-between;font-size:11px;color:#526c86;margin:10px 0 14px}
.guide-progress{display:flex;gap:4px;margin:7px 0 14px}
.guide-progress i{height:5px;flex:1;background:#d2e1f1;border-radius:3px}
.guide-progress .complete{background:var(--accent)}
.guide-task{background:var(--accent);color:white;padding:10px;border-radius:5px}
.guide-demo h3{font-size:20px;color:var(--heading-color);margin:20px 0 12px}
.guide-demo p{margin:10px 0 5px}
.guide-field{background:white;border:1px solid #8aa4bd;border-radius:4px;padding:8px;color:#344c64}
.guide-active{margin:18px 0 12px;background:#e6f1ff;border:1px solid var(--accent);border-radius:5px;padding:10px;color:var(--accent);animation:area-outline 4.5s ease-in-out infinite;text-align:center}
.guide-error{background:#fff0ed;border:1px solid #df7878;color:#a02a24;padding:10px;border-radius:5px;margin:16px 0 10px}
.guide-list{display:grid;gap:14px}
.guide-item{display:flex;gap:10px;font-size:13px}
.guide-number{display:flex;align-items:center;justify-content:center;background:var(--accent);color:white;border-radius:5px;width:27px;height:27px;flex-shrink:0}
.guide-item strong{font-size:15px;color:var(--heading-color)}
.guide-item p{margin:3px 0 0;line-height:1.45}
.guide-note{margin:20px 0 0;font-size:12px;color:#51677e}
.crm-guide-example{display:grid;grid-template-columns:minmax(200px,.9fr) minmax(260px,1.1fr);gap:6px 22px;align-items:start;margin-top:16px;padding:14px;border:1px solid #dce6ef;border-radius:6px;background:white}
.crm-guide-example h3{display:flex;align-items:center;gap:8px;margin:0;color:var(--heading-color);font-size:16px}
.crm-guide-example>p{grid-column:1;margin:0;padding-left:35px;font-size:13px;line-height:1.5}
.crm-guide-preview{grid-column:2;grid-row:1/span 4;display:grid;gap:6px;min-width:0;align-self:center}
.crm-guide-preview .task-error{position:static}
.crm-guide-preview .task-banner{font-size:13px;line-height:20px}
.crm-guide-preview :is(.course-section-return,.fullscreen-button){justify-self:end;white-space:normal;text-align:right}
.crm-guide-preview .crm-work.crm-guide-address{padding:0;background:none;border:0;overflow:visible}
.crm-guide-preview .crm-guide-address dialog.crm-address-dialog[open]{position:static;margin:0;width:100%;max-width:none;max-height:none;overflow:visible}
.crm-guide-preview .crm-guide-address .crm-formrow:not(:has([name=street],[name=house])){display:none}
.crm-guide-extra,.crm-guide-custom{color:#51677e}
.crm-guide-custom{margin-top:14px}
@media(max-width:675px){.crm-guide-example{grid-template-columns:1fr;gap:8px}.crm-guide-preview{grid-column:1;grid-row:auto}.crm-guide-example>p{padding-left:0}}
@media(max-width:650px){.guide-layout{grid-template-columns:1fr}.guide-demo{position:static}.guide-list{gap:12px}}
@media(prefers-reduced-motion:reduce){.guide-active{animation:none}}

.course-section-return{font:inherit;font-size:12px;padding:4px 8px;white-space:nowrap;background:#fff;color:#17456d;border-color:#a9c4db}
.course-section-return[hidden]{display:none}
.course-header>.course-section-return{margin-left:auto}
.course-status{display:flex;align-items:center;gap:8px;margin-left:auto}
.course-header>.course-section-return:not([hidden])+.course-status{margin-left:0}
.preview-close,.screen-control{font:inherit;font-size:12px;padding:4px 9px;background:#fff;color:#17456d;border-color:#a9c4db}
html:fullscreen{background:#f4f7fb}
#screen.sections-screen{padding-bottom:40px}
.screen-footer{display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;flex-shrink:0;min-height:32px}
.screen-actions{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:5px 8px;margin-left:auto;max-width:100%}
.screen-next:empty{display:none}
.screen-next .navigation{position:static;max-width:none}
.screen-control{display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
.zoom-button::before,.fullscreen-button::before{content:'';width:14px;height:14px;flex:none;background:currentColor;mask:var(--screen-control-icon) center/contain no-repeat}
.zoom-button{--screen-control-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='m16 16 4 4'/%3E%3C/svg%3E")}
.fullscreen-button{--screen-control-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 4H4v4m12-4h4v4m0 8v4h-4M4 16v4h4'/%3E%3C/svg%3E")}
.fullscreen-button[aria-pressed="true"]{--screen-control-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 8h4V4m12 4h-4V4m4 12h-4v4M4 16h4v4'/%3E%3C/svg%3E")}
@media(max-width:420px){.screen-control{padding:4px 6px;font-size:11px}.screen-actions{gap:5px}}
.preview-close[hidden],.preview-note[hidden]{display:none}
.preview-note{font-size:11px;color:#647b91;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
.preview-cover #course-logo,.preview-cover h1,.preview-cover .error-counter{display:none}
@media(max-width:500px){.course-header{gap:6px}.course-header:has(.preview-close:not([hidden])) .course-section-return{white-space:normal;text-align:left}}
@media(max-width:500px){.course-header:has(.course-section-return:not([hidden])){flex-wrap:wrap}.course-header:has(.course-section-return:not([hidden])) h1{width:100%}}
.section-preview-toggle{align-self:center;flex:none}
.section-preview-toggle[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:white}
.section-mode-hint{flex:none;width:min(100%,600px);margin:0 auto;text-align:center;color:#435d75;font-size:12px;line-height:1.4}
.section-mode-hint p{margin:0}
.section-mode-hint p+p{margin-top:3px}
.section-mode-picker{flex:none;display:flex;gap:8px;width:min(100%,420px);margin:7px auto 0}
.section-mode-button{display:grid;gap:3px;flex:1;min-width:0;padding:5px 10px;text-align:left;background:#fff;color:#17456d;border-color:#b9ccde}
.section-mode-button span{font-size:11px}
.section-mode-button[aria-pressed=true]{opacity:1;background:var(--accent);color:white;border-color:var(--accent)}
.section-failure{flex:none;margin:8px auto 0;padding:8px 10px;background:#fff4ee;border:1px solid #ebc4ad;border-radius:5px;width:min(100%,580px);font-size:12px;color:#753f23}
.section-failure p{margin:3px 0 6px}
.section-failure-actions{display:flex;flex-wrap:wrap;gap:6px}
.section-failure-actions button{padding:4px 9px;font-size:11px}
.section-failure-actions .restart-button{background:#fff;color:var(--accent)}
.guide-section-navigation{margin-top:20px;padding:10px 12px;border:1px solid #d9e6ee;border-radius:5px;background:#f6fafd;font-size:13px}
.guide-section-navigation p{margin:5px 0 0}
.guide-section-button{display:inline-block;margin-top:7px;border:1px solid #a9c4db;border-radius:4px}
.course-header[hidden],.segmented-progress[hidden]{display:none}
.business-cover{width:100%;min-height:100%;background:#fff;border:1px solid #dce5ef;border-top:4px solid var(--accent);display:flex;flex-direction:column;padding:clamp(22px,4vw,55px);text-align:left;box-shadow:0 15px 40px #153c6410}
.business-brand{border-bottom:1px solid #dde5ed;padding-bottom:24px;min-height:75px}
.business-logo{display:block;width:clamp(200px,27vw,340px);max-width:100%;height:auto}
.business-center{flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:clamp(30px,5vh,65px) 0;gap:22px}
.business-eyebrow{font-size:11px;letter-spacing:.18em;color:#56718b;font-weight:600}
.business-title{font-size:clamp(26px,4vw,50px);line-height:1.15;font-weight:600;letter-spacing:-.025em;color:var(--heading-color);max-width:1000px;margin:0;overflow-wrap:anywhere}
.business-description{font-size:14px;line-height:1.7;color:#64778a;max-width:700px;margin:0;white-space:pre-wrap}
.business-start{min-width:185px;padding:13px 32px;border-radius:3px;font-size:15px;font-weight:600;margin-top:7px}
.business-bottom{border-top:1px solid #dde5ed;padding-top:20px;display:flex;justify-content:space-between;gap:15px;font-size:10px;letter-spacing:.06em;color:#73869a}
@media(max-width:600px){.business-bottom{flex-direction:column;text-align:center}.business-center{gap:18px}.business-brand{padding-bottom:18px}}
.screen-visual{position:absolute;pointer-events:none;container-type:size;z-index:1;overflow:visible}
.screen-visual svg{display:block;width:100%;height:100%;overflow:visible}
.screen-visual svg>*{vector-effect:non-scaling-stroke}
.visual-text{box-sizing:border-box;width:100%;height:100%;padding:2px;line-height:1.15;white-space:pre-wrap;overflow-wrap:anywhere;overflow:hidden}
.screenshot .field-label,.screenshot .hotspot,.screenshot .screen-radio{z-index:2}

.screenshot .kind-selection{padding:0;background:transparent}
.screen-selection{display:block;width:100%;height:100%;min-width:0;min-height:0;margin:0;border:1px solid transparent;border-radius:3px;padding:0;background:transparent;color:inherit;cursor:pointer}
.screen-selection:hover{background:rgba(0,92,169,.08);filter:none}
.screen-selection[data-selected=true]{background:rgba(43,155,87,.2);border:1px solid #2b9b57}
.screenshot .kind-selection:has(.screen-selection[data-selected=true]){border-color:#2b9b57;animation:none;box-shadow:0 0 0 1px rgba(43,155,87,.2)}
.screen-selection[data-selected=true]:hover{background:rgba(43,155,87,.25)}
.screen-selection:focus-visible{outline:2px solid #2b9b57;outline-offset:2px}
.screenshot{--area-focus:#538fca}
html[data-course-mode=learn] .screenshot .field-label:not(.kind-selection,:has([aria-invalid=true])):focus-within{border-color:var(--area-focus)}
html[data-course-mode=learn] .screenshot .screen-radio:focus-within{outline:1px solid var(--area-focus);outline-offset:-1px}
html[data-course-mode=learn] .screenshot :is(.field-label,.screen-radio) :is(input,select):focus{outline:none}
html[data-course-mode=learn] .screenshot .field-label :is(input:not([type=checkbox],[type=radio]),select):focus{border-color:transparent}
html[data-course-mode=learn] .screenshot .field-label:has([aria-invalid=true]){animation:none;border-color:#bc4431}
html[data-course-mode=learn] .screenshot .field-label [aria-invalid=true]{outline:none}
html[data-course-mode=learn] .screenshot .screen-selection:focus-visible:not([aria-invalid=true]){outline:1px solid #2b9b57;outline-offset:-1px}
html[data-course-mode=learn] .screenshot .hotspot:focus-visible{outline:none;border-color:var(--area-focus)}
/* Mode is applied once to the whole player, including old projects and SCORM. */
html[data-course-mode=test] .hotspot,
html[data-course-mode=test] .hotspot:hover{opacity:0;animation:none;box-shadow:none;background:transparent;border-color:transparent;filter:none}
html[data-course-mode=test] .screenshot .field-label,
html[data-course-mode=test] .screenshot .field-label:focus-within{animation:none;box-shadow:none;border-color:transparent}
html[data-course-mode=test] .screenshot .screen-selection{border-color:transparent;box-shadow:none}
html[data-course-mode=test] .screenshot .screen-selection:not([data-selected=true]):hover{background:transparent}
html[data-course-mode=test] .screenshot .screen-selection[data-selected=true]{border-color:#2b9b57;background:rgba(43,155,87,.2)}
/* Keyboard focus remains visible for accessibility; it is not an answer hint. */
html[data-course-mode=test] .hotspot:focus-visible{opacity:1;background:transparent;border:0;outline:2px solid #647b91;outline-offset:-2px}
button[aria-invalid=true]{outline:2px solid #bc4431}



/* Completion choices share one row: repeat on the left, finish on the right. */
.section-completion .section-completion-title{margin:8px 0 0;font-size:clamp(18px,2.5vw,26px);color:var(--heading-color);font-weight:600}
.section-completion .finish-button{min-height:44px;padding-inline:22px;font-weight:600}
.section-completion-note{margin:14px 0 22px;color:#516478;white-space:pre-wrap;overflow-wrap:anywhere}
.completion-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;gap:20px;width:100%;max-width:460px;margin:24px auto 0}
.completion-actions>button{position:static;display:flex;align-items:center;justify-content:center;min-width:0;width:100%;min-height:46px;margin:0;padding:11px 16px;font-size:14px;font-weight:600;line-height:1.35;border-radius:6px;white-space:normal;overflow-wrap:anywhere}
.completion-actions>.restart-button{background:white;color:var(--accent);border:1px solid var(--accent)}
.completion-actions>.restart-button:hover{background:#f0f6fc;filter:none}
.completion-actions>.finish-button{background:var(--accent);color:white;border:1px solid var(--accent)}
.completion-actions>button:only-child{grid-column:1/-1;justify-self:center;max-width:220px}
@media(max-width:420px){.completion-actions{gap:12px;margin-top:20px}.completion-actions>button{padding:10px 8px;font-size:12px;min-height:44px}}

#course-workspace{display:flex;flex:1;min-height:0;gap:12px}
#course-main{min-width:0}
#crm-navigation{flex:0 0 var(--crm-navigation-width,300px);min-height:0;display:flex;flex-direction:column;border:1px solid #d1dce7;border-radius:6px;background:white;overflow:hidden}
#crm-navigation[hidden]{display:none}
#crm-navigation-head{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:10px 12px;border-bottom:1px solid #dce5f0}
#crm-navigation-head .segmented-progress{grid-column:1/-1;margin:0;width:100%}
#crm-navigation-count{font-size:12px;color:#4b617a}
#crm-navigation-list{display:flex;flex-direction:column;gap:7px;overflow:auto;padding:8px;scrollbar-gutter:stable}
#crm-navigation .crm-nav-step{display:block;flex:none;width:100%;text-align:left;white-space:normal;border:1px solid #dce5f0;border-radius:6px;background:#fff;color:#19304b;padding:0;overflow:hidden;font-size:13px;line-height:1.4}
#crm-navigation .crm-nav-step:hover{border-color:#86ace3}
#crm-navigation .crm-nav-step:focus-visible{outline:2px solid #12447d;outline-offset:1px}
#crm-navigation .crm-nav-step[aria-current]{background:#edf5ff;border-color:#8db5eb}
.crm-nav-title{display:block;padding:6px 10px;background:#215b99;color:#fff}
.crm-nav-step[aria-current] .crm-nav-title{background:#12447d}
.crm-nav-task{display:grid;gap:3px;padding:7px 10px 8px;color:#3e5773;font-weight:normal;overflow-wrap:anywhere}
.crm-review-note{color:#4b617a;font-size:12px}
.has-crm-navigation #task-banner{display:none}
.crm-step-error{flex:none;border-radius:6px;padding:8px 10px;background:#a12b24;color:#fff;font-size:13px;line-height:1.4;overflow-wrap:anywhere}
.crm-step-error p{margin:3px 0 0}
#crm-navigation-list .crm-step-error{animation:crm-error-appear .18s ease-out}
@keyframes crm-error-appear{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){#crm-navigation-list .crm-step-error{animation:none}}
.crm-guide-card{border:1px solid #d1dce7;border-radius:6px;overflow:hidden}
@media(max-width:760px){
 #course-workspace.has-crm-navigation{flex-direction:column;flex:none}
 .has-crm-navigation #course-main{min-height:calc(100dvh - 55px);flex:none}
 #crm-navigation{flex:auto;max-height:440px}
}

`;
const markup='<header class="course-header"><img id="course-logo" hidden alt="Логотип"><h1 id="title"></h1><span id="preview-note" class="preview-note" hidden></span><button type="button" id="course-section-return" class="course-section-return" hidden>Перейти к выбору разделов</button><div class="course-status"><span id="errors" class="error-counter" role="status"></span><button type="button" id="close-preview" class="preview-close" hidden>Закрыть</button></div></header><div id="course-workspace"><main id="course-main"><div id="course-progress" class="segmented-progress" role="group"></div><section id="task-banner" class="task-banner" aria-label="Задание"><strong class="task-label">Задание</strong><h2 id="task-title" hidden></h2><p id="task"></p><button id="more-task" hidden type="button" aria-expanded="false">Полностью</button><div id="task-error" class="task-error" role="alert" hidden><strong class="task-label">Ошибка</strong><p id="task-error-message"></p></div></section><div id="work-bar" hidden><span id="step"></span></div><div id="feedback" role="status" aria-live="polite"></div><section id="screen"></section><div id="session-warning" role="status" hidden></div></main><aside id="crm-navigation" aria-label="Шаги раздела" hidden><div id="crm-navigation-head"><strong>Шаги раздела</strong><span id="crm-navigation-count"></span></div><nav id="crm-navigation-list" aria-label="Открытые шаги"></nav></aside></div>';

root.ScenaPlayer={run,css,markup,sectionIcons};
})(typeof window!=='undefined'?window:globalThis);
