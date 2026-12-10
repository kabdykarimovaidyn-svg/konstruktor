/* Editable course structure for the built-in CRM practice. */
(function(root){
'use strict';
const openAccountInstruction='Дождитесь загрузки таблицы «Заказы». В первой строке нажмите ссылку в колонке «Лицевой счет».';
const openTrunkInstruction='Откройте вкладку «Продуктовые предложения». В таблице «Бесконтрактные ПП» найдите строку «Trunk» и нажмите в ней «Добавить» (+).';
const trunkClientInstruction='Выберите контактный телефон. Укажите дату инсталляции не ранее 03.12.2026. Проверьте время, выезд инсталлятора и причину создания заказа. В блоке «Позиции заказа» нажмите «Добавить». В окне «Новая позиция заказа» оставьте «Номер Business Trunk», предложение «ТЕСТ Номер Trunk для миграции» и количество 1. Нажмите «ОК».';
const trunkRowInstruction='В добавленной строке раскройте колонку «Продуктовое предложение». Можно оставить «ТЕСТ Номер Trunk для миграции» или выбрать «Номер Trunk». Нажмите «Сохранить» в блоке «Информация о клиенте».';
const trunkRowExamInstruction='В добавленной строке в колонке «Продуктовое предложение» установите «Номер Trunk». Нажмите «Сохранить» в блоке «Информация о клиенте».';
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
 guide.button='Приступить!';

 const screens=[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов',openAccountInstruction],
  ['account','Лицевые счета','В карточке клиента откройте вкладку «Заказы» и нажмите «Новый заказ».'],
  ['offer','Простые предложения','Откройте «Простые предложения». Через «…» укажите адрес в г. Семей, тип «Улица», любую улицу и номер дома. Нажмите «ОК», выберите первое предложение и нажмите «Перейти к заказу».'],
  ['review','Предварительный просмотр заказа','Выберите строку предложения и нажмите «Далее».'],
  ['details','Оформление заказа','Укажите дату 10.12.2026, время «До обеда», выезд «Требуется» и причину «Клиентский заказ». Выберите любого дилера и контакт «Руководитель Учебный». Нажмите «Передать в обработку».']
 ].map(([crmScreen,title,instruction])=>({
  ...model.node('message',group.id),template:'crm',crmScreen,title,instruction
 }));
 const offer=screens.find(step=>step.crmScreen==='offer');
 offer.examInstruction='Откройте «Простые предложения» и заполните адрес: г. Семей, тип «Улица», улица «АБАЯ», дом 1. Нажмите «ОК», выберите первое предложение и нажмите «Перейти к заказу».';
 offer.examCrmRules={street:'АБАЯ',house:'1'};
 const details=screens.find(step=>step.crmScreen==='details');
 details.examInstruction=details.instruction;
 details.instruction='Заполните дату и время инсталляции, укажите необходимость выезда и причину заказа. Выберите любого дилера и контакт «1-й Руководитель». Нажмите «Передать в обработку».';
 details.crmRules={date:'',time:'',visit:'',reason:''};
 details.examCrmRules={date:'10.12.2026',time:'До обеда',visit:'Требуется',reason:'Клиентский заказ',contactId:'director-1'};
 const finish=model.node('message',group.id);
 finish.template='section-end';
 finish.title='Раздел завершён';
 finish.body='Учебный заказ передан в обработку.';
 const amendment={id:model.uid('section'),title:'Дополнение заказа'};
 project.groups.push(amendment);
 const amendmentScreens=[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов',openAccountInstruction],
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
  ['orders','Список заказов',openAccountInstruction],
  ['account-trunk','Продуктовые предложения Trunk',openTrunkInstruction],
  ['trunk-client','Информация о клиенте и позиция заказа',trunkClientInstruction],
  ['trunk-number','Продуктовое предложение в позиции заказа',trunkRowInstruction],
  ['trunk-submit','Передача заказа Trunk в обработку','Нажмите «Передать в обработку» в верхней части карточки.']
 ].map(([crmScreen,title,instruction])=>({
  ...model.node('message',trunkGroup.id),template:'crm',crmScreen,title,instruction
 }));
 const trunkNumber=trunkScreens.find(step=>step.crmScreen==='trunk-number');
 trunkNumber.examInstruction=trunkRowExamInstruction;
 trunkNumber.examCrmRules={trunkModification:'Номер Trunk'};
 const trunkFinish=model.node('message',trunkGroup.id);
 trunkFinish.template='section-end';
 trunkFinish.title='Раздел завершён';
 trunkFinish.body='Учебный заказ Trunk передан в обработку.';
 const end=model.node('end',trunkGroup.id);
 end.body='Вы прошли все разделы тренажёра CRM.';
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
 addReplacementSection(project,menu,end);
 addRemovalSection(project,menu,end);
 addFollowUpSection(project,menu,end);
 addFollowUpSection(project,menu,end,true);
 useOrganizationSearch(project,menu);
 clarifyCRMInstructions(project);
 project.layout=Object.fromEntries(project.steps.map((step,index)=>[step.id,{x:60,y:50+index*280}]));
 return project;
}
function addOfferChangeSection(project,menu,end){
 const title='Изменение действующего предложения';
 const steps=appendSection(project,menu,end,title,'clipboard','Заказ на изменение действующего предложения передан в обработку.',[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов',openAccountInstruction],
  ['account-amend','Продуктовые предложения','Откройте «Продуктовые предложения» и нажмите «Изменить» (⋮) в первой строке «Телефон ЮЛ».'],
  ['change-order','Изменение заказа','Выберите плательщика «Учебный Плательщик А» и контакт «Контакт Учебный». Укажите выезд «Требуется» и дату 15.12.2026. Нажмите «Сохранить» в блоке «Информация о клиенте».'],
  ['change-submit','Передача в обработку','Проверьте сохранённые изменения и нажмите «Передать в обработку».']
 ]);
 const edit=steps.find(step=>step.crmScreen==='change-order');
 edit.examInstruction='Выберите плательщика «Учебный Плательщик Б» и контакт «Учебный Руководитель». Укажите выезд «Не требуется» и дату 18.12.2026. Нажмите «Сохранить» в блоке «Информация о клиенте».';
 edit.crmRules={payer:'Учебный Плательщик А',contactId:'director-2',visit:'Требуется',date:'15.12.2026'};
 edit.examCrmRules={payer:'Учебный Плательщик Б',contactId:'director-3',visit:'Не требуется',date:'18.12.2026'};
}
const replacementInstruction='В пакетных предложениях выберите Kazakhtelecom LTE SOHO Light и нажмите «Перейти к заказу».';
function addReplacementSection(project,menu,end){
 const title='Замена продуктового предложения';
 const steps=appendSection(project,menu,end,title,'workflow','Заказ на замену продуктового предложения передан в обработку.',[
  ['home','Главная CRM','Откройте раздел «Заказы» в верхнем меню.'],
  ['orders','Список заказов',openAccountInstruction],
  ['account-replace','Действующие продуктовые предложения','Откройте «Продуктовые предложения». Найдите B2B Wi-Fi SOHO и нажмите «Заменить» (стрелка вправо на синем фоне).'],
  ['replace-offer','Выбор нового предложения',replacementInstruction],
  ['replace-review','Предварительный просмотр замены','Проверьте старое и новое предложения. Нажмите «Далее», чтобы создать заказ на замену.'],
  ['replace-order','Резервирование номера и контакт','В строке «Новый продукт» откройте список номеров. Выберите любой доступный номер, нажмите «Резервировать» и укажите любой доступный контактный телефон. Затем сохраните заказ.'],
  ['replace-submit','Передача заказа на замену','Проверьте сохранённый номер и контактный телефон. Нажмите «Передать в обработку».']
 ]);
 const order=steps.find(step=>step.crmScreen==='replace-order');
 order.examInstruction='Зарезервируйте номер нового продукта 000002. В списке контактов выберите «Учебный Руководитель» (7000000005). Сохраните заказ.';
 order.examCrmRules={productNumber:'000002',contactId:'director-3'};
}
function addRemovalSection(project,menu,end){
 const steps=appendSection(project,menu,end,'Снятие продуктового предложения','clipboard','Заказ на снятие «Телефон ЮЛ» передан в обработку.',[
  ['home','Главная CRM','Откройте «Заказы» в верхнем меню.'],
  ['orders','Список заказов',openAccountInstruction],
  ['account-remove','Действующие продуктовые предложения','Откройте «Продуктовые предложения». Во второй строке «Телефон ЮЛ» нажмите красную корзину «Удалить».'],
  ['remove-order','Информация о клиенте и причина отказа','Выберите контакт «Контакт Учебный» (7000000002) и причину отказа «Переезд (отсутствует техническая возможность переноса услуг по новому адресу)». Укажите контактный email move@example.test и канал «ЦКП B2B». Назначьте дату 22.12.2026, время «До обеда» и выезд «Требуется». В поле «Услуга при отмене» выберите «Снятие услуги по инициативе ГТС». Причина создания заказа — «Клиентский заказ», дилер — «Учебный Первый». Сохраните заказ.'],
  ['remove-submit','Передача заказа на снятие','Проверьте сохранённую информацию о клиенте и причину отказа. Нажмите «Передать в обработку».']
 ]);
 const order=steps.find(step=>step.crmScreen==='remove-order');
 order.crmRules={contactId:'director-2',refusal:'Переезд (отсутствует техническая возможность переноса услуг по новому адресу)',email:'move@example.test',salesChannel:'ЦКП B2B',date:'22.12.2026',time:'До обеда',cancelService:'Снятие услуги по инициативе ГТС',visit:'Требуется',reason:'Клиентский заказ',dealer:'Учебный Первый'};
 order.examInstruction='Выберите контакт «Учебный Руководитель» (7000000005) и причину отказа «Нет потребности». Укажите контактный email office@example.test и канал «OЦП». Назначьте дату 24.12.2026, время «После обеда» и выезд «Требуется». В поле «Услуга при отмене» выберите «Снятие параллельного телефона». Причина создания заказа — «Клиентский заказ», дилер — «Учебный Партнёр». Сохраните заказ.';
 order.examCrmRules={contactId:'director-3',refusal:'Нет потребности',email:'office@example.test',salesChannel:'OЦП',date:'24.12.2026',time:'После обеда',cancelService:'Снятие параллельного телефона',dealer:'Учебный Партнёр'};
}
function addFollowUpSection(project,menu,end,technical=false){
 const title='Сопровождение заказа'+(technical?' — продолжение':'');
 const status=technical?'Уточнение от ТУ':'На уточнении OSM';
 const target=technical?'заказ с ID 11181614':'заказ № 148606 с пакетом «Trunk» и автором OAPI';
 const steps=appendSection(project,menu,end,title,'workflow','Учебный заказ передан после уточнения.',[
  ['home','Главная CRM','Откройте вкладку «Заказы».'],
  ['follow-search','Поиск заказа','Выберите «Статус заказа» → «'+status+'». В следующих списках выберите «Филиал» → «Семипалатинск». Включите «Все пользователи» и нажмите «Поиск». Дождитесь загрузки. Найдите '+target+' и откройте его стрелкой справа.'],
  ['follow-read','Причина уточнения','Откройте вкладку «Уточнения данных». В столбце «Описание» нажмите «…», прочитайте причину возврата и закройте окно кнопкой «ОК».'],
  ...(technical?[['follow-address','Изменение адреса заказа','Во вкладке «Основная информация» рядом с полем «Новый адрес» нажмите «…». Укажите другой номер дома и нажмите «ОК». Проверьте строку «Новый адрес» и сохраните заказ.']]:[]),
  ['follow-send','Передача заказа',technical?'Вернитесь на вкладку «Уточнения данных». Прокрутите таблицу вправо и нажмите «Передать».':'Прокрутите таблицу уточнений вправо до кнопок «Отменить» и «Передать». Нажмите «Передать».']
 ]);
 for(const step of steps.slice(1))step.crmRules={followStatus:status};
 const edit=steps.find(step=>step.crmScreen==='follow-address');
 if(edit){
  edit.examCrmRules={followHouse:'24'};
  edit.examInstruction='Во вкладке «Основная информация» рядом с полем «Новый адрес» нажмите «…». Укажите номер дома 24 и нажмите «ОК». Проверьте строку «Новый адрес» и сохраните заказ.';
 }
}
function appendSection(project,menu,end,title,icon,body,rows){
 const model=root.ScenaModel;
 const group={id:model.uid('section'),title};
 const steps=rows.map(([crmScreen,title,instruction])=>({
  ...model.node('message',group.id),template:'crm',crmScreen,title,instruction
 }));
 const finish={...model.node('message',group.id),template:'section-end',title:'Раздел завершён',body,next:menu.id};
 steps.forEach((step,index)=>{step.next=steps[index+1]?.id||finish.id;});
 project.groups.push(group);
 menu.sections.push(model.sectionCard(title,steps[0].id,finish.id,icon));
 project.steps.splice(project.steps.indexOf(end),0,...steps,finish);
 return steps;
}
function useOrganizationSearch(project,menu){
 let updated=false;
 const byId=new Map(project.steps.map(step=>[step.id,step]));
 for(const card of menu?.sections.slice(0,6)||[]){
  const home=byId.get(card.next);
  const search=byId.get(home?.next);
  const account=byId.get(search?.next);
  if(home?.crmScreen!=='home'||search?.crmScreen!=='orders'||!['account','account-amend','account-trunk','account-replace','account-remove'].includes(account?.crmScreen))continue;
  if(account.crmScreen==='account'){
   account.crmScreen='organization-orders';
   account.title='Заказы клиента';
   const details=project.steps.find(step=>step.group===home.group&&step.crmScreen==='details');
   for(const key of ['instruction','examInstruction']){
    if(details?.[key]&&!details[key].includes('Сохранить'))details[key]=details[key].replace('Нажмите «Передать в обработку».','Нажмите «Сохранить», затем «Передать в обработку».');
   }
  }
  home.crmScreen='organization-home';
  home.instruction=home.examInstruction='Откройте «Юр.лица» в верхнем меню.';
  search.crmScreen='organization-search';
  search.title='Поиск юридического лица';
  search.instruction=search.examInstruction='Откройте «Расширенный» → «Лицевой счет». Выберите филиал «Семипалатинск», введите номер ЛС 11176893 и нажмите кнопку с лупой «Поиск». Откройте найденную компанию стрелкой справа в столбце «Действия».';
  updated=true;
 }
 return updated;
}
function clarifyCRMInstructions(project){
 const address='В окне «Новый адрес» выберите подразделение филиала «г.Семей», район «Область Абай - г.Семей», тип населённого пункта «Город», населённый пункт «г.Семей» и тип улицы «Улица».';
 const reserve='Внизу карточки, в блоке «Позиции заказа», найдите последнюю строку с предложением «4G Интернет для бизнеса» и статусом «Номер не выбран». В столбце «Действия» нажмите синюю кнопку с тремя горизонтальными линиями «Выбрать номер продукта из списка».';
 const replacements={
  offer:[
   ['Через «…» укажите адрес в г. Семей, тип «Улица», любую улицу и номер дома.', 'Нажмите «…» у поля адреса подключения. '+address+' Выберите любую улицу из списка и введите номер дома от 1 до 9999.'],
   ['Откройте «Простые предложения» и заполните адрес: г. Семей, тип «Улица», улица «АБАЯ», дом 1.', 'Откройте «Простые предложения» и нажмите «…» у поля адреса подключения. '+address+' Выберите улицу «АБАЯ» и введите номер дома 1.'],
   ['введите номер дома от 1 до 9999.','введите номер дома и номер квартиры от 1 до 9999 каждый.'],
   ['введите номер дома 1.','введите номер дома 1 и номер квартиры 12.']
  ],
  details:[
   ['Заполните дату и время инсталляции, укажите необходимость выезда и причину заказа. Выберите любого дилера и контакт «1-й Руководитель».','Введите корректную дату инсталляции в формате ДД.ММ.ГГГГ. Укажите «Время инсталляции», «Выезд инсталлятора» и «Причина создания заказа». Выберите любого дилера. Кнопкой рядом с полем «Контактный телефон» откройте список, выберите контакт с ролью «1-й Руководитель» и нажмите «ОК».'],
   ['Выберите любого дилера и контакт «Руководитель Учебный».','Выберите любого дилера. Кнопкой рядом с полем «Контактный телефон» откройте список, выберите «Руководитель Учебный» и нажмите «ОК».']
  ],
  'trunk-client':[
   ['Выберите контактный телефон. Укажите дату инсталляции не ранее 03.12.2026. Проверьте время, выезд инсталлятора и причину создания заказа.','Кнопкой рядом с полем «Контактный телефон» откройте список, выберите контакт и нажмите «ОК». Укажите дату инсталляции не ранее 03.12.2026. Заполните поля «Время инсталляции», «Выезд инсталлятора» и «Причина создания заказа».']
  ],
  'organization-search':[
   ['Выберите филиал «Семипалатинск», введите номер ЛС 11176893','Оставьте в списке «Номер ЛС», выберите филиал «Семипалатинск» и введите 11176893'],
   ['Оставьте в списке «Номер ЛС», выберите филиал «Семипалатинск» и введите 11176893 и нажмите','Оставьте критерий «Номер ЛС» и введите 11176893. Затем выберите филиал «Семипалатинск» и нажмите']
  ],
  'account-amend':[
   ['В первой строке «Телефон ЮЛ»','В строке с номером 700104 в столбце «Номер» и предложением «Телефон ЮЛ»'],
   ['в первой строке «Телефон ЮЛ»','в строке с номером 700104 в столбце «Номер» и предложением «Телефон ЮЛ»']
  ],
  'account-trunk':[
   ['найдите строку «Trunk»','найдите строку с номером 700102 в столбце «Номер» и предложением «Trunk»']
  ],
  'account-replace':[
   ['Найдите B2B Wi-Fi SOHO','Найдите строку с номером 700110 в столбце «Номер» и предложением «B2B Wi-Fi SOHO»']
  ],
  'account-remove':[
   ['Во второй строке «Телефон ЮЛ»','В строке с номером 700105 в столбце «Номер» и предложением «Телефон ЮЛ»']
  ],
  'replace-order':[
   ['В строке «Новый продукт» откройте список номеров. Выберите любой доступный номер, нажмите «Резервировать» и укажите любой доступный контактный телефон. Затем сохраните заказ.',reserve+' В поле «Номер продукта» выберите любой доступный номер и нажмите «Резервировать». Кнопкой рядом с полем «Контактный телефон» откройте список, выберите любой контакт и нажмите «ОК». Нажмите «Сохранить» в блоке «Информация о клиенте».'],
   ['Зарезервируйте номер нового продукта 000002. В списке контактов выберите «Учебный Руководитель» (7000000005). Сохраните заказ.',reserve+' В поле «Номер продукта» выберите 000002 и нажмите «Резервировать». Кнопкой рядом с полем «Контактный телефон» откройте список, выберите «Учебный Руководитель» (7000000005) и нажмите «ОК». Нажмите «Сохранить» в блоке «Информация о клиенте».']
  ],
  'change-order':[
   ['Выберите плательщика «Учебный Плательщик А» и контакт «Контакт Учебный».','Кнопкой рядом с полем «Плательщик» откройте список, выберите «Учебный Плательщик А» и нажмите «ОК». Кнопкой рядом с полем «Контактный телефон» откройте список, выберите «Контакт Учебный» и нажмите «ОК».'],
   ['Выберите плательщика «Учебный Плательщик Б» и контакт «Учебный Руководитель».','Кнопкой рядом с полем «Плательщик» откройте список, выберите «Учебный Плательщик Б» и нажмите «ОК». Кнопкой рядом с полем «Контактный телефон» откройте список, выберите «Учебный Руководитель» и нажмите «ОК».']
  ],
  'remove-order':[
   ['Сохраните заказ.','Комментарий можно оставить пустым. Нажмите «Сохранить» в блоке «Информация о клиенте».']
  ],
  'follow-address':[
   ['Проверьте строку «Новый адрес» и сохраните заказ.','Проверьте строку «Новый адрес» и нажмите «Сохранить».'],
   ['Укажите другой номер дома и нажмите «ОК».','Укажите другой номер дома и номер квартиры от 1 до 9999. Нажмите «ОК».'],
   ['Укажите номер дома 24 и нажмите «ОК».','Укажите номер дома 24 и номер квартиры 12. Нажмите «ОК».']
  ]
 };
 let updated=false;
 for(const step of project.steps){
  if(['offer','follow-address'].includes(step.crmScreen)&&step.examCrmRules&&!Object.hasOwn(step.examCrmRules,'flat')){
   step.examCrmRules.flat='12';
   updated=true;
  }
  for(const [oldText,newText] of replacements[step.crmScreen]||[]){
   for(const key of ['instruction','examInstruction']){
    if(!step[key]?.includes(oldText))continue;
    step[key]=step[key].replace(oldText,newText);
    updated=true;
   }
  }
 }
 return updated;
}
function upgradeCRM(project){
 if(!project.id.startsWith('crm_')||project.title!=='CRM 2.0 — создание заказа')return false;
 const menu=project.steps.find(step=>step.template==='sections');
 const end=project.steps.find(step=>step.id===menu?.next&&step.type==='end');
 const savedOffer=project.steps.find(step=>step.crmScreen==='replace-offer');
 let updated=useOrganizationSearch(project,menu);
 for(const step of project.steps){
  const oldInstructions=step.crmScreen==='orders'?['Нажмите на первый лицевой счёт в таблице.','Откройте первый лицевой счёт.']:
   step.crmScreen==='account-trunk'?['Откройте «Продуктовые предложения». В строке «Trunk» нажмите зелёную кнопку «Добавить» (+).']:[];
  for(const key of ['instruction','examInstruction']){
   if(!oldInstructions.includes(step[key]))continue;
   step[key]=step.crmScreen==='orders'?openAccountInstruction:openTrunkInstruction;
   updated=true;
  }
 }
 for(const step of project.steps.filter(s=>['trunk-client','trunk-number'].includes(s.crmScreen))){
  const replacements=new Map([
   ['Выберите контактный телефон, выезд инсталлятора и причину заказа. Проверьте дату и время. В блоке «Позиции заказа» нажмите «Добавить», выберите «Номер Business Trunk» и нажмите «ОК».',trunkClientInstruction],
   ['Выберите любую модификацию в колонке «Продуктовое предложение». Нажмите зелёную кнопку: она автоматически подставит доступный номер продукта. Синяя кнопка открывает список для ручного выбора. Затем нажмите «Сохранить».',trunkRowInstruction],
   ['В колонке «Продуктовое предложение» выберите «Номер Trunk». Откройте список номеров синей кнопкой, вручную выберите любой доступный номер продукта и подтвердите выбор кнопкой «ОК». Затем нажмите «Сохранить».',trunkRowExamInstruction],
  ]);
  for(const key of ['instruction','examInstruction']){
   if(replacements.has(step[key])){step[key]=replacements.get(step[key]);updated=true;}
  }
  if(step.crmScreen!=='trunk-number')continue;
  if(step.title==='Модификация и номер продукта'){step.title='Продуктовое предложение в позиции заказа';updated=true;}
  for(const rules of [step.crmRules,step.examCrmRules]){
   for(const key of ['trunkMethod','productNumber']){
    if(rules&&Object.hasOwn(rules,key)){delete rules[key];updated=true;}
   }
  }
 }
 const revisedInstructions={
  details:[[' В позициях заказа через «Выбор номера» установите учебный номер 000001.','']],
  'change-order':[
   ['В блоке «Позиции заказа» нажмите «Добавить», выберите любую позицию, подтвердите выбор и сохраните заказ.','Нажмите «Сохранить» в блоке «Информация о клиенте».'],
   ['Добавьте позицию «Подключение к телефонной сети» и сохраните заказ.','Нажмите «Сохранить» в блоке «Информация о клиенте».']
  ],
  'follow-search':[['заказ TRUNK, созданный OAPI','заказ № 148606 с пакетом «Trunk» и автором OAPI']]
 };
 for(const step of project.steps){
  for(const [oldText,newText] of revisedInstructions[step.crmScreen]||[]){
   for(const key of ['instruction','examInstruction']){
    if(!step[key]?.includes(oldText))continue;
    step[key]=step[key].replace(oldText,newText);
    updated=true;
   }
  }
  const inactiveRule={details:'productNumber','change-order':'changeProduct'}[step.crmScreen];
  for(const rules of [step.crmRules,step.examCrmRules]){
   if(!inactiveRule||!rules||!Object.hasOwn(rules,inactiveRule))continue;
   delete rules[inactiveRule];
   updated=true;
  }
 }
 const guide=project.steps.find(step=>step.template==='guide'&&step.guideVariant==='crm');
 if(guide&&(!guide.button||['Далее','К выбору раздела','К выбору разделов'].includes(guide.button))){
  guide.button='Приступить!';
  updated=true;
 }
 const followAddressStep=project.steps.find(step=>step.crmScreen==='follow-address');
 if(followAddressStep){
  if(followAddressStep.title==='Изменение текущего адреса'){
   followAddressStep.title='Изменение адреса заказа';
   updated=true;
  }
  for(const [key,oldEnd,newEnd] of [
   ['instruction','Замените номер дома на любой другой корректный номер и нажмите «ОК». Сохраните заказ.','Укажите другой номер дома и нажмите «ОК». Проверьте строку «Новый адрес» и сохраните заказ.'],
   ['examInstruction','Измените номер дома на 24, нажмите «ОК» и сохраните заказ.','Укажите номер дома 24 и нажмите «ОК». Проверьте строку «Новый адрес» и сохраните заказ.']
  ]){
   const old='Во вкладке «Основная информация» рядом с текущим адресом нажмите «…». '+oldEnd;
   if(followAddressStep[key]!==old)continue;
   followAddressStep[key]='Во вкладке «Основная информация» рядом с полем «Новый адрес» нажмите «…». '+newEnd;
   updated=true;
  }
 }
 const savedRemoval=project.steps.find(step=>step.crmScreen==='remove-order');
 if(savedRemoval?.crmRules?.email==='move@example.test'&&savedRemoval.examCrmRules?.email==='office@example.test'&&!Object.hasOwn(savedRemoval.crmRules,'salesChannel')){
  savedRemoval.crmRules.salesChannel='ЦКП B2B';
  savedRemoval.examCrmRules.salesChannel='OЦП';
  savedRemoval.instruction=savedRemoval.instruction?.replace('email move@example.test.','email move@example.test и канал «ЦКП B2B».');
  savedRemoval.examInstruction=savedRemoval.examInstruction?.replace('email office@example.test.','email office@example.test и канал «OЦП».');
  updated=true;
 }
 if(savedRemoval){
  for(const [instructionKey,rulesKey,previousComment] of [
   ['instruction','crmRules','Снятие в связи с переездом.'],
   ['examInstruction','examCrmRules','Клиент прекратил использовать телефон.']
  ]){
   const previous=savedRemoval[instructionKey];
   const current=previous?.replace('В комментарии напишите «'+previousComment+'» и сохраните заказ.','Сохраните заказ.');
   if(current!==previous){
    savedRemoval[instructionKey]=current;
    updated=true;
   }
   if(savedRemoval[rulesKey]&&Object.hasOwn(savedRemoval[rulesKey],'comment')){
    delete savedRemoval[rulesKey].comment;
    updated=true;
   }
  }
 }
 if(savedOffer){
  for(const field of ['instruction','examInstruction']){
   const previous=savedOffer[field];
   if(!previous)continue;
   const normalized=previous.replaceAll('LTE Light SOHO','Kazakhtelecom LTE SOHO Light');
   const current=normalized==='Откройте «Пакетные предложения», выберите Kazakhtelecom LTE SOHO Light и нажмите «Перейти к заказу».'?replacementInstruction:normalized;
   if(current===previous)continue;
   savedOffer[field]=current;
   updated=true;
  }
 }
 updated=clarifyCRMInstructions(project)||updated;
 if(!end||menu.sections.length!==project.groups.length||![3,4,5,6,7].includes(menu.sections.length))return updated;
 const count=menu.sections.length;
 const hasScreen=screen=>project.steps.some(step=>step.crmScreen===screen);
 if(!hasScreen('trunk-submit')||hasScreen('change-order')!==(count>=4)||hasScreen('replace-order')!==(count>=5)||hasScreen('remove-order')!==(count>=6)||hasScreen('follow-search')!==(count===7)||hasScreen('follow-address'))return updated;
 const before=new Set(project.steps.map(step=>step.id));
 if(menu.sections.length===3)addOfferChangeSection(project,menu,end);
 if(menu.sections.length===4)addReplacementSection(project,menu,end);
 if(count<6)addRemovalSection(project,menu,end);
 if(count<7)addFollowUpSection(project,menu,end);
 addFollowUpSection(project,menu,end,true);
 useOrganizationSearch(project,menu);
 clarifyCRMInstructions(project);
 const bottom=Math.max(0,...Object.values(project.layout).map(point=>Number(point?.y)||0));
 project.steps.filter(step=>!before.has(step.id)).forEach((step,index)=>{
  project.layout[step.id]={x:60,y:bottom+280*(index+1)};
 });
 if(/^Вы прошли все (три|четыре) раздела тренажёра CRM\.$/.test(end.body))end.body='Вы прошли все разделы тренажёра CRM.';
 return true;
}
root.ScenaSamples=root.ScenaSamples||{};
root.ScenaSamples.createCRM=createCRM;
root.ScenaSamples.upgradeCRM=upgradeCRM;
})(typeof window!=='undefined'?window:globalThis);
