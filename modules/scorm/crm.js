/* The simulator is serialized into the offline player. It uses synthetic data only. */
(function(root){
'use strict';
function mountCRM(parent,screen,{next=()=>{},wrong=()=>{},learn=false,address=""}={}){
 const account='90000001';
 const product='01.17 · Интернет для бизнеса (FTTx)';
 const style=`<style>
 .crm-work{box-sizing:border-box;width:100%;min-width:0;min-height:0;flex:1;overflow:auto;position:relative;background:#f2f5f8;color:#23364b;font:13px/1.45 Arial,sans-serif;border:1px solid #d2dce7;border-radius:6px}
 .crm-work *{box-sizing:border-box}.crm-work h2,.crm-work h3{margin:0}.crm-work h2{font-size:19px}.crm-work h3{font-size:14px}
 .crm-work header{display:flex;align-items:center;gap:14px;padding:14px 18px;background:#153453;color:#fff}.crm-work header strong{font-size:17px;white-space:nowrap}.crm-work nav{display:flex;flex-wrap:wrap;gap:5px 12px;align-items:center}
 .crm-work nav span,.crm-work .crm-tabs span{padding:6px 8px}.crm-work .crm-tabs{display:flex;gap:5px;flex-wrap:wrap;margin:12px 0;border-bottom:1px solid #d5dfe8}
 .crm-work .crm-active{color:#005ca9;font-weight:bold;border-bottom:2px solid #005ca9}.crm-work header .crm-active{background:#fff;border-radius:4px}
 .crm-work .crm-content{padding:16px;min-width:0}.crm-work .crm-panel{background:white;border:1px solid #d5dfe8;border-radius:5px;padding:14px;margin-top:12px;min-width:0}
 .crm-work .crm-scroll{overflow:auto}.crm-work table{width:100%;border-collapse:collapse;background:#fff;white-space:nowrap;font-size:13px}.crm-work th{background:#edf2f7;text-align:left}.crm-work td,.crm-work th{border-bottom:1px solid #dbe4ec;padding:9px 11px}.crm-work tr:has(:checked){background:#e6f1fb}
 .crm-work button{font:inherit;cursor:pointer;border:1px solid #8caac4;background:#fff;color:#164775;padding:6px 10px;border-radius:4px;white-space:normal}.crm-work button:disabled{cursor:default;opacity:.52}.crm-work .crm-primary{background:#005ca9;border-color:#005ca9;color:white}.crm-work .crm-link{border:0;color:#005ca9;text-decoration:underline;padding:3px;background:transparent}
 .crm-work input,.crm-work select{font:inherit;color:#23364b;max-width:100%}.crm-work input:not([type=radio]),.crm-work select{width:100%;min-width:0;background:#fff;border:1px solid #9db0c4;border-radius:4px;padding:7px}.crm-work input[readonly],.crm-work input:disabled,.crm-work select:disabled{background:#f0f3f7}.crm-work input[type=radio]{accent-color:#005ca9}
 .crm-work label{display:grid;gap:4px;font-weight:600}.crm-work label:has([type=radio]){display:inline-flex;align-items:center;gap:6px}.crm-work .crm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px 14px;margin-top:12px}.crm-work .crm-pair{display:flex;gap:5px;align-items:end}.crm-work .crm-pair label{flex:1;min-width:0}
 .crm-work .crm-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}.crm-work .crm-muted{color:#526d86}.crm-work .crm-workspace{display:grid;grid-template-columns:minmax(150px,1fr) minmax(0,3fr);gap:12px}.crm-work .crm-filter{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:10px}
 .crm-work dialog{color:#23364b;border:1px solid #a4b9cc;border-radius:6px;box-shadow:0 12px 38px #10294355;width:min(720px,calc(100% - 24px));max-height:calc(100% - 24px);padding:16px;overflow:auto}.crm-work dialog::backdrop{background:#172b416e}
 .crm-work .crm-dialog-bar{display:flex;justify-content:space-between;align-items:start;gap:10px}.crm-work .crm-feedback{color:#963824;font-weight:600;margin:8px 0 0}.crm-work button:focus-visible,.crm-work input:focus-visible,.crm-work select:focus-visible{outline:2px solid #3580c0;outline-offset:1px}
 .crm-work [hidden]{display:none!important}.crm-work [data-hint]{box-shadow:0 0 0 2px #468abb44}.crm-work p{margin:6px 0 10px}
 @media(max-width:650px){.crm-work .crm-workspace{grid-template-columns:1fr}.crm-work .crm-content{padding:10px}.crm-work header{align-items:start;flex-direction:column;gap:5px}.crm-work td,.crm-work th{padding:7px}}
 </style>`;
 const orderTable=(clickable=false)=>`<div class="crm-scroll"><table><thead><tr><th>ID</th><th>Лицевой счёт</th><th>Клиент</th><th>Тип</th><th>Статус</th></tr></thead><tbody><tr><td>100001</td><td>${clickable?`<button type="button" class="crm-link" data-next>${account}</button>`:account}</td><td>ТОО «Учебный клиент»</td><td>Подключение</td><td>Новый</td></tr></tbody></table></div>`;
 const endButton=(label,attrs='')=>`<button type="button" class="crm-primary" ${attrs}>${label}</button>`;
 const addressPicker=`<dialog data-dialog="address" aria-label="Новый адрес">
  <div class="crm-dialog-bar"><h2>Новый адрес</h2><button type="button" data-close>Закрыть</button></div>
  <div class="crm-grid">
   <label>Филиал<input value="Семипалатинск" readonly></label>
   <label>Подразделение филиала<select name="branch"><option value="">Выберите значение</option><option>г.Курчатов</option><option>г.Семей</option></select></label>
   <label>Район<select name="district" disabled><option value="">Выберите значение</option><option>Область Абай - г.Семей</option></select></label>
   <label>Тип населённого пункта<select name="townType" disabled><option value="">Выберите значение</option><option>Село</option><option>Все типы</option><option>Город</option></select></label>
   <label>Населённый пункт<select name="town" disabled><option value="">Выберите значение</option><option>г.Семей</option></select></label>
   <label>Тип улицы<select name="streetType" disabled><option value="">Выберите значение</option><option>Улица</option><option>Проспект</option></select></label>
   <label>Улица<select name="street" disabled><option value="">Выберите значение</option><option>1 АВТОДРОМНАЯ</option><option>1 ВОДНАЯ</option><option>1 ДАЧИ</option></select></label>
   <label>Населённый пункт для тарификации<input name="tariff" value="" readonly></label>
   <label>Дом<input name="house" type="number" min="1" max="9999" placeholder="от 1 до 9999" disabled></label>
   <label>Квартира<input name="flat" type="number" min="0" value="0"></label>
  </div><p class="crm-feedback" data-feedback role="status"></p><div class="crm-actions"><button type="button" data-close>Отмена</button>${endButton('ОК','data-address-confirm')}</div></dialog>`;
 const home=`<h2>Добро пожаловать!</h2><div class="crm-panel"><h3>Моя мотивация</h3><div class="crm-tabs"><span class="crm-active">Схема 1</span><span>Схема 2</span></div><div class="crm-grid"><label>Отчётный период<input value="Декабрь 2026" readonly></label><label>Ответственный<input value="Учебный оператор" readonly></label></div></div>`;
 const orders=`<div class="crm-panel"><h3>Поиск</h3><div class="crm-grid"><label>Критерий<input value="Лицевой счёт" readonly></label><label>Значение<input placeholder="Лицевой счёт" readonly></label><label>Статус<input value="Все" readonly></label></div></div><div class="crm-panel"><h3>Заказы</h3>${orderTable(true)}</div>`;
 const accountView=`<h2>Карточка клиента</h2><div class="crm-workspace"><div class="crm-panel"><h3>ТОО «Учебный клиент»</h3><p>Лицевой счёт ${account}</p></div><div class="crm-panel"><div class="crm-tabs"><span class="crm-active" data-account-tab>Лицевые счета</span><span>Адреса коммуникации</span><button type="button" data-account-orders>Заказы</button></div><div data-account-summary>${orderTable()}</div><div data-account-order-list hidden><div class="crm-actions">${endButton('Новый заказ','data-next')}</div>${orderTable()}</div></div></div>`;
 const offer=`<h2>Выберите продуктовое предложение</h2><div class="crm-panel"><div class="crm-grid"><label>Лицевой счёт<input value="${account} · ТОО «Учебный клиент»" readonly></label><div class="crm-pair"><label>Адрес подключения<input name="connection" readonly></label><button type="button" data-open="address" aria-label="Выбрать адрес подключения" disabled>...</button></div></div>
  <div class="crm-tabs"><span class="crm-active" data-recommend>Рекомендации</span><span>Пакетные предложения</span><button type="button" data-simple>Простые предложения</button></div>
  <div data-catalog hidden><div class="crm-tabs"><span class="crm-active">Стандартный</span></div><div class="crm-scroll"><table><thead><tr><th>Выбор</th><th>Продуктовое предложение</th><th>Срок действия</th><th></th></tr></thead><tbody>
  <tr><td colspan="2"><label><input type="radio" name="offer" value="top" disabled>${product}</label></td><td>Неконтрактный</td><td><button type="button" disabled>Проверка ТВ</button></td></tr>
  <tr><td colspan="2"><label><input type="radio" name="offer" value="other" disabled>Аренда last mile без ВОЛС</label></td><td>Неконтрактный</td><td></td></tr></tbody></table></div><div class="crm-actions">${endButton('Перейти к заказу','data-proposal disabled')}</div></div></div>${addressPicker}`;
 const review=`<div class="crm-panel"><h2>Предварительный просмотр заказа</h2><div class="crm-scroll"><table><thead><tr><th>Наименование</th><th>Мин. кол-во</th><th>Макс. кол-во</th></tr></thead><tbody><tr><td><label><input type="radio" name="variant">1001 · ${product}</label></td><td>1</td><td>1</td></tr></tbody></table></div><div class="crm-actions">${endButton('Далее','data-variant disabled')}</div></div>`;
 const details=`<div class="crm-dialog-bar"><div><h2>Заказ № 100001</h2><span class="crm-muted">Статус заказа: Новый</span></div>${endButton('Передать в обработку','data-process')}</div>
  <div class="crm-tabs"><span class="crm-active">Основная информация</span><span>Дополнительные сервисы</span><span>Оборудование</span><span>Этапы</span><span>Файлы</span></div>
  <div class="crm-panel"><h3>Информация о клиенте</h3><div class="crm-grid">
   <label>Лицевой счёт<input value="${account}" readonly></label>
   <div class="crm-pair"><label>Контактный телефон *<input name="contact" readonly></label><button type="button" data-open="contact">Контактный телефон</button></div>
   <label>Дата инсталляции<input type="date" name="date"></label>
   <label>Время инсталляции<select name="time"><option>До обеда</option><option>После обеда</option></select></label>
   <label>Выезд инсталлятора<select name="visit"><option value="">Выберите значение</option><option>Требуется</option><option>Не требуется</option></select></label>
   <label>Причина создания заказа<select name="reason"><option value="">Выберите значение</option><option>Клиентский заказ</option><option>Дебиторская задолженность</option></select></label>
   <div class="crm-pair"><label>Инсталляция дилером<input name="dealer" readonly></label><button type="button" data-open="dealer" aria-label="Выбрать дилера">...</button></div>
   <label>Адрес подключения<input name="orderAddress" readonly></label><label>Кто продал<input value="Учебный оператор" readonly></label>
  </div></div><div class="crm-panel"><h3>Позиции заказа</h3><p>${product}</p></div>
  <dialog data-dialog="dealer" aria-label="Выбор пользователя - дилера"><div class="crm-dialog-bar"><h2>Выбор пользователя - дилера</h2><button type="button" data-close>Закрыть</button></div><div class="crm-filter"><label>Поиск дилера<input name="dealerSearch" placeholder="Введите ФИО дилера"></label><div class="crm-actions"><button type="button" data-search-dealer>Поиск</button></div></div>
   <div class="crm-scroll"><table><thead><tr><th>Выбор</th><th>Логин</th><th>Дилер</th></tr></thead><tbody>
    <tr><td><input type="radio" name="dealerOption" value="Учебный партнёр" aria-label="Учебный партнёр"></td><td>DEMO_PARTNER</td><td>Учебный партнёр</td></tr>
    <tr><td><input type="radio" name="dealerOption" value="Учебный дилер" aria-label="Учебный дилер"></td><td>DEMO_DEALER</td><td>Учебный дилер</td></tr>
   </tbody></table></div><p class="crm-feedback" data-feedback role="status"></p><div class="crm-actions"><button type="button" data-close>Отмена</button>${endButton('ОК','data-choose="dealer"')}</div>
  </dialog>
  <dialog data-dialog="contact" aria-label="Выбор контакта"><div class="crm-dialog-bar"><h2>Выбор контакта</h2><button type="button" data-close>Закрыть</button></div>
   <div class="crm-scroll"><table><thead><tr><th>Тип контакта</th><th>Контактный телефон</th></tr></thead><tbody>
   <tr><td><label><input type="radio" name="contactOption" value="director">1-й Руководитель</label></td><td>+7 (000) 000-00-01</td></tr>
   <tr><td><label><input type="radio" name="contactOption" value="other">Другой контакт</label></td><td>+7 (000) 000-00-02</td></tr></tbody></table></div>
   <p class="crm-feedback" data-feedback role="status"></p>
   <div class="crm-actions"><button type="button" data-close>Отмена</button>${endButton('ОК','data-choose="contact"')}</div>
  </dialog>`;
 const screens={home,orders,account:accountView,offer,review,details};
 if(!Object.hasOwn(screens,screen))return false;
 const panel=document.createElement('section');
 panel.className='crm-work';
 panel.innerHTML=style+`<header><strong>CRM 2.0 · Учебная среда</strong><nav aria-label="Разделы CRM"><span class="${screen==='home'?'crm-active':''}">Главная</span><span>Физ.лица</span><span>Юр.лица</span>${screen==='home'?'<button type="button" data-next>Заказы</button>':'<span class="crm-active">Заказы</span>'}<span>Сделки</span><span>База знаний</span></nav></header><div class="crm-content">${screens[screen]}</div>`;
 parent.append(panel);
 const find=selector=>panel.querySelector(selector);
 const field=name=>find('[name="'+name+'"]');
 const value=name=>field(name)?.value||'';
 if(screen==='details')field('orderAddress').value=typeof address==='string'?address.slice(0,120):'';
 const checked=name=>find('[name="'+name+'"]:checked');
 const setHint=selector=>{panel.querySelector('[data-hint]')?.removeAttribute('data-hint');if(learn)find(selector)?.setAttribute('data-hint','');};
 const addressFields=[
  ['branch',v=>v==='г.Семей','Выберите подразделение «г.Семей».'],
  ['district',Boolean,'Выберите район.'],
  ['townType',v=>v==='Город','Выберите тип населённого пункта «Город».'],
  ['town',Boolean,'Укажите населённый пункт.'],
  ['streetType',v=>v==='Улица','Выберите тип «Улица».'],
  ['street',Boolean,'Укажите улицу.'],
  ['house',v=>/^\d{1,4}$/.test(v)&&Number(v)>0,'Введите номер дома от 1 до 9999.']
 ];
 const updateAddress=()=>{
  let enabled=true;
  const firstInvalid=addressFields.findIndex(([name,valid])=>!valid(value(name)));
  addressFields.forEach(([name,valid])=>{field(name).disabled=!enabled;enabled=enabled&&valid(value(name));});
  field('tariff').value=value('town')&&firstInvalid!==0?'Семей (ГТС)':'';
  setHint(firstInvalid<0?'[data-address-confirm]':'[name="'+addressFields[firstInvalid][0]+'"]');
 };
 let contactType='';
 if(screen==='home'||screen==='orders')setHint('[data-next]');
 if(screen==='account')setHint('[data-account-orders]');
 if(screen==='offer')setHint('[data-simple]');
 if(screen==='review')setHint('[name="variant"]');
 panel.addEventListener('change',event=>{
  const changed=event.target.name;
  if(event.target.closest('[data-dialog="address"]')){
   const i=addressFields.findIndex(([name])=>name===changed);
   if(i>=0&&changed!=='house')for(const [name] of addressFields.slice(i+1))field(name).value='';
   updateAddress();
  }
  if(changed==='offer'){find('[data-proposal]').disabled=false;setHint('[data-proposal]');}
  if(changed==='variant'){find('[data-variant]').disabled=false;setHint('[data-variant]');}
 });
 panel.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button||!panel.contains(button)||button.disabled)return;
  const data=button.dataset;
  const dialog=button.closest('dialog');
  const feedback=dialog?.querySelector('[data-feedback]');
  const showError=message=>{
   if(feedback)feedback.textContent=learn?message:'Неверное действие. Попробуйте ещё раз.';
   wrong(message);
  };
  if('next' in data){next();return;}
  if('close' in data){dialog.close();return;}
  if('accountOrders' in data){
   find('[data-account-summary]').hidden=true;
   find('[data-account-order-list]').hidden=false;
   find('[data-account-tab]').classList.remove('crm-active');
   button.classList.add('crm-active');
   setHint('[data-next]');
   return;
  }
  if('simple' in data){
   find('[data-catalog]').hidden=false;
   find('[data-recommend]').classList.remove('crm-active');
   button.classList.add('crm-active');
   find('[data-open="address"]').disabled=false;
   setHint('[data-open="address"]');
   return;
  }
  if('open' in data){
   find('[data-dialog="'+data.open+'"]').showModal();
   if(data.open==='address')updateAddress();
   return;
  }
  if('addressConfirm' in data){
   const missing=addressFields.find(([name,valid])=>!valid(value(name)));
   if(missing){showError(missing[2]);return;}
   feedback.textContent='';
   field('connection').value=`г.Семей, ул. ${value('street')}, д. ${value('house')}`;
   panel.querySelectorAll('[name="offer"]').forEach(input=>{input.disabled=false;});
   dialog.close();setHint('[name="offer"][value="top"]');return;
  }
  if('proposal' in data){
   if(checked('offer')?.value!=='top'){wrong('Выберите верхнее продуктовое предложение.');return;}
   next(value('connection'));return;
  }
  if('variant' in data){next();return;}
  if('searchDealer' in data){
   const term=value('dealerSearch').trim().toLowerCase();
   dialog.querySelectorAll('tbody tr').forEach(row=>{row.hidden=!row.textContent.toLowerCase().includes(term);});
   return;
  }
  if('choose' in data){
   if(data.choose==='dealer'){
    if(!checked('dealerOption')){showError('Выберите дилера.');return;}
    field('dealer').value=checked('dealerOption').value;
   }else{
    if(!checked('contactOption')){showError('Выберите контакт.');return;}
    contactType=checked('contactOption').value;
    field('contact').value=contactType==='director'?'+7 (000) 000-00-01':'+7 (000) 000-00-02';
   }
   feedback.textContent='';
   dialog.close();return;
  }
  if('process' in data){
   const date=value('date').trim();
   const checks=[
    [date==='2026-12-10','Укажите дату инсталляции 10.12.2026.'],
    [value('time')==='До обеда','Выберите время «До обеда».'],
    [value('visit')==='Требуется','Укажите, что выезд инсталлятора требуется.'],
    [value('reason')==='Клиентский заказ','Выберите причину «Клиентский заказ».'],
    [value('dealer'),'Выберите любого дилера из учебного списка.'],
    [contactType==='director','Выберите контакт «1-й Руководитель».']
   ];
   const failed=checks.find(([valid])=>!valid);
   if(failed){wrong(failed[1]);return;}
   next();
  }
 });
 return true;
}
root.ScenaCRM={mountCRM};
})(typeof window!=='undefined'?window:globalThis);
