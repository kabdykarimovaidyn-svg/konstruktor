const assert = require('node:assert/strict');
const vm = require('node:vm');
require('../assets/js/author/model.js');
require('../assets/js/author/crm-sample.js');
require('../modules/scorm/player.js');
require('../modules/scorm/scorm.js');

async function test(){
 const project = ScenaSamples.createCRM();
 const imported = ScenaModel.cleanImport(project);
 const course = ScenaModel.exportCourse(imported,'guided');
 assert.deepEqual(ScenaModel.inspect(imported),{problems:[],warnings:[]});
 assert.deepEqual(course.steps.filter(step=>step.template==='crm').map(step=>step.crmScreen),[
  'home','orders','account','offer','review','details'
 ]);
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
