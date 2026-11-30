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
 guide.body=[
  'Задание над CRM|Прочитайте задание и выполните указанные действия в интерфейсе. Строка остаётся видна, когда открывается окно.',
  'Поля и окна|Нажимайте кнопки и строки таблиц, выбирайте значения из списков и вводите данные в поля. Подтверждайте выбор кнопкой «ОК» там, где этого требует задание.',
  'Кнопки CRM|Для перехода используйте кнопку, указанную в задании, например «Перейти к заказу» или «Далее». Другие элементы видны, как в CRM, и могут быть недоступны в этом сценарии.',
  'Подсказки и ошибки|В режиме обучения подсветка помогает найти нужный элемент. Если действие неверное, прочитайте сообщение, исправьте данные и попробуйте снова.',
  'Разделы и повтор|Пройденный раздел можно открыть снова на странице выбора разделов кнопкой «Пройти заново».'
 ].join('\n');
 guide.button='К выбору раздела';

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
 const end=model.node('end',group.id);
 end.body='Вы прошли раздел «Создание заказа в CRM».';
 const menu=model.sectionMenu(group.id,[model.sectionCard(title,screens[0].id,finish.id,'browser')]);
 project.steps=[intro,guide,menu,...screens,finish,end];
 project.start=intro.id;
 intro.next=guide.id;
 guide.next=menu.id;
 menu.next=end.id;
 screens.forEach((step,index)=>{step.next=screens[index+1]?.id||finish.id;});
 finish.next=menu.id;
 project.layout=Object.fromEntries(project.steps.map((step,index)=>[step.id,{x:60,y:50+index*280}]));
 return project;
}
root.ScenaSamples=root.ScenaSamples||{};
root.ScenaSamples.createCRM=createCRM;
})(typeof window!=='undefined'?window:globalThis);
