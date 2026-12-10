const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
require('../assets/js/author/model.js');
require('../assets/js/author/crm-sample.js');
require('../modules/scorm/player.js');
require('../modules/scorm/scorm.js');

function verifyDialogBounds(){
 let bannerBottom=104;
 let frame={top:112,bottom:670};
 let resized;
 const values={};
 const backdrop={textContent:''};
 const offerContent={style:{},scrollHeight:560};
 const dialog={open:false,showModal(){this.open=true;},querySelector:()=>offerContent};
 const addressContent={style:{},scrollHeight:420};
 const addressDialog={open:false,querySelector:()=>addressContent};

 const task={hidden:false,getBoundingClientRect:()=>({bottom:bannerBottom})};
 const panel={
  append(){},addEventListener(){},isConnected:true,
  getBoundingClientRect:()=>frame,
  style:{setProperty:(name,value)=>{values[name]=value;}},
  querySelector:selector=>selector==='[data-dialog="offer"]'?dialog:selector==='[data-dialog="address"]'?addressDialog:null
 };
 class ResizeObserver{
  constructor(callback){resized=callback;}
  observe(){}
  disconnect(){}
 }
 const window={innerHeight:720};
 const document={createElement:tag=>tag==='section'?panel:backdrop,getElementById:id=>id==='task-banner'?task:null};
 vm.runInNewContext(fs.readFileSync(require.resolve('../modules/scorm/crm.js'),'utf8'),{window,document,ResizeObserver});
 assert.ok(window.ScenaCRM.mountCRM({append(){},closest:()=>null},'offer'));
 assert.equal(dialog.open,true);
 assert.equal(offerContent.style.zoom,'0.875');
 const streetSelect=panel.innerHTML.match(/<select name="street"[^>]*>[\s\S]*?<\/select>/)[0];
 assert.equal((streetSelect.match(/<option/g)||[]).length,787);
 assert.match(streetSelect,/ТУРЛЫХАНОВА/);
 assert.equal(values['--crm-dialog-top'],'122px');
 assert.equal(values['--crm-dialog-bottom'],'60px');
 assert.equal(values['--crm-dialog-space'],'538px');
 assert.match(backdrop.textContent,/inset\(112px 0 50px\)/);

 addressDialog.open=true;
 resized();
 assert.equal(addressContent.style.zoom,'0.9');

 bannerBottom=168;
 frame={top:170,bottom:560};
 window.innerHeight=600;
 resized();
 assert.equal(values['--crm-dialog-top'],'180px');
 assert.equal(values['--crm-dialog-space'],'370px');
 assert.match(backdrop.textContent,/inset\(170px 0 40px\)/);
 assert.equal(Number(addressContent.style.zoom),368/420);
 assert.equal(Number(offerContent.style.zoom),368/560);
 assert.match(panel.innerHTML,/<div data-offer-content>[\s\S]*?data-proposal[\s\S]*?<\/div><\/div><\/div><\/div><\/dialog>/);
 assert.match(panel.innerHTML,/<div data-address-content>[\s\S]*?<div class="crm-dialog-body">[\s\S]*?data-address-confirm[\s\S]*?<\/div><\/div><\/div><\/dialog>/);
 assert.doesNotMatch(panel.innerHTML,/class="crm-address-footer"/);
 let guideAddress;
 assert.ok(window.ScenaCRM.mountCRM({append:element=>{guideAddress=element;}},'guide-address'));
 assert.equal(guideAddress.className,'crm-work crm-guide-address');
 assert.match(guideAddress.innerHTML,/<dialog open [^>]*aria-label="Новый адрес">/);
 assert.match(guideAddress.innerHTML,/name="street"[\s\S]*?name="house"[\s\S]*?data-address-confirm/);
 assert.ok(window.ScenaCRM.mountCRM({append(){},closest:()=>null},'account'));
 const accounts=panel.innerHTML.match(/<table class="crm-account-table"[\s\S]*?<\/table>/)[0];
 assert.equal([...accounts.matchAll(/<th>/g)].length,11);
 assert.equal([...accounts.matchAll(/<tbody[^>]*>[\s\S]*?<\/tbody>/g)][0][0].match(/<tr /g).length,5);
 assert.match(panel.innerHTML,/1 – 5 из 15/);

}

function verifyAddressRules(){
 const fields=Object.fromEntries(Object.entries({
  branch:'г.Семей',district:'Область Абай - г.Семей',townType:'Город',town:'г.Семей',
  streetType:'Улица',street:'Кабанбай батыра',house:'12',flat:'5',connection:''
 }).map(([name,value])=>['[name="'+name+'"]',{value}]));
 const dialog={open:true,querySelector:()=>({}),close(){this.open=false;}};
 const button={dataset:{addressConfirm:''},closest:()=>dialog,getAttribute:()=>null};
 const handlers={};
 const panel={
  contains:()=>true,querySelector:selector=>fields[selector]||(selector==='[data-dialog="offer"]'?dialog:null),
  addEventListener:(name,fn)=>{handlers[name]=fn;}
 };
 const window={};
 const document={createElement:()=>panel};
 vm.runInNewContext(fs.readFileSync(require.resolve('../modules/scorm/crm.js'),'utf8'),{window,document});
 const parent={append(){},closest:()=>null};
 let error;
 const submit=rules=>{
  dialog.open=true;
  error='';
  window.ScenaCRM.mountCRM(parent,'offer',{rules,wrong:message=>{error=message;}});
  handlers.click({target:{closest:selector=>selector==='button'?button:null}});
 };
 submit({});
 assert.equal(dialog.open,false);
 assert.match(fields['[name="connection"]'].value,/Кабанбай батыра дом 12/);
 submit({street:'АБАЯ',house:'1'});
 assert.equal(dialog.open,true);
 assert.match(error,/улицу, номер дома и номер квартиры/);
 fields['[name="street"]'].value='АБАЯ';
 fields['[name="house"]'].value='';
 submit({});
 assert.equal(dialog.open,true);
 assert.match(error,/номер дома/);
 fields['[name="house"]'].value='1';
 fields['[name="flat"]'].value='';
 submit({});
 assert.equal(dialog.open,true);
 assert.match(error,/номер квартиры/);
 fields['[name="flat"]'].value='5';
 submit({street:'АБАЯ',house:'1',flat:'12'});
 assert.equal(dialog.open,true);
 fields['[name="flat"]'].value='12';
 submit({street:'АБАЯ',house:'1',flat:'12'});
 assert.equal(dialog.open,false);
 assert.match(fields['[name="connection"]'].value,/кв\. 12/);
}

function verifyOrderRules(){
 let contactId='director-1';
 const values={date:{value:'11.12.26'},time:{value:'До обеда'},visit:{value:'Требуется'},reason:{value:'Клиентский заказ'},dealer:{value:'Учебный Первый'},contact:{},orderAddress:{},newAddress:{},productNumber:{value:''},productNumberOption:{value:'000002'}};
 const dialog={querySelector:()=>({}),close(){}};
 const handlers={};
 const panel={
  contains:()=>true,addEventListener:(name,fn)=>{handlers[name]=fn;},
  querySelector:selector=>{
   if(selector==='[name="contactOption"]:checked')return {value:contactId};
   return values[/^\[name="([^"]+)"\]$/.exec(selector)?.[1]]||null;
  }
 };
 const window={};
 vm.runInNewContext(fs.readFileSync(require.resolve('../modules/scorm/crm.js'),'utf8'),{window,document:{createElement:()=>panel}});
 let error='',done=false;
 window.ScenaCRM.mountCRM({append(){},closest:()=>null},'details',{
  rules:{date:'10.12.2026',contactId:'director-1'},wrong:message=>{error=message;},next:()=>{done=true;}
 });
 const act=dataset=>{
  const control={dataset,getAttribute:()=>null,closest:()=>dialog};
  handlers.click({target:{closest:selector=>selector==='button'?control:selector==='.crm-calendar-anchor'?true:null}});
 };
 act({choose:'contact'});
 act({process:''});
 assert.match(error,/дату/);
 values.date.value='10.12.26';
 contactId='director-2';
 act({choose:'contact'});
 act({process:''});
 assert.match(error,/ФИО/);
 assert.equal(done,false);
 contactId='director-1';
 act({choose:'contact'});
 act({process:''});
 assert.match(error,/сохраните/);
 assert.equal(done,false);
 act({installSave:''});
 values.date.value='11.12.26';
 act({process:''});
 assert.match(error,/дату/);
 assert.equal(done,false);
 values.date.value='10.12.26';
 act({installSave:''});
 act({process:''});
 assert.equal(done,true);
}
function verifyTimedErrors(){
 const parts={};
 const element=()=>({
  children:[],style:{},classList:{add(){},toggle(){}},hidden:false,
  append(...children){this.children.push(...children);},
  replaceChildren(...children){this.children=children;},
  setAttribute(){},addEventListener(){}
 });
 for(const id of ['title','step','task','task-banner','task-error','task-error-message','screen','feedback','errors']){
  parts[id]=element();
 }
 const document={getElementById:id=>parts[id],createElement:element,addEventListener(){}};
 const window={addEventListener(){}};
 const timers=new Map();
 let timeouts=0;
 const setTimeout=(fn,delay)=>{
  assert.equal(delay,5000);
  timers.set(++timeouts,fn);
  return timeouts;
 };
 const clearTimeout=id=>timers.delete(id);
 vm.runInNewContext(fs.readFileSync(require.resolve('../modules/scorm/player.js'),'utf8'),{window,document,setTimeout,clearTimeout});
 let actions;
 const course={id:'crm-check',title:'CRM',mode:'learn',preview:true,start:'address',steps:[
  {id:'address',type:'message',template:'crm',crmScreen:'offer',instruction:'Заполните адрес.',examInstruction:'Укажите дом 1.',crmRules:{street:''},examCrmRules:{house:'1'},next:'finish'},
  {id:'finish',type:'message',body:'Готово'}
 ]};
 window.ScenaPlayer.run(course,null,undefined,undefined,(area,screen,controls)=>{actions=controls;return true;});
 actions.wrong('Укажите район.');
 assert.equal(parts['task-error'].hidden,false);
 assert.equal(parts['task-error-message'].textContent,'Укажите район.');
 assert.equal(parts.task.textContent,'Заполните адрес.');
 assert.equal(parts.feedback.textContent,'');
 actions.wrong('Укажите улицу.');
 assert.equal(timers.size,1);
 assert.equal(parts['task-error-message'].textContent,'Укажите улицу.');
 timers.get(timeouts)();
 assert.equal(parts['task-error'].hidden,true);
 assert.equal(parts.task.textContent,'Заполните адрес.');
 actions.wrong('Укажите дом.');
 actions.next();
 assert.equal(parts['task-error'].hidden,true);
 assert.equal(timers.size,0);
 window.ScenaPlayer.run({...course,mode:'test'},null,undefined,undefined,(area,screen,controls)=>{actions=controls;return true;});
 assert.equal(parts.task.textContent,'Укажите дом 1.');
 assert.equal(actions.rules.house,'1');
 assert.equal(actions.rules.street,'');
 assert.equal(actions.learn,false);
 actions.wrong('Не подсказывать правильный ответ.');
 assert.equal(parts['task-error-message'].textContent,'Неверное действие. Попробуйте ещё раз.');

}

function verifyAmendment(course){
 const services=course.steps.find(step=>step.crmScreen==='amend-services').examCrmRules;
 const once=course.steps.find(step=>step.crmScreen==='amend-once').examCrmRules;
 const catalog=ScenaCRM.amendmentCatalog;
 assert.equal(catalog.services.length,60);
 assert.equal(catalog.once.length,22);
 assert.equal(catalog.oncePrices[catalog.once.indexOf(once.once1)],'63680.4');
 const servicePair=[services.services1,services.services2].map(name=>catalog.services.indexOf(name));
 const oncePair=[once.once1,once.once2].map(name=>catalog.once.indexOf(name));
 assert.ok([...servicePair,...oncePair].every(i=>i>=0));
 function mount(screen,rules,amendment){
  let checks={};
  const replacementContent={style:{},scrollHeight:580};
  const errors=[],next=[],actions=[],changeHandlers=[],handlers={},dialog={
   open:false,showModal(){this.open=true;},close(){this.open=false;},
   querySelector:selector=>selector==='[data-replacement-content]'?replacementContent:selector==='[data-feedback]'?{textContent:''}:null,
   querySelectorAll:()=>[]
  };
  const elements=new Map();
  const panel={
   classList:{add(){}},style:{setProperty(){}},contains:()=>true,append(){},
   getBoundingClientRect:()=>({top:100,bottom:600}),
   addEventListener:(name,handler)=>{
    if(name==='click')handlers.click=handler;
    if(name==='change')changeHandlers.push(handler);
   },
   querySelectorAll(selector){
    const key=/amend-(services|once)/.exec(selector)?.[1];
    return (checks[key]||[]).map(i=>({value:String(i),checked:true}));
   },
   querySelector(selector){
    if(/^\[data-dialog=/.test(selector))return dialog;
    if(!elements.has(selector))elements.set(selector,{setAttribute(){},removeAttribute(){},classList:{add(){},remove(){}},querySelector(){return null;},insertAdjacentHTML(_where,html){this.inserted=html;}});
    return elements.get(selector);
   }
  };
  const document={createElement:tag=>tag==='section'?panel:{},getElementById:()=>null};
  const window={innerHeight:720};
  const pending=[];
  vm.runInNewContext(fs.readFileSync(require.resolve('../modules/scorm/crm.js'),'utf8'),{window,document,setTimeout:fn=>pending.push(fn)});
  assert.ok(window.ScenaCRM.mountCRM({append(){},closest:()=>null},screen,{rules,amendment,advance:action=>actions.push(action),wrong:message=>errors.push(message),next:(address,state)=>next.push(JSON.stringify(state))}));
  return {panel,errors,next,actions,elements,dialog,pending,field:(name,suffix='')=>panel.querySelector('[name="'+name+'"]'+suffix),choose:(key,indices)=>{
   checks[key]=indices;
   for(const change of changeHandlers)change({target:{name:'amend-'+key,closest:()=>null}});
  },click(data){
   const control={dataset:data,classList:{add(){}},closest:selector=>selector==='dialog'?dialog:null,getAttribute:()=>null};
   handlers.click({target:{closest:selector=>selector==='button'?control:null}});
  }};
 }
 const assertButton=(html,attributes,cssClass)=>{
  const match=[...html.matchAll(/<button ([^>]+)>/g)].find(([,attrs])=>attributes.test(attrs));
  assert.ok(match,'Кнопка отсутствует: '+attributes);
  assert.equal(match[1].match(/class="([^"]*)"/)[1],cssClass);
 };
 for(const screen of ['details','amend-submit','trunk-submit','change-submit','replace-submit','remove-submit']){
  const {panel}=mount(screen);
  assertButton(panel.innerHTML,/data-(?:amend-)?process aria-label="Передать в обработку"/,'crm-primary');
  assertButton(panel.innerHTML,/aria-label="Отменить"/,'crm-red');
 }
 for(const followStatus of ['На уточнении OSM','Уточнение от ТУ']){
  const {panel}=mount('follow-send',{followStatus});
  assertButton(panel.innerHTML,/disabled aria-label="Передать в обработку"/,'crm-primary');
  assertButton(panel.innerHTML,/data-follow-send/,'crm-primary');
  assertButton(panel.innerHTML,/data-follow-cancel/,'crm-red');
  assertButton(panel.innerHTML,/data-follow-read/,'');
 }
 assertButton(mount('replace-offer').panel.innerHTML,/data-replace-proceed/,'');
 assertButton(mount('replace-review').panel.innerHTML,/data-replace-confirm/,'');
 const account=mount('account-amend');
 assert.match(account.panel.innerHTML,/Продуктовые предложения/);
 assert.match(account.panel.innerHTML,/Телефон ЮЛ/);
 assert.equal((account.panel.innerHTML.match(/data-amend-edit/g)||[]).length,1);
 const firstPhone=account.panel.innerHTML.match(/<tr><td>▸<\/td><td>700104<\/td><td>Телефон ЮЛ<\/td>[\s\S]*?<\/tr>/)[0];
 assert.deepEqual(Array.from(firstPhone.matchAll(/aria-label="([^"]+)"/g),entry=>entry[1]),[
  'Перенести на другой адрес','Изменить','Добавить абон. плату (сервис)','Рабочая заявка','Заменить','Удалить','Действия'
 ]);
 assert.match(firstPhone,/disabled aria-label="Добавить абон. плату \(сервис\)"/);
 assert.match(firstPhone,/class="crm-offer-edit crm-primary"/);
 assert.match(firstPhone,/class="crm-offer-replace crm-blue"/);
 assert.match(firstPhone,/class="crm-offer-trash crm-red"/);

 account.click({accountProducts:''});
 account.click({amendEdit:''});
 assert.deepEqual(account.next,['{}']);

 const training=mount('amend-services');
 training.click({amendTab:'services'});
 training.click({amendProcess:''});
 assert.equal(training.next.length,0);
 training.choose('services',[0]);
 assert.deepEqual(training.actions,['services-tab']);
 training.choose('services',[0,1]);
 training.click({amendTab:'main'});
 assert.deepEqual(training.actions,['services-tab','services-selected','back-to-order']);
 training.click({amendSave:''});
 assert.deepEqual(training.next,['{"services":[0,1]}']);

 const exam=mount('amend-services',services);
 exam.choose('services',[0,1]);
 assert.deepEqual(exam.actions,[]);
 exam.click({amendSave:''});
 assert.equal(exam.next.length,0);
 exam.choose('services',servicePair.slice().reverse());
 exam.click({amendSave:''});
 assert.deepEqual(exam.next,[JSON.stringify({services:servicePair.slice().reverse()})]);

 const oneTime=mount('amend-once',once,{services:servicePair});
 oneTime.click({amendAdd:''});
 assert.ok(oneTime.dialog.open);
 oneTime.choose('once',[oncePair[0]+1,oncePair[1]]);
 oneTime.click({amendConfirm:''});
 assert.ok(oneTime.dialog.open);
 oneTime.click({amendSave:''});
 assert.equal(oneTime.next.length,0);
 oneTime.choose('once',oncePair);
 oneTime.click({amendConfirm:''});
 assert.equal(oneTime.dialog.open,false);
 const items=oneTime.elements.get('[data-amend-items]').innerHTML;
 assert.match(items,/ТП1/);
 assert.match(items,/Подключение к телефонной сети/);
 oneTime.click({amendSave:''});
 assert.deepEqual(oneTime.next,[JSON.stringify({services:servicePair,once:oncePair})]);
 const oneTimeTraining=mount('amend-once',{}, {services:[0,1]});
 oneTimeTraining.choose('once',[3,4]);
 oneTimeTraining.click({amendConfirm:''});
 oneTimeTraining.click({amendSave:''});
 assert.deepEqual(oneTimeTraining.next,['{"services":[0,1],"once":[3,4]}']);

 const submit=mount('amend-submit',{}, {services:servicePair,once:oncePair});
 assert.match(submit.panel.innerHTML,/Тип заказа:<br>Изменение/);
 submit.click({amendProcess:''});
 assert.deepEqual(submit.next,['{}']);

 const setup=mount('account-trunk');
 const trunkRow=setup.panel.innerHTML.match(/<tr><td>▸<\/td><td>700102<\/td><td>Trunk<\/td>[\s\S]*?<\/tr>/)[0];
 assert.match(trunkRow,/data-amend-edit aria-label="Добавить"/);
 assert.deepEqual(Array.from(trunkRow.matchAll(/aria-label="([^"]+)"/g),entry=>entry[1]),[
  'Перенести на другой адрес','Добавить','Заменить','Удалить','Действия'
 ]);
 assert.match(trunkRow,/class="crm-offer-add crm-primary"[^>]*><svg/);
 assert.match(setup.panel.innerHTML,/aria-label="Динамика\/Статика"/);
 setup.click({accountProducts:''});
 setup.click({amendEdit:''});
 assert.deepEqual(setup.next,['{}']);

 const client=mount('trunk-client');
 assert.match(client.panel.innerHTML,/Нет данных для отображения/);
 client.click({open:'trunk-position'});
 assert.equal(client.dialog.open,false);
 assert.match(client.errors.at(-1),/контактный телефон/);
 client.field('contactOption',':checked').value='director-1';
 client.click({choose:'contact'});
 client.field('visit').value='Не требуется';
 client.field('reason').value='Клиентский заказ';
 client.click({open:'trunk-position'});
 assert.equal(client.dialog.open,false);
 assert.match(client.errors.at(-1),/03.12.2026/);
 client.field('date').value='03.12.26';
 client.click({open:'trunk-position'});
 assert.ok(client.dialog.open);
 const getOptions=(html,name)=>[...html.match(new RegExp('<select name="'+name+'"[^>]*>(.*?)</select>'))[1].matchAll(/<option[^>]*>(.*?)<\/option>/g)].map(match=>match[1]);
 assert.match(client.panel.innerHTML,/Новая позиция заказа/);
 assert.deepEqual(getOptions(client.panel.innerHTML,'trunkPosition'),['Номер Business Trunk']);
 assert.deepEqual(getOptions(client.panel.innerHTML,'trunkPositionOffer'),['ТЕСТ Номер Trunk для миграции','Номер Business Trunk']);
 assert.equal(client.field('trunkPositionOffer').value,'ТЕСТ Номер Trunk для миграции');
 assert.equal(client.field('trunkCount').value,'1');
 assert.match(client.panel.innerHTML,/name="trunkRange" type="number" disabled/);
 client.click({trunkDelta:'1'});
 client.click({trunkAddPosition:''});
 assert.equal(client.next.length,0);
 client.click({trunkDelta:'-1'});
 client.click({trunkAddPosition:''});
 assert.equal(client.dialog.open,false);
 const trunkCustomer=JSON.parse(client.next[0]).trunk;
 assert.equal(trunkCustomer.contactId,'director-1');

 const trunkRules=course.steps.find(step=>step.crmScreen==='trunk-number').examCrmRules;
 const trunkExam=mount('trunk-number',trunkRules,{trunk:trunkCustomer});
 assert.deepEqual(getOptions(trunkExam.panel.innerHTML,'trunkModification'),['Выберите продуктовое предложение','ТЕСТ Номер Trunk для миграции','Номер Trunk']);
 const trunkActions=trunkExam.panel.innerHTML.match(/<div class="crm-position-menu">([\s\S]*?)<\/div>/)[1];
 assert.deepEqual([...trunkActions.matchAll(/disabled aria-label="([^"]+)"/g)].map(match=>match[1]),[
  'Автоматическое получение номера','Выбор номера','Выбор номера','Статус активации IP TV'
 ]);
 assert.match(trunkExam.panel.innerHTML,/name="productNumber" aria-label="Номер продукта" disabled/);
 assert.equal(trunkExam.field('trunkModification').value,'ТЕСТ Номер Trunk для миграции');
 trunkExam.click({amendSave:''});
 assert.match(trunkExam.errors.at(-1),/модификацию/);
 trunkExam.field('trunkModification').value='Номер Trunk';
 trunkExam.click({amendSave:''});
 const savedTrunk=JSON.parse(trunkExam.next[0]).trunk;
 assert.equal(savedTrunk.modification,'Номер Trunk');
 assert.equal(savedTrunk.number,undefined);

 for(const modification of catalog.trunk){
  const trunkTraining=mount('trunk-number',{}, {trunk:trunkCustomer});
  trunkTraining.field('trunkModification').value=modification;
  trunkTraining.click({amendSave:''});
  assert.equal(JSON.parse(trunkTraining.next[0]).trunk.modification,modification);
 }

 const trunkSubmit=mount('trunk-submit',{}, {trunk:savedTrunk});
 assert.equal(trunkSubmit.field('trunkModification').value,'Номер Trunk');
 trunkSubmit.click({amendProcess:''});
 assert.deepEqual(trunkSubmit.next,['{}']);

 const change=course.steps.find(step=>step.crmScreen==='change-order');
 for(const rules of [change.crmRules,{...change.crmRules,...change.examCrmRules}]){
  const order=mount('change-order',rules);
  assert.match(order.panel.innerHTML,/Изменить плательщика/);
  order.click({changePositionUnavailable:''});
  assert.match(order.errors.at(-1),/Нет ПП для добавления/);
  order.click({amendProcess:''});
  order.click({amendSave:''});
  assert.equal(order.next.length,0);
  order.field('payerOption',':checked').value='Учебный Плательщик В';
  order.click({choose:'payer'});
  assert.equal(order.field('payer').value,'90000001');
  order.field('payerOption',':checked').value=rules.payer;
  order.click({choose:'payer'});
  order.field('contactOption',':checked').value=rules.contactId;
  order.click({choose:'contact'});
  order.field('visit').value=rules.visit;
  order.field('date').value='10.12.2026';
  order.click({amendSave:''});
  assert.equal(order.next.length,0);
  order.field('date').value=rules.date;
  order.click({amendSave:''});
  assert.equal(order.next.length,1);
  const saved=JSON.parse(order.next[0]);
  assert.deepEqual(saved.offerChange,{payer:rules.payer,contactId:rules.contactId,date:rules.date,visit:rules.visit});
  const submit=mount('change-submit',{},saved);
  assert.equal(submit.field('payer').value,rules.payer);
  assert.match(submit.panel.innerHTML,/Сохранён/);
  submit.click({amendProcess:''});
  assert.equal(submit.next.length,1);
 }
 const replacementAccount=mount('account-replace');
 assert.match(replacementAccount.panel.innerHTML,/B2B Wi-Fi SOHO[\s\S]*class="crm-offer-replace crm-blue"[^>]+data-offer-replace/);
 assert.equal((replacementAccount.panel.innerHTML.match(/data-offer-replace/g)||[]).length,1);
 replacementAccount.click({offerReplace:''});
 assert.deepEqual(replacementAccount.next,['{}']);
 const replaceOffer=mount('replace-offer');
 assert.match(replaceOffer.panel.innerHTML,/Пакетные предложения[\s\S]*Простые предложения/);
 assert.match(replaceOffer.panel.innerHTML,/aria-selected="true" data-replace-tab="package"/);
 assert.match(replaceOffer.panel.innerHTML,/data-replace-panel="package" role="tabpanel" aria-label="Пакетные предложения">/);
 assert.equal(catalog.replacementPackages.length,117);
 const defaultPackage=mount('replace-offer');
 assert.equal(Number(defaultPackage.dialog.querySelector('[data-replacement-content]').style.zoom),478/580);
 defaultPackage.field('replacementOffer',':checked').value='package-1';
 defaultPackage.click({replaceProceed:''});
 assert.equal(defaultPackage.next.length,1);
 replaceOffer.click({replaceTab:'simple'});
 replaceOffer.field('replacementOffer',':checked').value='simple-0';
 replaceOffer.click({replaceProceed:''});
 assert.equal(replaceOffer.next.length,0);
 replaceOffer.click({replaceTab:'package'});
 replaceOffer.field('replacementOffer',':checked').value='package-0';
 replaceOffer.click({replaceProceed:''});
 assert.equal(replaceOffer.next.length,0);
 replaceOffer.click({packagePage:'1'});
 assert.equal(replaceOffer.elements.get('[data-package-range]').textContent,'11 – 20 из 117');
 assert.match(replaceOffer.elements.get('[data-package-rows]').innerHTML,/2025 SERIKTES Bailanysta 100 УН/);
 replaceOffer.field('packageSearch').value='Kazakhtelecom LTE SOHO Light';
 replaceOffer.click({packageSearch:''});
 assert.match(replaceOffer.elements.get('[data-package-rows]').innerHTML,/value="package-1"/);
 replaceOffer.field('replacementOffer',':checked').value='package-1';
 replaceOffer.click({replaceProceed:''});
 assert.equal(replaceOffer.next.length,1);
 const review=mount('replace-review');
 assert.match(review.panel.innerHTML,/B2B Wi-Fi SOHO[\s\S]*Kazakhtelecom LTE SOHO Light/);
 assert.equal((review.panel.innerHTML.match(/<tr class="crm-replacement-remove">/g)||[]).length,4);
 assert.equal((review.panel.innerHTML.match(/<tr class="crm-replacement-install">/g)||[]).length,2);
 assert.match(review.panel.innerHTML,/\*10.23 iD Net Business 1[\s\S]*Телефон для бизнеса[\s\S]*4G Интернет для бизнеса/);
 review.click({replaceConfirm:''});
 assert.equal(review.next.length,1);
 const examRules=course.steps.find(step=>step.crmScreen==='replace-order').examCrmRules;
 for(const rules of [{},examRules]){
  const order=mount('replace-order',rules);
  assert.match(order.panel.innerHTML,/Старый продукт[\s\S]*Новый продукт[\s\S]*Резервировать/);
  order.click({amendProcess:''});
  order.click({amendSave:''});
  assert.equal(order.next.length,0);
  if(rules.productNumber){
   order.field('productNumberOption').value='000001';
   order.click({choose:'number'});
   assert.equal(order.field('productNumber').value,'');
   order.field('contactOption',':checked').value='director-1';
   order.click({choose:'contact'});
   assert.equal(order.field('contact').value,undefined);
  }
  const number=rules.productNumber||'000003',contactId=rules.contactId||'director-2';
  order.field('productNumberOption').value=number;
  order.click({choose:'number'});
  order.field('contactOption',':checked').value=contactId;
  order.click({choose:'contact'});
  order.click({amendSave:''});
  const saved=JSON.parse(order.next[0]);
  assert.deepEqual(saved.replacement,{number,contactId});
  const submit=mount('replace-submit',{},saved);
  assert.equal(submit.field('productNumber').value,number);
  assert.match(submit.panel.innerHTML,/Зарезервирован/);
  submit.click({amendProcess:''});
  assert.equal(submit.next.length,1);
 }
 const removeAccount=mount('account-remove');
 assert.equal((removeAccount.panel.innerHTML.match(/data-offer-remove/g)||[]).length,1);
 assert.match(removeAccount.panel.innerHTML,/Телефон ЮЛ[\s\S]*class="crm-offer-trash crm-red"[^>]+data-offer-remove aria-label="Удалить"/);
 removeAccount.click({offerRemove:''});
 assert.deepEqual(removeAccount.next,['{}']);
 const removeOrder=course.steps.find(step=>step.crmScreen==='remove-order');
 assert.equal(catalog.removalReasons.length,22);
 assert.equal(catalog.cancellationServices.length,1744);
 assert.deepEqual(catalog.removalChannels,['ЦКП B2B','OЦП','Сайт(telecom.kz)']);
 for(const rules of [removeOrder.crmRules,{...removeOrder.crmRules,...removeOrder.examCrmRules}]){
  const order=mount('remove-order',{...rules,comment:'Устаревшее требование'});
  assert.match(order.panel.innerHTML,/<textarea id="crm-comment" name="comment" maxlength="160"><\/textarea>/);
  assert.match(order.panel.innerHTML,/Тип заказа:<br>Снятие/);
  assert.match(order.panel.innerHTML,/Плата за КИЗ маркировки &quot;Моторные масла&quot;/);
  order.click({amendProcess:''});
  assert.equal(order.next.length,0);
  order.field('contactOption',':checked').value='system';
  order.click({choose:'contact'});
  assert.match(order.errors.at(-1),/Выберите контакт/);
  order.field('contactOption',':checked').value=rules.contactId;
  order.click({choose:'contact'});
  const {contactId,...fields}=rules;
  for(const [key,value] of Object.entries(fields))order.field(key).value=value;
  for(const [key,value] of Object.entries(fields)){
   order.field(key).value='';
   order.click({amendSave:''});
   assert.equal(order.next.length,0,key);
   order.field(key).value=value;
  }
  order.field('refusal').value='Закрытие офиса/ликвидация компании';
  order.click({amendSave:''});
  assert.match(order.errors.at(-1),/причину отказа/);
  order.field('refusal').value=fields.refusal;
  const comment=contactId===removeOrder.examCrmRules.contactId?'Согласовано с клиентом.':'';
  order.field('comment').value=comment;
  order.click({amendSave:''});
  const saved=JSON.parse(order.next[0]);
  assert.deepEqual(saved.removal,{contactId,...fields,comment});
  const submit=mount('remove-submit',{},saved);
  assert.equal(submit.field('refusal').value,fields.refusal);
  assert.equal(submit.field('comment').value,comment);
  assert.equal(submit.field('cancelService').value,fields.cancelService);
  assert.match(submit.panel.innerHTML,/Сохранён/);
  submit.click({amendProcess:''});
  assert.equal(submit.next.length,1);
 }
 for(const [followStatus,id] of [['На уточнении OSM','148606'],['Уточнение от ТУ','11181614']]){
  const search=mount('follow-search',{followStatus});
  const options=name=>Array.from(search.panel.innerHTML.match(new RegExp('<select name="'+name+'"[^>]*>(.*?)</select>','s'))[1].matchAll(/<option(?: value="")?>(.*?)<\/option>/g),item=>item[1]);
  assert.deepEqual(options('followCriterion'),['Номер заказа','Статус заказа','Номер продукта','Уточнение СУИСТ']);
  assert.deepEqual(options('followStatus'),['Выберите значение','Новый','Передан в OSM','На уточнении OSM','Уточнение от ТУ','Подтвержден в OSM','Отменен','Уточнение разовых CRM','В очереди']);
  assert.deepEqual(options('followRegion'),['Филиал']);
  assert.deepEqual(options('followBranch'),['Выберите значение','Восточно-Казахстанская ОДТ','Семипалатинск']);
  assert.deepEqual(options('followSuis'),['Выберите значение','Да','Нет']);
  assert.equal((search.panel.innerHTML.match(/data-follow-open=/g)||[]).length,10);
  search.click({followSearch:''});
  assert.match(search.errors.at(-1),/Статус заказа/);
  for(const [name,value] of Object.entries({followCriterion:'Статус заказа',followStatus,followRegion:'Филиал',followBranch:'Семипалатинск'}))search.field(name).value=value;
  search.field('followAll').checked=true;
  search.click({followSearch:''});
  search.click({followOpen:id});
  assert.equal(search.next.length,0);
  search.pending.shift()();
  const output=search.elements.get('[data-follow-rows]');
  assert.equal((output.innerHTML.match(/data-follow-open=/g)||[]).length,10);
  if(followStatus==='Уточнение от ТУ'){
   search.click({followPage:'2'});
   assert.equal((output.innerHTML.match(/data-follow-open=/g)||[]).length,2);
   search.click({followPage:'1'});
  }
  search.click({followOpen:'11181619'});
  assert.equal(search.next.length,0);
  search.click({followOpen:id});
  assert.equal(search.next.length,1);
  const read=mount('follow-read',{followStatus});
  for(const label of ['Лицевой счет','Плательщик','Текущий адрес','Новый адрес','Контактный телефон','Контактный email','Условия прохождения','Дата инсталляции','Выезд инсталлятора','Инсталляция дилером','Комментарии при закрытии','Позиции заказа']){
   assert.ok(read.panel.innerHTML.includes(label),label);
  }
  const clarification=read.panel.innerHTML.match(/class="crm-follow-clarification">(<thead>.*?<\/thead>)/s)[1];
  assert.deepEqual(Array.from(clarification.matchAll(/<th>(.*?)<\/th>/g),match=>match[1]),[
   'ID','Дата создания','Статус уточнения','Описание','Автор СУИСТ','Категория процесса','Дата инсталяции','Время инсталяции','Комментарии','Дата обновления','Кем обновлено','Действие'
  ]);
  assert.ok(read.panel.innerHTML.includes('aria-label="Описание"'));
  if(followStatus==='На уточнении OSM'){
   const send=mount('follow-send',{followStatus});
   assert.match(send.panel.innerHTML,/<td>Требуется уточнение<\/td>/);
   assert.match(send.panel.innerHTML,/data-follow-cancel/);
   assert.match(send.panel.innerHTML,/data-follow-send/);
  }
  read.click({open:'follow-description'});
  read.click({followRead:''});
  assert.equal(read.next.length,1);
 }
 const followStatus='Уточнение от ТУ';
 for(const [rules,validHouse] of [[{followStatus},'15'],[{followStatus,followHouse:'24',flat:'12'},'24']]){
  const edit=mount('follow-address',rules);
  edit.click({followSave:''});
  assert.equal(edit.next.length,0);
  assert.match(edit.panel.innerHTML,/data-dialog="address" aria-label="Новый адрес"/);
  edit.click({open:'address'});
  assert.equal(edit.field('branch').value,'г.Семей');
  assert.equal(edit.field('house').value,'12');
  edit.field('house').value=rules.followHouse?'23':'12';
  edit.field('flat').value='12';
  edit.click({addressConfirm:''});
  assert.equal(edit.errors.length,2);
  edit.field('house').value=validHouse;
  edit.field('flat').value='';
  edit.click({addressConfirm:''});
  assert.match(edit.errors.at(-1),/номер квартиры/);
  if(rules.flat){
   edit.field('flat').value='5';
   edit.click({addressConfirm:''});
   assert.match(edit.errors.at(-1),/номер квартиры/);
  }
  const apartment=rules.flat||'5';
  edit.field('flat').value=apartment;
  edit.field('orderAddress').value='г. Семей, ул. Абая, дом 12';
  edit.click({addressConfirm:''});
  assert.equal(edit.field('orderAddress').value,'г. Семей, ул. Абая, дом 12');
  const newAddress='Город г.Семей Улица АБАЯ дом '+validHouse+'/ кв. '+apartment;
  assert.equal(edit.field('newAddress').value,newAddress);
  edit.click({followSave:''});
  const saved=JSON.parse(edit.next[0]);
  assert.equal(saved.followHouse,validHouse);
  assert.equal(saved.followNewAddress,newAddress);
  const send=mount('follow-send',{followStatus},saved);
  assert.ok(send.panel.innerHTML.includes('name="orderAddress" value="г. Семей, ул. Абая, дом 12"'));
  assert.ok(send.panel.innerHTML.includes('name="newAddress" value="'+newAddress+'"'));
  send.click({followCancel:''});
  assert.equal(send.next.length,0);
  send.click({followSend:''});
  assert.equal(send.next.length,1);
 }
}
async function test(){
 const project = ScenaSamples.createCRM();
 for(const originalLength of [3,4,5,6,7]){
  const legacy=structuredClone(project);
  const removed=legacy.groups.splice(originalLength);
  legacy.steps=legacy.steps.filter(step=>!removed.some(group=>group.id===step.group));
  legacy.steps.find(step=>step.template==='sections').sections.splice(originalLength);
  assert.equal(ScenaSamples.upgradeCRM(legacy),true);
  assert.equal(ScenaSamples.upgradeCRM(legacy),false);
  assert.equal(legacy.groups.length,8);
  assert.equal(ScenaModel.inspect(legacy).problems.length,0);
 }
 const savedOffer=project.steps.find(step=>step.crmScreen==='offer');
 savedOffer.examCrmRules.street='Абая Кунанбаева';
 savedOffer.examInstruction=savedOffer.examInstruction.replace('АБАЯ','Абая Кунанбаева');
 const imported = ScenaModel.cleanImport(project);
 const importedOffer=imported.steps.find(step=>step.crmScreen==='offer');
 assert.equal(importedOffer.examCrmRules.street,'АБАЯ');
 assert.match(importedOffer.examInstruction,/АБАЯ/);
 assert.equal(ScenaCRM.addressStreets.length,786);
 assert.ok(ScenaCRM.addressStreets.includes('1 АВТОДРОМНАЯ'));
 const course = ScenaModel.exportCourse(imported,'guided');
 assert.deepEqual(ScenaModel.inspect(imported),{problems:[],warnings:[]});
 assert.deepEqual(course.steps.filter(step=>step.template==='crm').map(step=>step.crmScreen),[
  'organization-home','organization-search','organization-orders','offer','review','details',
  'organization-home','organization-search','account-amend','amend-services','amend-once','amend-submit',
  'organization-home','organization-search','account-trunk','trunk-client','trunk-number','trunk-submit',
  'organization-home','organization-search','account-amend','change-order','change-submit',
  'organization-home','organization-search','account-replace','replace-offer','replace-review','replace-order','replace-submit',
  'organization-home','organization-search','account-remove','remove-order','remove-submit',
  'home','follow-search','follow-read','follow-send',
  'home','follow-search','follow-read','follow-address','follow-send'
 ]);
 const guide = course.steps.find(step=>step.template==='guide');
 assert.equal(guide.guideVariant,'crm');
 assert.equal(guide.button,'Приступить!');
 verifyDialogBounds();
 verifyAddressRules();
 verifyOrderRules();
 verifyTimedErrors();
 const menu = course.steps.find(step=>step.template==='sections');
 const details = course.steps.find(step=>step.crmScreen==='details');
 assert.equal(menu.sections.length,8);
 assert.deepEqual(menu.sections.slice(6).map(card=>card.label),['Сопровождение заказа','Сопровождение заказа — продолжение']);
 assert.equal(menu.sections[5].label,'Снятие продуктового предложения');
 assert.equal(course.steps.find(step=>step.crmScreen==='remove-submit').next,menu.sections[5].finish);
 assert.equal(menu.sections[4].label,'Замена продуктового предложения');
 assert.equal(course.steps.find(step=>step.crmScreen==='replace-submit').next,menu.sections[4].finish);
 assert.equal(menu.sections[3].label,'Изменение действующего предложения');
 assert.equal(course.steps.find(step=>step.crmScreen==='change-submit').next,menu.sections[3].finish);
 assert.equal(menu.sections[2].label,'Дополнение заказа — продолжение');
 assert.equal(course.steps.find(step=>step.crmScreen==='trunk-submit').next,menu.sections[2].finish);
 assert.equal(menu.sections[1].label,'Дополнение заказа');
 assert.equal(course.steps.find(step=>step.id===menu.sections[1].next).crmScreen,'organization-home');
 for(const step of course.steps.filter(step=>step.crmScreen==='organization-search')){
  assert.match(step.instruction,/Номер ЛС.*11176893.*Семипалатинск/);
  assert.equal(step.examInstruction,step.instruction);
 }
 const replacement=course.steps.find(step=>step.crmScreen==='replace-order');
 for(const text of [replacement.instruction,replacement.examInstruction]){
  assert.match(text,/Позиции заказа.*4G Интернет для бизнеса.*Действия.*Выбрать номер продукта из списка/);
  assert.match(text,/Резервировать.*Контактный телефон.*Сохранить/);
 }
 assert.ok(replacement.examInstruction.includes(replacement.examCrmRules.productNumber));
 assert.equal(course.steps.find(step=>step.crmScreen==='amend-submit').next,menu.sections[1].finish);
 assert.match(course.steps.find(step=>step.crmScreen==='amend-once').examInstruction,/Предоставление золотого абонентского номера, ТП1/);
 verifyAmendment(course);
 assert.equal(details.next,menu.sections[0].finish);

 const previewScript = ScenaSCORM.preview(course).match(/<script>([\s\S]+)<\/script>/)[1];
 assert.match(previewScript,/function mountCRM/);
 assert.doesNotMatch(previewScript,/https?:\/\/10\.\d+\.\d+\.\d+/);
 new vm.Script(previewScript);

 const archive = new Uint8Array(await (await ScenaSCORM.build(course)).arrayBuffer());
 const directory = new DataView(archive.buffer);
 const decoder = new TextDecoder();
 let offset=0;
 const files=new Map();
 while(directory.getUint32(offset,true)===0x04034b50){
  const size=directory.getUint32(offset+18,true);
  const nameLength=directory.getUint16(offset+26,true);
  const dataStart=offset+30+nameLength+directory.getUint16(offset+28,true);
  files.set(decoder.decode(archive.subarray(offset+30,offset+30+nameLength)),decoder.decode(archive.subarray(dataStart,dataStart+size)));
  offset=dataStart+size;
 }
 assert.match(files.get('player.js'),/function mountCRM/);
 assert.match(files.get('player.js'),/Передать в обработку/);
 new vm.Script(files.get('course.js'));
 new vm.Script(files.get('player.js'));
 console.log('CRM: раздел, импорт проекта, встроенный HTML в предпросмотре и автономный SCORM проверены.');
}
test().catch(error=>{console.error(error);process.exitCode=1;});
