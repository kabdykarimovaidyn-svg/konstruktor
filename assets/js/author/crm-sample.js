/* Editable course structure for the built-in CRM practice. */
(function(root){
'use strict';
function createCRM(){
 const model=root.ScenaModel;
 const project=model.project();
 const group=project.groups[0];
 const title='Создание заказа в CRM';
 group.title=title;
 project.id=model.uid('crm');
 project.title='CRM 2.0 — создание заказа';
 project.settings.flow='branching';

 const intro=model.node('intro',group.id);
 intro.body='Откройте лицевой счёт, выберите предложение и заполните параметры инсталляции в учебной CRM.';
 const guide=model.guideNode(group.id);
 guide.guideVariant='crm';
 guide.body='';
 guide.button='К выбору разделов';

 const screens=[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов','Нажмите на первый лицевой счёт в таблице.'],
  ['account','Лицевые счета','На правой панели откройте «Заказы» и нажмите «Новый заказ».'],
  ['offer','Простые предложения','Откройте «Простые предложения». Через «…» укажите адрес в г. Семей, тип «Улица», любую улицу и номер дома. Нажмите «ОК», выберите первое предложение и нажмите «Перейти к заказу».'],
  ['review','Предварительный просмотр заказа','Выберите строку предложения и нажмите «Далее».'],
  ['details','Оформление заказа','Укажите дату 10.12.2026, время «До обеда», выезд «Требуется» и причину «Клиентский заказ». Выберите любого дилера и контакт «Руководитель Учебный». В позициях заказа через «Выбор номера» установите учебный номер 000001. Нажмите «Передать в обработку».']
 ].map(([crmScreen,title,instruction])=>({
  ...model.node('message',group.id),template:'crm',crmScreen,title,instruction
 }));
 const offer=screens.find(step=>step.crmScreen==='offer');
 offer.examInstruction='Откройте «Простые предложения» и заполните адрес: г. Семей, тип «Улица», улица «Абая Кунанбаева», дом 1. Нажмите «ОК», выберите первое предложение и нажмите «Перейти к заказу».';
 offer.examCrmRules={street:'Абая Кунанбаева',house:'1'};
 const details=screens.find(step=>step.crmScreen==='details');
 details.examInstruction=details.instruction;
 details.instruction='Заполните дату и время инсталляции, укажите необходимость выезда и причину заказа. Выберите любого дилера и контакт «1-й Руководитель». Нажмите «Передать в обработку».';
 details.crmRules={date:'',time:'',visit:'',reason:''};
 details.examCrmRules={date:'10.12.2026',time:'До обеда',visit:'Требуется',reason:'Клиентский заказ',productNumber:'000001',contactId:'director-1'};
 const finish=model.node('message',group.id);
 finish.template='section-end';
 finish.title='Раздел завершён';
 finish.body='Учебный заказ передан в обработку.';
 const amendment={id:model.uid('section'),title:'Дополнение заказа'};
 project.groups.push(amendment);
 const amendmentScreens=[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов','Нажмите на первый лицевой счёт в таблице.'],
  ['account-amend','Продуктовые предложения','Откройте «Продуктовые предложения». В первой строке «Телефон ЮЛ» нажмите зелёную кнопку «Изменить» (⋮).'],
  ['amend-services','Дополнительные сервисы','Откройте «Дополнительные сервисы» и отметьте любые два сервиса. Вернитесь в «Основную информацию» и нажмите «Сохранить».'],
  ['amend-once','Единовременные услуги','Откройте «Единовременные» и нажмите «Добавить». Выберите любые две услуги и нажмите «ОК». Вернитесь в «Основную информацию» и нажмите «Сохранить».'],
  ['amend-submit','Передача в обработку','Нажмите «Передать в обработку» в верхней части карточки.']
 ].map(([crmScreen,title,instruction])=>({
  ...model.node('message',amendment.id),template:'crm',crmScreen,title,instruction
 }));
 const services=amendmentScreens.find(step=>step.crmScreen==='amend-services');
 services.examInstruction='Во вкладке «Дополнительные сервисы» отметьте «ALL Отключение от МГ (8)» и «ALL Отключение от МН (10)». Вернитесь в «Основную информацию» и нажмите «Сохранить».';
 services.examCrmRules={services1:'ALL Отключение от МГ (8)',services2:'ALL Отключение от МН (10)'};
 const once=amendmentScreens.find(step=>step.crmScreen==='amend-once');
 once.examInstruction='Во вкладке «Единовременные» нажмите «Добавить». Отметьте «Предоставление золотого абонентского номера, ТП1» и «Подключение к телефонной сети». Нажмите «ОК», вернитесь в «Основную информацию» и нажмите «Сохранить».';
 once.examCrmRules={once1:'Предоставление золотого абонентского номера, ТП1',once2:'Подключение к телефонной сети'};
 const amendmentFinish=model.node('message',amendment.id);
 amendmentFinish.template='section-end';
 amendmentFinish.title='Раздел завершён';
 amendmentFinish.body='Изменённый учебный заказ передан в обработку.';
 const trunkGroup={id:model.uid('section'),title:'Дополнение заказа — продолжение'};
 project.groups.push(trunkGroup);
 const trunkScreens=[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов','Нажмите на первый лицевой счёт в таблице.'],
  ['account-trunk','Продуктовые предложения Trunk','Откройте «Продуктовые предложения». В строке «Trunk» нажмите зелёную кнопку «Добавить» (+).'],
  ['trunk-client','Информация о клиенте и позиция заказа','Выберите контактный телефон, выезд инсталлятора и причину заказа. Проверьте дату и время. В блоке «Позиции заказа» нажмите «Добавить», выберите «Номер Business Trunk» и нажмите «ОК».'],
  ['trunk-number','Модификация и номер продукта','Выберите любую модификацию в колонке «Продуктовое предложение». Нажмите зелёную кнопку: она автоматически подставит доступный номер продукта. Синяя кнопка открывает список для ручного выбора. Затем нажмите «Сохранить».'],
  ['trunk-submit','Передача заказа Trunk в обработку','Нажмите «Передать в обработку» в верхней части карточки.']
 ].map(([crmScreen,title,instruction])=>({
  ...model.node('message',trunkGroup.id),template:'crm',crmScreen,title,instruction
 }));
 const trunkNumber=trunkScreens.find(step=>step.crmScreen==='trunk-number');
 trunkNumber.examInstruction='В колонке «Продуктовое предложение» выберите «Номер Trunk». Откройте список номеров синей кнопкой, вручную выберите любой доступный номер продукта и подтвердите выбор кнопкой «ОК». Затем нажмите «Сохранить».';
 trunkNumber.examCrmRules={trunkModification:'Номер Trunk',trunkMethod:'manual'};
 const trunkFinish=model.node('message',trunkGroup.id);
 trunkFinish.template='section-end';
 trunkFinish.title='Раздел завершён';
 trunkFinish.body='Учебный заказ Trunk передан в обработку.';
 const end=model.node('end',trunkGroup.id);
 end.body='Вы прошли все четыре раздела тренажёра CRM.';
 const menu=model.sectionMenu(group.id,[
  model.sectionCard(title,screens[0].id,finish.id,'browser'),
  model.sectionCard(amendment.title,amendmentScreens[0].id,amendmentFinish.id,'workflow'),
  model.sectionCard(trunkGroup.title,trunkScreens[0].id,trunkFinish.id,'tools')
 ]);
 project.steps=[intro,guide,menu,...screens,finish,...amendmentScreens,amendmentFinish,...trunkScreens,trunkFinish,end];
 project.start=intro.id;
 intro.next=guide.id;
 guide.next=menu.id;
 menu.next=end.id;
 screens.forEach((step,index)=>{step.next=screens[index+1]?.id||finish.id;});
 finish.next=menu.id;
 amendmentScreens.forEach((step,index)=>{step.next=amendmentScreens[index+1]?.id||amendmentFinish.id;});
 amendmentFinish.next=menu.id;
 trunkScreens.forEach((step,index)=>{step.next=trunkScreens[index+1]?.id||trunkFinish.id;});
 trunkFinish.next=menu.id;
 addOfferChangeSection(project,menu,end);
 project.layout=Object.fromEntries(project.steps.map((step,index)=>[step.id,{x:60,y:50+index*280}]));
 return project;
}
function addOfferChangeSection(project,menu,end){
 const model=root.ScenaModel;
 const title='Изменение действующего предложения';
 const group={id:model.uid('section'),title};
 const steps=[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов','Нажмите на первый лицевой счёт в таблице.'],
  ['account-amend','Продуктовые предложения','Откройте «Продуктовые предложения» и нажмите «Изменить» (⋮) в первой строке «Телефон ЮЛ».'],
  ['change-order','Изменение заказа','Выберите плательщика «Учебный Плательщик А» и контакт «Контакт Учебный». Укажите выезд «Требуется» и дату 15.12.2026. В блоке «Позиции заказа» нажмите «Добавить», выберите любую позицию, подтвердите выбор и сохраните заказ.'],
  ['change-submit','Передача в обработку','Проверьте сохранённые изменения и нажмите «Передать в обработку».']
 ].map(([crmScreen,title,instruction])=>({
  ...model.node('message',group.id),template:'crm',crmScreen,title,instruction
 }));
 const edit=steps.find(step=>step.crmScreen==='change-order');
 edit.examInstruction='Выберите плательщика «Учебный Плательщик Б» и контакт «Учебный Руководитель». Укажите выезд «Не требуется» и дату 18.12.2026. Добавьте позицию «Подключение к телефонной сети» и сохраните заказ.';
 edit.crmRules={payer:'Учебный Плательщик А',contactId:'director-2',visit:'Требуется',date:'15.12.2026'};
 edit.examCrmRules={payer:'Учебный Плательщик Б',contactId:'director-3',visit:'Не требуется',date:'18.12.2026',changeProduct:'Подключение к телефонной сети'};
 const finish={...model.node('message',group.id),template:'section-end',title:'Раздел завершён',
  body:'Заказ на изменение действующего предложения передан в обработку.',next:menu.id};
 steps.forEach((step,index)=>{step.next=steps[index+1]?.id||finish.id;});
 project.groups.push(group);
 menu.sections.push(model.sectionCard(title,steps[0].id,finish.id,'clipboard'));
 project.steps.splice(project.steps.indexOf(end),0,...steps,finish);
}
function upgradeCRM(project){
 if(!project.id.startsWith('crm_')||project.title!=='CRM 2.0 — создание заказа'||project.groups.length!==3)return false;
 const menu=project.steps.find(step=>step.template==='sections');
 const end=project.steps.find(step=>step.id===menu?.next&&step.type==='end');
 const trunk=project.steps.find(step=>step.crmScreen==='trunk-submit');
 if(!end||menu.sections.length!==3||!trunk||project.steps.some(step=>step.crmScreen==='change-order'))return false;
 const before=new Set(project.steps.map(step=>step.id));
 addOfferChangeSection(project,menu,end);
 const bottom=Math.max(0,...Object.values(project.layout).map(point=>Number(point?.y)||0));
 project.steps.filter(step=>!before.has(step.id)).forEach((step,index)=>{
  project.layout[step.id]={x:60,y:bottom+280*(index+1)};
 });
 if(end.body==='Вы прошли все три раздела тренажёра CRM.')end.body='Вы прошли все четыре раздела тренажёра CRM.';
 return true;
}
root.ScenaSamples=root.ScenaSamples||{};
root.ScenaSamples.createCRM=createCRM;
root.ScenaSamples.upgradeCRM=upgradeCRM;
})(typeof window!=='undefined'?window:globalThis);
