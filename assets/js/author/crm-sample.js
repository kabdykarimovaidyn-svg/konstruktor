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
 const end=model.node('end',amendment.id);
 end.body='Вы прошли разделы создания и дополнения заказа в CRM.';
 const menu=model.sectionMenu(group.id,[
  model.sectionCard(title,screens[0].id,finish.id,'browser'),
  model.sectionCard(amendment.title,amendmentScreens[0].id,amendmentFinish.id,'workflow')
 ]);
 project.steps=[intro,guide,menu,...screens,finish,...amendmentScreens,amendmentFinish,end];
 project.start=intro.id;
 intro.next=guide.id;
 guide.next=menu.id;
 menu.next=end.id;
 screens.forEach((step,index)=>{step.next=screens[index+1]?.id||finish.id;});
 finish.next=menu.id;
 amendmentScreens.forEach((step,index)=>{step.next=amendmentScreens[index+1]?.id||amendmentFinish.id;});
 amendmentFinish.next=menu.id;
 project.layout=Object.fromEntries(project.steps.map((step,index)=>[step.id,{x:60,y:50+index*280}]));
 return project;
}
root.ScenaSamples=root.ScenaSamples||{};
root.ScenaSamples.createCRM=createCRM;
})(typeof window!=='undefined'?window:globalThis);
