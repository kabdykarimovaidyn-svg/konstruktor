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
 assert.ok(window.ScenaCRM.mountCRM({append(){},closest:()=>null},'account'));
 const accounts=panel.innerHTML.match(/<table class="crm-account-table"[\s\S]*?<\/table>/)[0];
 assert.equal([...accounts.matchAll(/<th>/g)].length,11);
 assert.equal([...accounts.matchAll(/<tbody[^>]*>[\s\S]*?<\/tbody>/g)][0][0].match(/<tr /g).length,5);
 assert.match(panel.innerHTML,/1 – 5 из 15/);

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
  {id:'address',type:'message',template:'crm',crmScreen:'offer',instruction:'Заполните адрес.',next:'finish'},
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
}

async function test(){
 const project = ScenaSamples.createCRM();
 const imported = ScenaModel.cleanImport(project);
 const course = ScenaModel.exportCourse(imported,'guided');
 assert.deepEqual(ScenaModel.inspect(imported),{problems:[],warnings:[]});
 assert.deepEqual(course.steps.filter(step=>step.template==='crm').map(step=>step.crmScreen),[
  'home','orders','account','offer','review','details'
 ]);
 const guide = course.steps.find(step=>step.template==='guide');
 assert.equal(guide.guideVariant,'crm');
 assert.match(guide.body,/Задание над CRM/);
 verifyDialogBounds();
 verifyTimedErrors();
 const menu = course.steps.find(step=>step.template==='sections');
 const details = course.steps.find(step=>step.crmScreen==='details');
 assert.equal(menu.sections.length,1);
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
