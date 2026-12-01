/* Self-contained HTML for the offline simulator. Values are fictional. */
(function(root){
'use strict';
const legacyStreets={
 '1 АВТОДРОМНАЯ':'Абая Кунанбаева',
 '1 ВОДНАЯ':'Кабанбай батыра',
 '1 ДАЧИ':'Шугаева',
 '1 ДЕКАБРЯ':'Джангильдина',
 '1 ЖОЛОМАНОВКА':'Болата Турлыханова'
};
const addressStreets=Object.values(legacyStreets);
const productNumbers=['000001','000002','000003'];
const contactRows=[['1-й Руководитель','Руководитель Учебный','director-1'],['1-й Руководитель','Контакт Учебный','director-2'],['Системный','Системный контакт','system'],['Не определено','Дополнительный контакт','other'],['1-й Руководитель','Учебный Руководитель','director-3']];
const amendmentCatalog={
 removalReasons:[
  '308.IDTV/переоформление','406.IDPhone/замена тех. данных/переоформление','512.IDNet/расформирование/переоформление',
  '213.Mgl/расформирование услуги','607.Каб.TV/расформирование/переоформление','Переход в/с ДКБ/РДТ',
  'Переход в/с централизованный(-ого) договор(а)','Переоформление (с ТОО на ИП)','Выезд арендаторов',
  'Истечение срока договора /расторжения договора по гос. закупу','Неудовлетворительное качество обслуживания',
  'Временное снижение потребности в услугах','Высокая стоимость услуги','Переоформление','Переключение на другую технологию',
  'Перенос услуг','Переезд (отсутствует техническая возможность переноса услуг по новому адресу)',
  'Дебиторская задолженность','Нет потребности','Переход к стороннему оператору','Неудовлетворительное качество услуг',
  'Закрытие офиса/ликвидация компании'
 ],
 cancellationServices:[
  'Снятие параллельного телефона','Снятие услуги по инициативе ГТС','Замена номера по просьбе абонента ГТС',
  '999Установка и замена телефонной розетки','999Замена телефонной линии вне дома','Установка услуги по инициативе ГТС'
 ],
 replacementPackages:[
  "2026 KASIPKER Bailanysta iD Phone",
  "Kazakhtelecom LTE SOHO Light",
  "NOMAD Bailanysta",
  "NOMAD Bari bar",
  "ВЦИ Nomad bari bar OZGE_pr",
  "ВЦИ Small Business LTE Soyle_pr",
  "*01.26 2025 SERIKTES NOMAD Bailanysta",
  "*09.24 Областной IP VPN (расчетный)",
  "2025 SERIKTES Bailanysta 100 ID Phone",
  "2025 SERIKTES Bailanysta 100 OTA",
  "2025 SERIKTES Bailanysta 100 УН",
  "2025 SERIKTES Qorganysta",
  "2026 Bastau Call 50",
  "2026 Bastau Cam 100",
  "2026 Bastau Cam 50",
  "2026 KASIPKER Bailanysta ОТА",
  "2026 KASIPKER Bailanysta УН",
  "2026 KASIPKER Bari bar УН/iD Phone",
  "2026 KASIPKER Bari bar УН/ОТА",
  "2026 KASIPKER Bari bar УН/УН",
  "2026 KASIPKER Qorganysta",
  "2026 Kasipker Qorganysta 5G MTC",
  "2026 Qauipsiz ShymSafe (+ Аренда камеры Itall sm)",
  "2026 SENIM Halyk",
  "2026 ВЦИ SERIKTES Bailanysta УН/ID Phone",
  "2026 ВЦИ SERIKTES Bailanysta УН/ОТА",
  "2026 ВЦИ SERIKTES Bailanysta УН/УН",
  "2026 ВЦИ SERIKTES Qorganysta",
  "2026 Видеонаблюдение для ПВЗ WB",
  "B2B Wi-Fi Public по LTE",
  "B2B Wi-Fi Target",
  "B2B Wi-Fi Target Bank",
  "B2B АТВ Стандарт для ИП",
  "B2B временное отключение iDTV",
  "B2B временное отключение видеонаблюдение (ИП)",
  "Colocation",
  "Corporate Colocation_поюнитно",
  "Corporate Colocation_стойка/шкаф",
  "Dedicated",
  "Diplomat 1 iD Phone",
  "Halyk_доп.пакет(ТЕСТ)",
  "ID TV Business Hall пакет",
  "ID TV Business Small пакет",
  "ID TV Online Business пакет",
  "ISDN BRI (2B+D)",
  "ISDN PRI (30B+D) unlim",
  "KASIPKER Bailanysta iD Phone",
  "KASIPKER Bailanysta ОТА",
  "KASIPKER Bailanysta УН",
  "Kazakhtelecom LTE SOHO",
  "Kazakhtelecom LTE SOHO Advanced",
  "Kazakhtelecom LTE SOHO Advanced Light",
  "Kazakhtelecom LTE SOHO Advanced iD Phone",
  "Kazakhtelecom LTE SOHO Advanced iD Phone Light",
  "Kazakhtelecom LTE SOHO Base iD Phone",
  "Kazakhtelecom LTE SOHO Light iD Phone",
  "Kazakhtelecom LTE Small Business",
  "Kazakhtelecom LTE Small Business iD Phone",
  "Meet Me Conferencing",
  "NOMAD Qorganysta",
  "QORGAU 360",
  "Rent a Rack Аренда стойки до 2-х лет",
  "Rent a Rack Аренда стойки от 2 до 3 лет",
  "Rent a Rack Аренда стойки свыше 3 лет",
  "Rent a Rack Аренда стойки/шкафа",
  "SERIKTES Bailanysta 30/14 OTA",
  "SERIKTES Bailanysta 30/14 iD Phone",
  "SERIKTES Bailanysta 30/14 УН",
  "TV plus Business (c STB)",
  "TV plus Business (без STB)",
  "TV plus Business Hall (c STB)",
  "TV plus Business Hall (без STB)",
  "TV plus Business Home (c STB)",
  "TV plus Business Home (без STB)",
  "TV plus Business Personal (c STB)",
  "TV plus Business Personal (без STB)",
  "TV plus Business Small (c STB)",
  "TV plus Business Small (без STB)",
  "TV plus Служебный (IPTV) пакет",
  "TV plus Служебный (OTT) пакет",
  "Trunk",
  "Trunk Special+",
  "Uzilissiz ОВН Платформа (ВЛ/Ethernet)",
  "iD Phone",
  "iD Phone для ИП",
  "Аренда кабельной канализации 1 км",
  "Аренда одного места на телефонной опоре",
  "Аренда прямого провода",
  "Безопасное онлайн видеонаблюдение для бизнеса (ИП)",
  "Видеоаналитика на движимых объектах (LTE)",
  "Видеонаблюдение для бизнеса вне пакета от 1 камеры",
  "Видеонаблюдение для бизнеса вне пакета_new",
  "Виртуальный call-center SDP (расчетный)",
  "Виртуальный дата центр (VDC)",
  "Виртуальный номер SDP",
  "Виртуальный номер SIP",
  "Городской Eth IP VPN (расчетный)",
  "Городской IP VPN (расчетный)",
  "ДИС Предоставление права пользования лицензиями",
  "Международный IP VPN (расчетный)",
  "ОВН платформа без ИИ",
  "ОВН платформа с ИИ",
  "Онлайн-доступ к камерам видеонаблюдения",
  "Онлайн-доступ к камерам видеонаблюдения 30",
  "Поток Е1",
  "Республиканский IP VPN (расчетный)",
  "Телефон FXS",
  "Техобслуживание кабеля, за 1 км",
  "Универсальный номер - BASTAU",
  "Универсальный номер - KEN",
  "Универсальный номер - ORTA",
  "Универсальный номер - OZGE",
  "Универсальный номер - SOYLE",
  "Услуги мобильной связи ID Phone Mobile Базовый",
  "Услуги мобильной связи ID Phone Mobile Премиум",
  "Услуги мобильной связи ID Phone Mobile Стандарт",
  "Услуги мобильной связи ID Phone Mobile VIP"
 ],
 payers:['Учебный Плательщик А','Учебный Плательщик Б','Учебный Плательщик В'],
 trunk:['ТЕСТ Номер Trunk для миграции','Номер Trunk'],
 services:[
  '*01.25 ALL Абонплата за серийный номер','ALL ДВО Абонплата CLIP','ALL ДВО Абонплата CLIR',
  'ALL ДВО Абонплата временный запрет входящей связи','ALL ДВО Абонплата временный запрет исходящей связи',
  'ALL ДВО Абонплата выявление номера телефона вызывающего абонента','ALL ДВО Абонплата конференц-связь',
  'ALL ДВО Абонплата наведение справки во время разговора','ALL ДВО Абонплата обслуживание с ограничениями',
  'ALL ДВО Абонплата ожидающий вызов','ALL ДВО Абонплата переадресация входящего вызова',
  'ALL ДВО Абонплата переадресация входящего вызова при занятости',
  'ALL ДВО Абонплата переадресация входящего вызова при не ответе','ALL ДВО Абонплата побудка «будильник»',
  'ALL ДВО Абонплата повторный вызов без набора номера','ALL ДВО Абонплата прямая горячая линия',
  'ALL ДВО Абонплата сокращенный набор номера','ALL ДВО Абонплата трех-пяти шестисторонняя связь',
  'ALL ДВО Абонплата уведомление о поступлении нового вызова','ALL Не давать справку на 11801',
  'ALL Отказ от заказной службы','ALL Отказ от услуг платной справки',
  'ALL Отключение от МГ (8)','ALL Отключение от МН (10)',
  'ALL Покилометровая плата для устройств с аппаратурой уплотнения СТС','ALL Покилометровая плата основное устройство'
 ],
 once:[
  'B2B Вызов специалиста','Замена номера по просьбе абонента ГТС',
  'Исключение номера телефона абонента из списка СИС ГТС','Организация серийного номера, за каждую линию',
  'Отказ от услуг СИС','Отключение МГ (8)','Отключение МН (10)',
  'Плата за временное подключение к тел сети проводного доступа','Плата за временное подключение к тел. сети WLL CDMA',
  'Подключение к охранной сигнализации','Подключение к телефонной сети',
  'Предоставление золотого абонентского номера, ТП1','Предоставление золотого абонентского номера, ТП2',
  'Предоставление золотого абонентского номера, ТП3','Предоставление золотого абонентского номера, ТП4',
  'Работы по настройке оборудования (ПК,ноутбук,смартТВ и т.д.)',
  'Работы по переносу услуг в другое здание по воздушному вводу','Работы по переносу услуг в другое здание по кабельному вводу',
  'Работы по переносу услуг в одном кабинете/здании/офисе','Работы по установке и переустановке параллельного телефона',
  'Установка телефона WLL CDMA','Установка телефона Wi Max'
 ]
};
amendmentCatalog.changeProducts=[...amendmentCatalog.once,...amendmentCatalog.services];
function migrateStreetRules(step){
 for(const rules of [step.crmRules,step.examCrmRules]){
  if(typeof rules?.street!=='string')continue;
  const replacement=legacyStreets[rules.street.trim().toUpperCase()];
  if(replacement)rules.street=replacement;
 }
 for(const key of ['instruction','examInstruction']){
  if(typeof step[key]!=='string')continue;
  for(const [previous,current] of Object.entries(legacyStreets)){
   step[key]=step[key].replace(new RegExp(previous,'gi'),current);
  }
 }
}
function mountCRM(parent,screen,{next=()=>{},wrong=()=>{},advance=()=>{},learn=false,address="",rules={},amendment={}}={},streets=addressStreets,numbers=productNumbers,contacts=contactRows,catalog=amendmentCatalog){
 const changeEditing=screen==='change-order';
 const changeStage=changeEditing||screen==='change-submit';
 const savedChange=amendment?.offerChange;
 const replaceEditing=screen==='replace-order';
 const replaceStage=replaceEditing||screen==='replace-submit';
 const removalEditing=screen==='remove-order';
 const removalStage=removalEditing||screen==='remove-submit';
 const savedRemoval=amendment?.removal;
 const replaceCatalog=screen==='replace-offer'||screen==='replace-review';
 const savedReplacement=amendment?.replacement;
 const previousOffer='B2B Wi-Fi SOHO';
 const replacementOffer='Kazakhtelecom LTE SOHO Light';
 const targetPackage='package-'+catalog.replacementPackages.indexOf(replacementOffer);
 const replacementProducts=[
  ['*10.23 iD Net Business 1','8200001'],
  ['Wi-Fi SOHO','306001'],['Wi-Fi SOHO','306002'],['Wi-Fi SOHO','306003'],
  ['Телефон для бизнеса',''],['4G Интернет для бизнеса','']
 ];
 const account='90000001';
 const client='ИП УЧЕБНЫЙ КЛИЕНТ';
 const user='DEMO_OPERATOR';
 const product='*01.17 iD Net Small Business FTTx';
 const products=[product,'*04.20 Аренда last mile без ВОЛС 192 - 2048Кбит/с','*05.23 Authority Standard-2 ADSL','*05.23 Authority Standard-2а ADSL','*05.23 iD Net Authority Standard-2','*10.23 iD Net Business 1 FTTH'];
 const style=`<style>
 .crm-work .crm-tabs>[data-replace-tab][aria-selected="true"]{background:#eaf2fc;border-top-color:var(--crm-blue);font-weight:700;color:#245a96}
 .crm-work .crm-replacement-remove{background:#fd9191}.crm-work .crm-replacement-install{background:rgba(23,183,65,.25)}
 .crm-work{--crm-blue:#2e69b8;--crm-ink:#333;--crm-border:#d6dfe6;box-sizing:border-box;width:100%;min-width:0;min-height:0;flex:1;overflow:auto;position:relative;background:#f6f6f6;color:var(--crm-ink);font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,sans-serif;border:1px solid #dedede;container-type:inline-size}
 .crm-work *{box-sizing:border-box}.crm-work h2,.crm-work h3,.crm-work p{margin:0}.crm-work h2{font-size:23px;font-weight:400;color:#202020}.crm-work h3{font-size:19px;font-weight:400;color:#202020}.crm-work a,.crm-work .crm-link,.crm-work .crm-tabs>span{color:#245a96}
 .crm-work header{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:45px;border-bottom:1px solid #d9d9d9;background:#f6f6f6;padding:0 9px}.crm-work nav,.crm-work .crm-header-right{display:flex;align-items:center;white-space:nowrap;gap:8px}.crm-work nav button{background:none;border:0;border-radius:0;padding:0 11px;height:38px;gap:9px;display:inline-flex;align-items:center;color:#333}.crm-work nav .crm-current{border-bottom:3px solid #2e69b8;color:#245a96}.crm-work .crm-icon{font:21px/1 Arial,sans-serif;color:inherit}.crm-work .crm-nav-icon{width:22px;height:22px;flex:none;fill:currentColor}.crm-work .crm-header-right .crm-nav-icon{width:20px;height:20px;fill:#82868a}.crm-work :is(input,select)[tabindex="-1"]{pointer-events:none}.crm-work .crm-badge{display:inline-grid;place-items:center;background:#f7ca50;border-radius:20px;width:25px;height:21px;font-weight:700;color:#191919}
 .crm-work .crm-content{padding:10px;min-width:0}.crm-work .crm-slab{padding:13px;background:#fff;border:1px solid #ddd}.crm-work .crm-scroll{overflow:auto}.crm-work .crm-rule{border-bottom:1px solid #d9d9d9;margin-bottom:10px;padding:0 0 8px}.crm-work .crm-layout-line{display:flex;justify-content:space-between;align-items:center;gap:6px}.crm-work .crm-fields-line{display:flex;align-items:center;gap:4px}.crm-work .crm-fields-line>*{min-width:0}.crm-work .crm-fields-line input{flex:1}.crm-work .crm-actions{display:flex;gap:5px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px}.crm-work .crm-inline-actions{display:flex;gap:5px;flex-wrap:wrap}
 .crm-work button{font:inherit;line-height:1.25;color:#151515;background:linear-gradient(#f4f6f8,#dce2e7);border:1px solid #c5ced5;border-radius:2px;min-height:32px;padding:5px 12px;white-space:nowrap;cursor:pointer}.crm-work button[aria-disabled=true],.crm-work button:disabled{cursor:default}.crm-work button:disabled{opacity:.42}.crm-work .crm-primary{background:linear-gradient(#3e9141,#2e6e35);color:white;border-color:#408344}.crm-work .crm-blue{background:linear-gradient(#397ece,#255da9);color:#fff;border-color:#346db4}.crm-work .crm-red{background:linear-gradient(#cf3528,#a2231b);color:#fff;border-color:#b92e25}.crm-work .crm-link{background:none;border:0;padding:0;white-space:normal;text-align:left;font-weight:700}.crm-work .crm-square{width:32px;padding:0}.crm-work .crm-quiet{border:0;background:none;color:#808489;padding:0 5px}.crm-work .crm-muted{color:#64676a}
 .crm-work input,.crm-work select,.crm-work textarea{font:inherit;color:#252525;min-width:0;max-width:100%}.crm-work input:not([type=radio],[type=checkbox]),.crm-work select,.crm-work textarea{height:32px;width:100%;padding:5px 6px;border:1px solid #d8e0e5;border-radius:1px;background:#fbfcfd}.crm-work textarea{min-height:49px}.crm-work input:disabled,.crm-work input[readonly],.crm-work select:disabled,.crm-work textarea:disabled{background:#eee;color:#85888b;border-color:#e5e7e9}.crm-work [data-value-only]{color:#303030;background:#fbfcfd}.crm-work input[type=radio],.crm-work input[type=checkbox]{accent-color:#2e69b8;margin:0 4px;width:15px;height:15px}.crm-work select{appearance:none;padding-right:22px;background-image:linear-gradient(45deg,transparent 50%,#84898d 50%),linear-gradient(135deg,#84898d 50%,transparent 50%);background-position:calc(100% - 13px) center,calc(100% - 9px) center;background-size:4px 5px;background-repeat:no-repeat}.crm-work select:invalid{font-weight:700;font-style:italic;color:#d74b43}.crm-work ::placeholder{color:#70757a;font-style:italic}.crm-work label{font-weight:400;color:#555}.crm-work label:has([type=radio]){display:inline-flex;gap:4px;align-items:center;color:inherit}.crm-work :focus-visible{outline:2px solid #3062ae;outline-offset:0}.crm-work [data-hint]{box-shadow:0 0 0 2px #4489cf4d}
 .crm-work .crm-tabs{display:flex;align-items:stretch;gap:1px;overflow:auto;white-space:nowrap;border-bottom:1px solid #dedede;margin-top:7px}.crm-work .crm-tabs>span,.crm-work .crm-tabs>button{border:1px solid transparent;border-top:3px solid transparent;border-radius:0;background:none;padding:8px 12px;min-height:36px;color:#245a96;font-weight:400}.crm-work .crm-tabs>.crm-current{border-top-color:#2e69b8;border-inline-color:#d8d8d8;background:#fff;color:#245a96}.crm-work .crm-tabs>.crm-muted{color:#8b8b8b}
 .crm-work table{width:100%;border-collapse:collapse;color:#232323;font-size:14px}.crm-work th{font-weight:700;text-align:left;color:#202020}.crm-work td,.crm-work th{border-bottom:1px solid #e5e5e5;padding:8px 12px}.crm-work td{line-height:1.18}.crm-work tr:has(:checked){background:#e7effb}.crm-work .crm-table-row{cursor:pointer}.crm-work .crm-order-table tbody tr{height:50px}.crm-work .crm-order-table td:nth-child(3),.crm-work .crm-order-table td:nth-child(6){background:#f3f3f3}.crm-work .crm-pages{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-height:39px;padding:5px;color:#585858}.crm-work .crm-pages input{width:33px;height:27px;text-align:center}.crm-work .crm-pages button{background:none;min-height:26px;padding:2px 5px;border-color:transparent;color:#2b5e95}.crm-work .crm-pages .crm-page-current{border-color:#777}
 .crm-work .crm-order-search{padding:16px 0 24px}.crm-work .crm-searchline{display:grid;grid-template-columns:2fr 1.8fr 1fr 2fr auto auto;gap:4px;align-items:center;max-width:1130px}.crm-work .crm-account-search{grid-template-columns:minmax(140px,280px) minmax(120px,252px) auto auto;justify-content:start}.crm-work .crm-switch{display:inline-block;width:50px;height:31px;margin-left:8px;vertical-align:middle;border:1px solid #ddd;border-radius:18px;background:linear-gradient(90deg,#fafbfc 55%,#f3f4f6 55%);box-shadow:inset 0 0 1px #b9bdc3}.crm-work .crm-switch:before{content:"";display:block;width:29px;height:29px;border:1px solid #bdc4ca;border-radius:100%;background:#fafbfc}
 .crm-work .crm-client{position:relative;padding:28px 26px 28px 62px;min-height:236px;border:10px solid #edecf5;border-radius:16px;background:white}.crm-work .crm-client h3{font-size:16px;font-weight:600}.crm-work .crm-client p{margin-top:20px}.crm-work .crm-client-actions{position:absolute;top:20px;right:21px;display:grid;justify-items:end;gap:1px}.crm-work .crm-client-actions button{background:white;border-color:#315d98;color:#315d98}.crm-work .crm-client-back{position:absolute;left:23px;top:25px;font-size:25px}.crm-work .crm-account-empty{min-height:171px}.crm-work .crm-account-pane{min-height:46px;padding:10px}
 .crm-work .crm-home-top{padding:17px 9px 20px}.crm-work .crm-home-motivation{margin:14px 9px}.crm-work .crm-home-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.crm-work .crm-home-stats{display:grid;grid-template-columns:57% 43%;align-items:center;gap:10px 6px;padding:0 15px}.crm-work .crm-home-stats>label{text-align:right}.crm-work .crm-chart{height:132px;max-width:355px;margin:10px 42px;background:repeating-linear-gradient(90deg,#e8e8e8 0 1px,transparent 1px calc(100% / 6));border-left:1px solid #aaa;position:relative}.crm-work .crm-chart small{position:absolute;right:0;bottom:-18px;left:0;white-space:pre;display:flex;justify-content:space-between}.crm-work .crm-legend{font-size:12px;margin:0 3px}
 .crm-work .crm-order-title{border-bottom:1px solid #d9d9d9;min-height:44px;padding-bottom:10px}.crm-work .crm-order-title strong{font-size:27px;color:#275a94;margin-left:43px}.crm-work .crm-order-meta{display:grid;grid-template-columns:18% 15% 33% 34%;align-items:center;min-height:94px;border-bottom:1px solid #ddd;padding:7px 0}.crm-work .crm-order-meta h2{font-weight:750;line-height:1.19}.crm-work .crm-order-meta dl,.crm-work .crm-order-meta dd{margin:0}.crm-work .crm-order-meta .crm-info{display:grid;grid-template-columns:113px minmax(0,1fr);gap:12px;align-items:start;margin:0 8px}.crm-work .crm-order-meta .crm-info dt{color:#555;text-align:right}.crm-work .crm-order-meta .crm-info dd{color:#245a96;font-weight:700;padding:9px 2px}
 .crm-work .crm-form-block{background:#fff;border:1px solid #ddd;border-top:0;padding:12px}.crm-work .crm-form-block h2{font-size:23px}.crm-work .crm-form-header{margin:4px 0 14px}.crm-work .crm-form-header .crm-toggle{margin-right:4px;color:#8b8f94}.crm-work .crm-columns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.crm-work .crm-column{display:flex;flex-direction:column;gap:9px;min-width:0}.crm-work .crm-formrow{display:grid;grid-template-columns:minmax(95px,33%) minmax(0,1fr);align-items:start;gap:6px;min-height:32px}.crm-work .crm-formrow>label{text-align:right;padding-top:5px;line-height:1.5}.crm-work .crm-formrow>.crm-fields-line{min-width:0}.crm-work .crm-formrow input[type=checkbox]{margin-top:7px}.crm-work .crm-positions{margin-top:14px}.crm-work .crm-positions b.crm-icon{display:inline-block;color:white;background:#2f773a;padding:1px 9px}.crm-work .crm-positions td{white-space:nowrap}.crm-work .crm-position-menu{display:flex;gap:3px}.crm-work .crm-position-menu button{min-width:30px;padding:4px}
 .crm-work dialog{box-sizing:border-box;padding:0;outline:0;color:#252525;background:#f7f7f7;border:1px solid #adb4b8;border-radius:0;box-shadow:0 2px 12px #0005;width:min(800px,calc(100% - 24px));max-height:var(--crm-dialog-space,calc(100% - 30px));overflow:auto}.crm-work dialog[open]:not(.crm-editor-modal){position:fixed;inset-block:var(--crm-dialog-top,8px) var(--crm-dialog-bottom,8px);margin:auto}.crm-work dialog::backdrop{background:#32323270}.crm-work dialog.crm-light::backdrop{background:#7772}.crm-work dialog[open].crm-editor-modal{position:relative;inset:auto;max-height:none;margin:8px auto}.crm-work .crm-dialog-title{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px 12px;min-height:48px;background:#eee;border-bottom:1px solid #cdd0d2}.crm-work .crm-dialog-title h2{font-size:20px}.crm-work .crm-dialog-title .crm-quiet{font-size:19px}.crm-work .crm-dialog-body{padding:12px}.crm-work .crm-offer-dialog{width:min(819px,calc(100% - 22px))}.crm-work .crm-address-dialog{width:min(504px,calc(100% - 24px))}.crm-work .crm-address-dialog .crm-formrow{grid-template-columns:32% 64%;gap:6px;margin-bottom:8px}.crm-work .crm-address-dialog .crm-short{max-width:245px}.crm-work .crm-address-dialog .crm-fields-line :first-child{flex:0 0 31%}.crm-work .crm-review-dialog{width:min(1096px,calc(100% - 22px));min-height:min(299px,var(--crm-dialog-space,299px))}.crm-work .crm-review-dialog .crm-dialog-body{display:flex;flex-direction:column;justify-content:space-between;min-height:248px}.crm-work .crm-catalog-search{display:grid;grid-template-columns:auto minmax(100px,1fr) auto auto;gap:4px;align-items:center;margin-bottom:14px}.crm-work .crm-catalog-search>span{color:#245a96;padding:14px;border-left:3px solid #3069b6}.crm-work .crm-offer-table td{height:48px}.crm-work .crm-offer-table .crm-link{font-weight:400;color:#222}.crm-work .crm-offer-table [aria-pressed=true]{color:#245a96}.crm-work .crm-offer-table tr:has([aria-pressed=true]){background:#f7f8e9}.crm-work .crm-review-row{background:#d2e8d2}.crm-work .crm-modal-results{background:white}.crm-work .crm-dealer-dialog{min-height:min(600px,var(--crm-dialog-space,calc(100% - 30px)))}.crm-work .crm-dealer-dialog .crm-dialog-body{display:flex;flex-direction:column;min-height:535px}.crm-work .crm-dealer-dialog .crm-actions{margin-top:auto}.crm-work .crm-contact-dialog .crm-dialog-body{min-height:395px;display:flex;flex-direction:column}.crm-work .crm-contact-dialog .crm-actions{margin-top:auto}.crm-work .crm-contact-dialog th{background:#edf0f4}.crm-work .crm-contact-dialog td,.crm-work .crm-contact-dialog th{border:1px solid #e3e6e9}.crm-work .crm-feedback{color:#a02f25;padding:4px 0}
 .crm-work .crm-calendar-anchor{position:relative;display:flex;align-items:center;flex:1;min-width:0}.crm-work .crm-calendar-anchor>input{padding-right:28px}.crm-work .crm-calendar-anchor>button{position:absolute;right:2px;top:0;width:26px;padding:0}.crm-work .crm-calendar{position:absolute;left:0;top:100%;z-index:4;width:276px;max-width:74vw;background:white;border:1px solid #bbb;box-shadow:0 2px 5px #0004;padding:8px 13px}.crm-work .crm-calendar.crm-calendar-up{bottom:100%;top:auto}.crm-work .crm-calendar-head{display:flex;justify-content:space-between;align-items:center;color:#245a96;font-size:18px}.crm-work .crm-calendar-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;text-align:center;align-items:center;margin-top:8px}.crm-work .crm-calendar-grid span{color:#737373}.crm-work .crm-calendar button{min-height:32px;padding:2px;border:0;background:none;color:#245a96}.crm-work .crm-calendar button[aria-current=date]{background:#2e69b8;color:white;border-radius:50%}.crm-work .crm-calendar-today{display:block;margin:5px auto;font-size:16px}
 .crm-work .crm-address-dialog .crm-dialog-title{min-height:42px;padding:5px 10px;flex:none}
 .crm-work dialog[data-dialog="replace-offer"]{width:min(1000px,calc(100% - 22px))}
 .crm-work [data-replacement-content]{zoom:.9}
 .crm-work .crm-address-dialog .crm-dialog-body{padding:9px 10px}
 .crm-work .crm-address-dialog .crm-formrow{grid-template-columns:34% minmax(0,1fr);gap:5px;margin-bottom:6px;min-height:28px}
 .crm-work .crm-address-dialog .crm-formrow:last-child{margin-bottom:0}
 .crm-work .crm-address-dialog .crm-formrow>label{font-size:13px;line-height:1.25}
 .crm-work .crm-address-dialog :is(input,select){height:28px;padding-block:3px;font-size:13px}
 .crm-work .crm-address-dialog .crm-actions{margin-top:8px}
 .crm-work .crm-address-dialog .crm-actions button{min-height:29px}
 .crm-work .crm-feedback{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);padding:0;white-space:nowrap}
 .crm-work .crm-account-list{padding:15px 15px 6px}
 .crm-work .crm-account-segments{display:inline-flex;border:1px solid #e7e9ee;border-radius:8px;overflow:hidden}
 .crm-work .crm-account-list button{min-height:35px;background:#fff;border:1px solid #e1e5ed;border-radius:8px;color:#465d80}
 .crm-work .crm-account-segments button{border:0;border-radius:0;padding-inline:16px}
 .crm-work .crm-account-segments .crm-account-segment-current{background:#dfe6f6;color:#345583}
 .crm-work .crm-account-filters,.crm-work .crm-account-filter-inputs{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
 .crm-work .crm-account-filters{justify-content:space-between;gap:12px;margin:22px 0 24px}
 .crm-work .crm-account-filter-inputs{gap:16px}
 .crm-work .crm-account-filter-inputs :is(input,select){width:200px;height:40px;border-radius:8px}
 .crm-work .crm-account-table{width:2169px;table-layout:fixed;border:1px solid #dce0e7}
 .crm-work .crm-account-table th{height:34px;background:#4372bc;color:#fff;font-weight:400;padding:6px 15px;white-space:nowrap}
 .crm-work .crm-account-table td{height:56px;padding:7px 15px;line-height:1.45}
 .crm-work .crm-account-table .crm-account-archived td{color:#b62525}
 .crm-work .crm-account-pages{display:flex;align-items:center;justify-content:flex-end;gap:10px;min-height:42px;padding-top:6px;color:#545e6e;font-size:13px}
 .crm-work [hidden]{display:none!important}
 @container(max-width:940px){.crm-work .crm-columns{grid-template-columns:repeat(3,minmax(238px,1fr));overflow-x:auto}.crm-work .crm-formrow{grid-template-columns:minmax(78px,35%) minmax(0,1fr)}.crm-work .crm-order-meta{grid-template-columns:18% 16% 33% 33%}.crm-work .crm-order-meta .crm-info{grid-template-columns:72px minmax(0,1fr)}.crm-work nav{gap:2px}.crm-work nav button{padding-inline:5px}}
 @container(max-width:650px){.crm-work header{overflow:auto}.crm-work .crm-order-title{flex-wrap:wrap}.crm-work .crm-order-title strong{margin-left:5px;font-size:22px}.crm-work .crm-order-meta{min-width:650px}.crm-work .crm-home-grid{grid-template-columns:1fr}.crm-work .crm-searchline{grid-template-columns:1fr 1fr}.crm-work .crm-client-actions{position:static}.crm-work .crm-client{padding:16px 35px}}
 .crm-work .crm-amend-tabs{display:flex;flex-wrap:wrap;gap:0}
 .crm-work .crm-amend-tabs button{min-height:38px}
 .crm-work .crm-amend-tab-panel{background:white;border:1px solid #dee5eb;padding:12px}
 .crm-work .crm-amend-table td{height:45px}
 .crm-work .crm-amend-table :is(th,td){border-bottom:1px solid #e2e8ee}
 .crm-work .crm-amend-table tr:has(input:checked){background:#eaf3fb}
 .crm-work .crm-amend-table input[type=checkbox]{width:16px;height:16px;margin:0;accent-color:#245a96}
 .crm-work .crm-amend-table .crm-amend-kind{width:44px;background:#377747;color:white;text-align:center;font-weight:700}
 .crm-work .crm-amend-modal{width:min(760px,calc(100% - 24px))}
 .crm-work .crm-amend-modal .crm-dialog-body{display:flex;flex-direction:column;max-height:min(360px,calc(var(--crm-dialog-space,430px) - 52px))}
 .crm-work .crm-amend-modal .crm-scroll{min-height:0;overflow:auto}
 .crm-work .crm-amend-modal .crm-actions{flex:none}
 .crm-work .crm-amend-modal th{position:sticky;top:0;background:#f7f8fa}
 .crm-work .crm-amend-modal td{height:34px}
 .crm-work .crm-amend-offers td:last-child{white-space:nowrap;padding-inline:6px}
 .crm-work .crm-amend-offers td:first-child{color:#ac302b}
 .crm-work .crm-amend-offers td:nth-child(3){color:#245a96;font-weight:700}
 .crm-work .crm-offer-actions{display:flex;align-items:center;gap:4px;width:max-content}
 .crm-work .crm-offer-actions button{display:grid;place-items:center;width:30px;height:32px;min-height:32px;padding:0;flex:none}
 .crm-work .crm-small-icon{width:17px;height:17px;vertical-align:middle;fill:currentColor}
 .crm-work .crm-position-menu .crm-small-icon{display:block;margin:auto}
 .crm-work .crm-offer-actions svg{width:17px;height:17px;display:block;fill:currentColor}
 .crm-work .crm-offer-actions .crm-offer-trash{width:36px}
 .crm-work .crm-offer-trash svg{width:20px;height:20px}
 .crm-work .crm-offer-menu{color:#707a81}
 .crm-work .crm-offer-actions [aria-disabled=true]:hover{filter:none}
 .crm-work .crm-offer-actions .crm-offer-move:disabled{opacity:.42}
 .crm-work .crm-offer-actions :is(.crm-offer-service,.crm-offer-trash):disabled{background:#eff1f2;border-color:#e0e4e7;color:#aeb7bf;opacity:.62}
 </style>`;
 const demoBtn=(label,classes='',title=label)=>`<button type="button" class="${classes}" aria-disabled="true" tabindex="-1" aria-label="${title}">${label}</button>`;
 const button=(label,attrs,classes='')=>`<button type="button" class="${classes}" ${attrs}>${label}</button>`;
 const choices=(name,items,attrs='')=>`<select name="${name}" ${attrs}>${items.map(([v,label])=>`<option value="${v}">${label}</option>`).join('')}</select>`;
 const choose=(name,items,attrs='')=>choices(name,[['','Выберите значение'],...items.map(label=>[label,label])],'required '+attrs);
 const row=(id,label,control)=>`<div class="crm-formrow"><label for="crm-${id}">${label}</label>${control}</div>`;
 const tabs=(names,active)=>`<div class="crm-tabs">${names.map(name=>`<span${name===active?' class="crm-current"':''}>${name}</span>`).join('')}</div>`;
 const panelTitle=(title,extra='')=>`<div class="crm-dialog-title"><h2>${title}</h2>${extra}${button('×','aria-label="Закрыть" data-close','crm-quiet')}</div>`;
 const pagination=(text='из 1 (1 из 1 элем.)',multi=false)=>`<div class="crm-pages"><span>Страница</span><input aria-label="Страница" value="1" readonly><span>${text}</span><span>│</span>${demoBtn('‹‹','','Первая страница')}${demoBtn('‹','','Предыдущая страница')}${demoBtn('1','crm-page-current','Страница 1')}${multi?demoBtn('2','','Страница 2'):''}${demoBtn('›','','Следующая страница')}${demoBtn('››','','Последняя страница')}</div>`;
 const feedback='<p class="crm-feedback" data-feedback role="alert"></p>';
 const selectionRows=[
  ['100001',account,'Установка','Новый',product,'Город г.Семей Улица 1 АВТОДРОМНАЯ дом 1/'],
  ['100002',account,'Установка','Отменен',product,'Город г.Семей Улица 1 ДАЧИ дом 4/кв. 12'],
  ['100003','90000002','Изменение','Отменен','Телефон ЮЛ','Город г.Курчатов Улица Абая дом 60/кв.'],
  ['100004','90000002','Замена','Отменен','Тариф для бизнеса','Город г.Семей Улица ЧЕЛЮСКИНЦЕВ дом 8/'],
  ['100005','90000002','Снятие','Отменен','Телефон ЮЛ','Город г.Аягоз Улица ЧУБАРТАУСКАЯ дом 11/'],
  ['100006',account,'Установка','Отменен','Colocation','Город г.Семей Улица СПАРТАКА дом 5/кв.'],
  ['100007','90000002','Снятие','Отменен','Телефон ЮЛ','Город г.Курчатов Улица Абая дом 60/кв.'],
  ['100008','90000002','Замена','Отменен','LTE для бизнеса','Город г.Семей Улица ЧЕЛЮСКИНЦЕВ дом 9/']
 ];
 const columns=labels=>'<thead><tr>'+labels.map(label=>'<th>'+label+'</th>').join('')+'</tr></thead>';
 const checkMark='<input type="checkbox" disabled aria-label="Уточнение СУИСТ">';
 const orderTable=(customer=false,interactive=false)=>`<div class="crm-scroll"><table class="crm-order-table">${columns(customer?['Номер','Тип','Номер ЛС','Продуктовое предложение','Статус','Адрес','Уточнение СУИСТ','Дата создания','Создан','']:['ID','Лицевой счет','Клиент','Тип','Статус','Пакет','Адрес','Уточнение СУИСТ','Создан',''])}<tbody>${selectionRows.map(([id,ls,type,status,pkg,adr],index)=>`<tr>${customer?`<td>${id}</td><td>${type}</td><td>${ls}</td><td>${pkg}</td><td>${status}</td>`:`<td>${id}</td><td>${index===0&&interactive?button(ls,'data-next','crm-link'):demoBtn(ls,'crm-link')}</td><td>${client}</td><td>${type}</td><td>${status}</td><td>${pkg}</td>`}<td>${adr}</td><td>${checkMark}</td>${customer?'<td>30.11.2026</td>':''}<td>${user}</td><td>${demoBtn('❯',customer?'crm-square crm-blue':'crm-square','Открыть заказ')}</td></tr>`).join('')}</tbody></table></div>${pagination(' (1 – 8 из не менее чем 8 элем.)',true)}`;
 const search=(customer=false)=>`<div class="crm-searchline ${customer?'crm-account-search':''}"><select aria-label="Критерий" tabindex="-1"><option>Номер заказа</option></select><input aria-label="Номер заказа" data-value-only readonly tabindex="-1">${customer?'':'<select aria-label="Критерий региона" tabindex="-1"><option>Филиал</option></select><select aria-label="Филиал" required tabindex="-1"><option value="">Выберите значение</option></select>'}${demoBtn('Поиск')}${demoBtn('Очистить')}</div>`;
 const home=`<div class="crm-layout-line crm-home-top"><h3>Добро пожаловать!</h3>${demoBtn('Новая функциональность')}</div><div class="crm-home-motivation"><h3 class="crm-rule">Моя мотивация</h3>${tabs(['Схема 1','Схема 2'],'Схема 1')}<div class="crm-slab crm-home-grid"><div class="crm-home-stats"><label for="crm-month">Отчетный период</label><select id="crm-month" tabindex="-1"><option>НОЯБРЬ 2026</option></select><label>Ответственный</label><span>Нет данных для отображения</span><label>Балансовый план продаж</label><span>0</span><label>Балансовый факт продаж</label><span>0</span><label>Суммарный заработок за месяц</label><span>0</span><label>Итого к выплате (100%)</label><span>0</span><label>% исполнения плана</label><span>0</span><span></span><span>${demoBtn('Детализация','crm-primary')}</span><span></span><span>${demoBtn('Оспорить ▾','crm-blue')}</span></div><div class="crm-layout-line"><div class="crm-chart" style="flex:1"><small>${[0,10,20,30,40,50,60].map(n=>'<span>'+n+'</span>').join('')}</small></div><p class="crm-legend">🟦 План<br>🟩 Факт</p></div></div></div>`;
 const orders=`<div class="crm-order-search"><h2 class="crm-rule">Поиск</h2>${search()}<div style="margin-top:4px" class="crm-muted">Все пользователи <span class="crm-switch" aria-hidden="true"></span></div></div><div style="border-top:1px solid #dadada;padding-top:12px">${orderTable(false,true)}</div>`;
 const accountColumns=[
  ['ID',97],['Номер ЛС',133],['Адрес',400],['Тип финансирования',400],['Форма оплаты',129],['Категория ЛС',144],['Персональный менеджер',198],['ID контракта',116],['Тип доставки счета-фактуры',218],['Адрес доставки',135],['Действия',198]
 ];
 const accountAddresses=['пер. КАЗАЧИЙ','ул. ИКЕНОВА','ул. СПАРТАКА','ул. ЧЕЛЮСКИНЦЕВ','просп. ШАКЕРИМА','ул. 1 АВТОДРОМНАЯ','ул. 1 ВОДНАЯ','ул. 1 ДАЧИ','ул. АБАЯ','ул. 1 ДЕКАБРЯ','ул. СЕЙФУЛЛИНА','ул. АУЭЗОВА','ул. БАЙСЕИТОВА','ул. КАБАНБАЙ БАТЫРА','ул. МОМЫШУЛЫ'];
 const accountsPerPage=5;
 const lastAccountPage=Math.ceil(accountAddresses.length/accountsPerPage)-1;
 const accountRows=page=>accountAddresses.slice(page*accountsPerPage,(page+1)*accountsPerPage).map((street,offset)=>{
  const i=page*accountsPerPage+offset;
  const id=90000001+i;
  const archived=[0,2,7,12].includes(i);
  return `<tr class="${archived?'crm-account-archived':''}"><td>${id}</td><td>${id}<br>Семипалатинск</td><td>г.Семей, ${street}, дом ${20+i}${i%3===2?', кв(оф) 1':''}</td><td>Абоненты городской местности (${i===0?'ИП':'ЮЛ'})</td><td>${archived?'не определено':'Безналичная'}</td><td>Обычный</td><td>Учебный оператор</td><td>${81000000+i}</td><td>Электронно</td><td>По адресу ЛС</td><td>${demoBtn('✎','crm-quiet','Изменить')}${demoBtn('⋮','crm-quiet','Действия')}</td></tr>`;
 }).join('');
 const accountRange=page=>`${page*accountsPerPage+1} – ${Math.min((page+1)*accountsPerPage,accountAddresses.length)} из ${accountAddresses.length}`;
 const accountList=`<div class="crm-account-list">
  <div class="crm-account-segments" aria-label="Фильтр лицевых счетов">${demoBtn('Активные')}${demoBtn('Все','crm-account-segment-current')}${demoBtn('Архивные')}</div>
  <div class="crm-account-filters"><div class="crm-account-filter-inputs"><select aria-label="Критерий поиска лицевого счёта" tabindex="-1"><option>Глобальный номер ЛС</option></select><input aria-label="Введите значение" placeholder="Введите значение" data-value-only readonly tabindex="-1">${demoBtn('⚲　Поиск')}${demoBtn('Очистить','crm-quiet')}</div><div class="crm-inline-actions">${demoBtn('Обновить　↻')}${demoBtn('Создать　＋')}</div></div>
  <div class="crm-scroll"><table class="crm-account-table" aria-label="Лицевые счета"><colgroup>${accountColumns.map(([,width])=>`<col style="width:${width}px">`).join('')}</colgroup>${columns(accountColumns.map(([name])=>name))}<tbody data-account-rows>${accountRows(0)}</tbody></table></div>
  <div class="crm-account-pages"><span>Строк на странице: 5</span><span data-account-range aria-live="polite">${accountRange(0)}</span>${button('‹','data-page-accounts="-1" aria-label="Предыдущая страница" disabled','crm-quiet')}${button('›','data-page-accounts="1" aria-label="Следующая страница"','crm-quiet')}</div>
 </div>`;
 const accountTabNames=['Контракты','Лицевые с…','Финансов…','Документы','Адреса ко…','Контакты','Документ…','Запросы к…','Уточнения…','Продуктов…'];
 const accountView=(open,amend=false)=>`<div class="crm-client"><span class="crm-client-back crm-link" aria-hidden="true">‹</span><h3>${client}</h3><p><strong>${client} 12</strong></p><p class="crm-muted">БИН/ИИН: 000000000001</p><p><strong>Дополнительная информация</strong></p><div class="crm-client-actions">${demoBtn('Потенциальный')}${demoBtn('История　☰')}</div></div>
  <div class="crm-tabs">${accountTabNames.map(name=>amend&&name==='Продуктов…'?button('Продуктовые предложения','data-account-products'):`<span ${name==='Лицевые с…'?('data-account-tab'+(open?'':' class="crm-current"')):''}>${name}</span>`).join('')}${button('Заказы','data-account-orders',open?'crm-current':'')}</div>
  <div class="crm-slab"><div data-account-summary ${open?'hidden':''}>${accountList}${tabs(['НДС','Доп. информа…','Адреса','История','История по оп…','Характеристики','ЭЛД','Адреса комму…','Резервные но…','Коммуникации','Кураторы'],'НДС')}<div class="crm-account-pane">Выберите строку</div></div>
  <div data-account-order-list ${open?'':'hidden'}>${tabs(['Заказы','Комплексные заказы','Оборудование'],'Заказы')}<div class="crm-layout-line" style="padding:11px 3px 17px">${search(true)}${open?button('Новый заказ ❯','data-open="offer"','crm-primary'):amend?demoBtn('Новый заказ ❯','crm-primary'):button('Новый заказ ❯','data-next','crm-primary')}</div>${orderTable(true)}</div></div>`;
 const offerActionIcons={
  move:['Перенести на другой адрес','crm-blue','<path d="m2 11 10-8 10 8-2 2-2-2v9h-5v-5h-2v5H6v-9l-2 2z"/>'],
  add:['Добавить','crm-primary','<path d="M10 5h4v5h5v4h-5v5h-4v-5H5v-4h5z"/>'],
  edit:['Изменить','crm-primary','<circle cx="12" cy="5" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="12" cy="19" r="1.75"/>'],
  replace:['Заменить','crm-blue','<path fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" d="m9 4 8 8-8 8"/>'],
  service:['Добавить абон. плату (сервис)','','<path d="M7 2h2l1 2 2 1 2-1 2 2-1 2v2l1 2-2 2-2-1-2 1-1 2H7l-1-2-2-1-2 1-2-2 1-2V8L0 6l2-2 2 1 2-1zm1 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 11h2l1 2 2 1v2l-2 1-1 2h-2l-1-2-2-1v-2l2-1zm1 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>'],
  request:['Рабочая заявка','crm-blue','<path d="M3 5h4l1 2h13l-2 8H9L7 7H3zm8 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/><path d="M14 8v5m-2.5-2.5h5" stroke="#2e69b8" stroke-width="1.5"/>'],
  dynamic:['Динамика/Статика','crm-blue','<rect x="2.5" y="7" width="19" height="10" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="12" r="4"/>'],
  trash:['Удалить','crm-red','<path d="M8 3h8l1 4h5v3H2V7h5zm2 2-.5 2h5l-.5-2zM5 11h14v11H5z"/>'],
  menu:['Действия','','<path fill="none" stroke="currentColor" stroke-width="1.5" d="M2 6h20M2 12h20M2 18h20"/>']
 };
 const smallIcon=shape=>`<svg class="crm-small-icon" viewBox="0 0 24 24" aria-hidden="true">${shape}</svg>`;
 const rowAction=(key,enabled=false,disabled=false)=>{
  const [label,fill,shape]=offerActionIcons[key];
  const icon=smallIcon(shape);
  const action={replace:'data-offer-replace',trash:'data-offer-remove'}[key]||'data-amend-edit';
  const state=enabled?action+' ':disabled?'disabled ':'aria-disabled="true" tabindex="-1" ';
  return button(icon,state+`aria-label="${label}" title="${label}"`,'crm-offer-'+key+(fill?' '+fill:''));
 };
 const offerRows=[
  ['Trunk','trunk'],['iD Phone','digital'],['Телефон ЮЛ','phone'],['Телефон ЮЛ','phone'],
  ['Телефон ЮЛ','phone'],['Телефон ЮЛ','phone'],['2026 KASIPKER Qorganysta','digital'],
  ['2026 KASIPKER Qorganysta','digital'],['Телефон ИП','phone'],['B2B Аренда ONT - новое','phone']
 ];
 const offerActions=(kind,index,mode)=>[
  rowAction('move',false,true),
  kind==='phone'?rowAction('edit',mode==='amend'&&index===2):rowAction('add',mode==='trunk'&&index===0),
  ...(kind==='phone'?[rowAction('service',false,true),rowAction('request')]:[]),
  rowAction('replace',mode==='replace'&&index===offerRows.length),
  ...(kind==='digital'?[rowAction('dynamic')]:[]),
  rowAction('trash',mode==='remove'&&index===3,index===offerRows.length-1),rowAction('menu')
 ].join('');
 const amendmentAccount=(mode='amend')=>{
  const rows=mode==='replace'?[...offerRows,[previousOffer,'digital']]:offerRows;
  return accountView(false,true)+`<div class="crm-slab crm-amend-offers" data-account-product-list hidden>
  ${tabs(['Бесконтрактные ПП','Контрактные ПП','История'],'Бесконтрактные ПП')}
  <div class="crm-layout-line crm-amend-tab-panel">${search(true)}${demoBtn('Обновить список ПП')}</div>
  <div class="crm-scroll"><table class="crm-amend-table" aria-label="Продуктовые предложения">${columns(['','Номер','Продуктовое предложение','Дата с','№ ресурса','ЛС Плат.','ЛС','Адрес','Действия'])}<tbody>
  ${rows.map(([name,kind],i)=>`<tr><td>▸</td><td>${700100+i}</td><td>${name}</td><td>18.11.2026</td><td>${800100+i}</td><td>${account}</td><td>${account}</td><td>г. Семей, ул. Абая, дом 12</td>
  <td><div class="crm-offer-actions">${offerActions(kind,i,mode)}</div></td></tr>`).join('')}
  </tbody></table></div>${pagination(' (1 – '+rows.length+' из '+rows.length+' элем.)',true)}</div>`;
 };
 const addressDialog=`<dialog class="crm-address-dialog crm-light" data-dialog="address" aria-label="Новый адрес"><div data-address-content>${panelTitle('Новый адрес')}<div class="crm-dialog-body">
  ${row('branchCatalog','Филиал','<select id="crm-branchCatalog" class="crm-short" tabindex="-1"><option>Семипалатинск</option></select>')}
  ${row('branch','Подразделение филиала',choose('branch',['Абайский район','Аягозский район','Бескарагайский район','Урджарский район','г.Курчатов','г.Семей','район Жанасемей','район Маканшы'],'id="crm-branch" class="crm-short"'))}
  ${row('district','Район',choose('district',['Область Абай - г.Семей'],'id="crm-district"'))}
  ${row('townType','Населенный пункт',`<div class="crm-fields-line">${choose('townType',['Село','Все типы','Город'],'id="crm-townType" aria-label="Тип населённого пункта"')}${choose('town',['г.Семей'],'aria-label="Населенный пункт"')}</div>`)}
  ${row('streetType','Тип улицы',`<div class="crm-fields-line">${choose('streetType',['Улица','Проспект','Переулок'],'id="crm-streetType"')}${choose('street',streets,'aria-label="Улица"')}</div>`)}
  ${row('tariff','Населенный пункт для тарификации','<input id="crm-tariff" class="crm-short" name="tariff" readonly>')}
  ${row('house','Дом','<div class="crm-fields-line crm-short"><input id="crm-house" name="house" inputmode="numeric" placeholder="от 1 до 9999"><span>/</span><input aria-label="Корпус" data-value-only readonly tabindex="-1"></div>')}
  ${row('flat','Квартира','<div class="crm-fields-line crm-short"><input id="crm-flat" name="flat" type="number" min="0" value="0"><span>/</span><input aria-label="Дополнение к квартире" data-value-only readonly tabindex="-1"></div>')}
  ${feedback}<div class="crm-actions">${button('ОК','data-address-confirm','crm-primary')}${button('Отмена','data-close')}</div></div></div></dialog>`;
 if(screen==='guide-address'){
  const panel=document.createElement('div');
  panel.className='crm-work crm-guide-address';
  panel.innerHTML=style+addressDialog.replace('<dialog ','<dialog open ');
  parent.append(panel);
  return true;
 }
 const offerDialog=`<dialog data-dialog="offer" class="crm-offer-dialog" aria-label="Выберите продуктовое предложение"><div data-offer-content>${panelTitle('Выберите продуктовое предложение','<strong style="margin-left:auto">Ваш канал продаж: <span style="color:#1212af">ЦКП B2B</span></strong>')}
  <div class="crm-dialog-body"><h3>Лицевой счет</h3><select aria-label="Лицевой счет" style="width:90%;margin:6px 0 10px" tabindex="-1"><option>${account} - ${client} (Семипалатинск)</option></select><h3>Адрес подключения</h3><div class="crm-fields-line" style="max-width:95%;margin:6px 0 19px"><input name="connection" aria-label="Адрес подключения" readonly>${button('...','data-open="address" aria-label="Выбрать адрес подключения"')}</div>
  <div class="crm-tabs"><span class="crm-current" data-recommend>Рекомендации</span><span>Пакетные предложения</span>${button('Простые предложения','data-simple')}</div>
  <div data-recommend-content class="crm-slab" style="min-height:100px"></div><div data-catalog class="crm-slab" hidden><div class="crm-catalog-search"><span>Стандартный</span><input placeholder="Введите название предложения для поиска" aria-label="Поиск предложения" data-value-only readonly tabindex="-1">${demoBtn('Поиск')}${demoBtn('Очистить')}</div>
  <div class="crm-scroll"><table class="crm-offer-table">${columns(['Продуктовое предложение','Срок действия',''])}<tbody>${products.map((name,index)=>`<tr class="crm-table-row" data-product-row><td>${button(name,`data-offer="${index}" aria-pressed="false"`,'crm-link')}</td><td>Неконтрактный</td><td><button type="button" class="crm-blue" disabled>Проверка ТВ</button></td></tr>`).join('')}</tbody></table></div>${pagination(' (1 – 6 из не менее чем 6 элем.)',true)}${feedback}
  <div class="crm-actions">${button('Перейти к заказу','data-proposal disabled','crm-primary')}</div></div></div></div></dialog>`;
 const reviewDialog=`<dialog data-dialog="review" class="crm-review-dialog crm-light" aria-label="Предварительный просмотр заказа">${panelTitle('Предварительный просмотр заказа')}<div class="crm-dialog-body">
  <div class="crm-scroll"><table>${columns(['','Наименование','Миним. кол-во','Макс. кол-во'])}<tbody><tr class="crm-review-row crm-table-row" data-product-row><td>${demoBtn('▸','crm-quiet','Развернуть позицию')}</td><td>${button('1001_'+product,'data-variant-select aria-pressed="false"','crm-link')}</td><td>1</td><td>1</td></tr></tbody></table></div>${feedback}
  <div class="crm-actions">${demoBtn('ОК')}${button('Далее　❯','data-variant')}</div></div></dialog>`;
 const packagePageSize=10;
 const packages=catalog.replacementPackages.map((name,index)=>({name,index}));
 let packageMatches=packages, packagePage=0;
 const offerRow=(name,id,term='Неконтрактный')=>`<tr class="crm-table-row" data-radio-row><td><input type="radio" name="replacementOffer" value="${id}" aria-label="${name}"></td><td>${name}</td><td>${term}</td><td>${demoBtn('Проверка ТВ','crm-blue')}</td></tr>`;
 const packageRows=()=>packageMatches.slice(packagePage*packagePageSize,(packagePage+1)*packagePageSize)
  .map(({name,index})=>offerRow(name,'package-'+index,name==='2025 SERIKTES Bailanysta 100 ID Phone'?'1 год':undefined)).join('')
  ||'<tr><td colspan="4">Нет данных для отображения.</td></tr>';
 const offerHeaders=columns(['Выбор','Продуктовое предложение','Срок действия','']);
 const replacementDialog=`<dialog data-dialog="replace-offer" class="crm-light crm-review-dialog" aria-label="Замена продуктового предложения"><div data-replacement-content>${panelTitle('Замена продуктового предложения')}
 <div class="crm-dialog-body"><p class="crm-rule">Текущее предложение: <strong>${previousOffer}</strong></p>
 <div class="crm-tabs" role="tablist" aria-label="Тип предложения">${button('Пакетные предложения','role="tab" aria-selected="true" data-replace-tab="package"','crm-current')}${button('Простые предложения','role="tab" aria-selected="false" data-replace-tab="simple"')}</div>
 <div data-replace-panel="package" role="tabpanel" aria-label="Пакетные предложения">
  <div class="crm-fields-line"><input name="packageSearch" aria-label="Введите название предложения" placeholder="Введите название предложения">${button('Поиск','data-package-search')}${button('Очистить','data-package-clear')}</div>
  <div class="crm-scroll"><table>${offerHeaders}<tbody data-package-rows>${packageRows()}</tbody></table></div>
  <nav class="crm-pages" aria-label="Страницы пакетных предложений">${button('❮','data-package-page="-1" aria-label="Предыдущая страница" disabled')}<span data-package-range aria-live="polite">1 – ${packagePageSize} из ${packages.length}</span>${button('❯','data-package-page="1" aria-label="Следующая страница"')}</nav>
 </div>
 <div data-replace-panel="simple" role="tabpanel" aria-label="Простые предложения" hidden><div class="crm-scroll"><table>${offerHeaders}<tbody>${products.map((name,index)=>offerRow(name,'simple-'+index)).join('')}</tbody></table></div></div>
 ${feedback}<div class="crm-actions">${button('Перейти к заказу','data-replace-proceed','crm-primary')}</div></div></div></dialog>`;
 const replacementReview=`<dialog data-dialog="replace-review" class="crm-light crm-review-dialog" aria-label="Предварительный просмотр заказа">${panelTitle('Предварительный просмотр заказа')}
 <div class="crm-dialog-body"><p class="crm-rule">${previousOffer} → ${replacementOffer}</p><div class="crm-scroll"><table>${columns(['','Номер продукта','Отказ','Действие','Наименование'])}<tbody>
 ${replacementProducts.map(([name,number])=>`<tr class="crm-replacement-${number?'remove':'install'}"><td></td><td>${number}</td><td>Нет</td><td>${number?'Снятие':'Установка'}</td><td>${name}</td></tr>`).join('')}
 </tbody></table></div>
 <div class="crm-actions">${button('Далее','data-replace-confirm','crm-primary')}</div></div></dialog>`;
 const detailsTabs=['Основная информация','Дополнительные сервисы','Оборудование','Единовременные','Скидки','Этапы','Уточнения данных','Файлы','Подписанные документы'];
 const contactIcon=smallIcon('<circle cx="9" cy="7" r="4"/><path d="M2 18v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2c0 3-14 3-14 0zm17-7h2v3h3v2h-3v3h-2v-3h-3v-2h3z"/>');
 const positionAction=(shape,label,fill='',action='',title=label,nativeDisabled=false)=>{
  const state=action|| (nativeDisabled?'disabled':'aria-disabled="true" tabindex="-1"');
  return button(smallIcon(shape),state+` aria-label="${label}" title="${title}"`,fill);
 };
 const positionActions=mode=>`<div class="crm-position-menu">
  ${positionAction('<path d="m5 15 7-7 7 7z"/>','Автоматическое получение номера','crm-primary',mode==='trunk'?'data-trunk-auto':'','Автоматически подставляет первый доступный номер продукта',true)}
  ${positionAction(offerActionIcons.menu[2],['trunk','replace'].includes(mode)?'Выбрать номер продукта из списка':'Выбор номера','crm-blue',mode==='inactive'?'':'data-open="number"',['trunk','replace'].includes(mode)?'Открывает список доступных номеров для ручного выбора':'Выбор номера',true)}
  ${positionAction('<path d="M3 6h6v4H3zm12 8h6v4h-6zM5 14h4v4H5zm10-8h4v4h-4z"/><path d="M9 8h6M17 10v4M9 16h6" fill="none" stroke="currentColor" stroke-width="1.4"/>','Выбрать номер из списка','','','Выбрать номер из списка',true)}
  ${positionAction('<path d="M10 15V8H7l5-5 5 5h-3v7zM4 15h2v3h12v-3h2v5H4z"/>','Связать с базовой подпиской')}
  ${positionAction('<path fill="none" stroke="currentColor" stroke-width="1.6" d="M3.5 5.5h17v11h-17zM9 20h6m-3-3v3"/>','Статус активации IP TV','crm-primary','','Статус активации IP TV',true)}
 </div>`;
 const payerField=`<input id="crm-payer" name="payer" disabled value="${account}">`;
 const customerColumn=`<div class="crm-column">
  ${row('account','Лицевой счет',`<input id="crm-account" disabled value="${account}">`)}
  ${row('payer','Плательщик',changeStage?`<div class="crm-fields-line">${payerField}${button('…','data-open="payer" aria-label="Изменить плательщика"','crm-primary crm-square')}</div>`:payerField)}
  ${row('orderAddress','Текущий адрес','<input id="crm-orderAddress" name="orderAddress" disabled>')}
  ${row('newAddress','Новый адрес',`<div><input id="crm-newAddress" name="newAddress" disabled>${demoBtn('...','crm-square','Изменить адрес')}</div>`)}
  ${row('contact','Контактный телефон <span style="color:#c62a25">*</span>',`<div class="crm-fields-line"><input id="crm-contact" name="contact" disabled>${button(contactIcon,'data-open="contact" aria-label="Контактный телефон" title="Контактный телефон"','crm-primary crm-square')}</div>`)}
  ${row('email','Контактный email',removalStage?'<input id="crm-email" name="email" type="email" maxlength="100" autocomplete="off" required>':'<input id="crm-email" type="email" data-value-only readonly tabindex="-1">')}
 </div>`;
 const calendar=`<div class="crm-calendar" role="dialog" aria-label="Выбрать дату" data-calendar hidden><div class="crm-calendar-head">${button('❮','data-calendar-month="-1" aria-label="Предыдущий месяц"')}<span data-calendar-title></span>${button('❯','data-calendar-month="1" aria-label="Следующий месяц"')}</div><div class="crm-calendar-grid" data-calendar-grid></div>${button('Сегодня','data-calendar-day="30.11.26"','crm-calendar-today')}</div>`;
 const installmentColumn=`<div class="crm-column"${replaceStage?' inert':''}>
  ${row('salesChannel','Канал подачи заявки',choices('salesChannel',[['b2b','ЦКП B2B']],'id="crm-salesChannel" tabindex="-1"'))}
  ${row('installConditions','Условия прохождения',choices('installConditions',[['auto','Автоматически']],'id="crm-installConditions" disabled'))}
  ${row('date','Дата инсталляции',`<div class="crm-fields-line"><div class="crm-calendar-anchor"><input id="crm-date" name="date" inputmode="numeric" placeholder="dd.mm.yy" autocomplete="off">${button('▦','data-calendar-toggle aria-label="Выбрать дату" aria-expanded="false"','crm-quiet')}${calendar}</div>${demoBtn('◷','crm-square crm-primary','Изменение ДЯМ в СУИСТ')}</div>`)}
  ${row('time','Время инсталляции',removalStage?choose('time',['До обеда','После обеда'],'id="crm-time"'):choices('time',[['До обеда','До обеда'],['После обеда','После обеда']],'id="crm-time"'))}
  ${removalStage?row('cancelService','Услуга при отмене',choose('cancelService',catalog.cancellationServices,'id="crm-cancelService"'))+
   row('refusal','Причина отказа <span style="color:#c62a25">*</span>',choose('refusal',catalog.removalReasons,'id="crm-refusal"')):''}
  ${(removalStage?['Сверхпостроечные','Технологический','Доставка курьером']:['Сверхпостроечные','Технологический','Абонент в ПСС','Самостоятельная настройка','Доставка курьером']).map((label,index)=>row('extra'+index,label,`<input id="crm-extra${index}" type="checkbox" disabled>`)).join('')}
 </div>`;
 const dealerColumn=`<div class="crm-column"${replaceStage?' inert':''}>
  ${row('visit','Выезд инсталлятора',choose('visit',removalStage?['Требуется','Не требуется','Ожидание ВО 15 дней']:['Требуется','Не требуется'],'id="crm-visit"'))}
  ${row('reason','Причина создания заказа',choose('reason',['Клиентский заказ','Дебиторская задолженность'],'id="crm-reason"'))}
  ${row('dealer','Инсталляция дилером',`<div class="crm-fields-line"><input id="crm-dealer" name="dealer" disabled>${button('...','data-open="dealer" aria-label="Выбрать дилера"','crm-primary')}</div>`)}
  ${row('seller','Кто продал',`<div class="crm-fields-line"><input id="crm-seller" disabled value="${user}">${demoBtn('...','crm-primary','Кто продал')}</div>`)}
  ${row('comment','Комментарии',removalStage?'<textarea id="crm-comment" name="comment" maxlength="160" required></textarea>':'<textarea id="crm-comment" style="min-height:65px" readonly tabindex="-1"></textarea>')}
  ${row('closing','Комментарии при закрытии',`<div class="crm-fields-line" style="align-items:start"><textarea id="crm-closing" disabled></textarea>${demoBtn('✔','crm-square crm-primary','Сохранить комментарий при закрытии')}</div>`)}
 </div>`;
 const positionItems=(name=product,{add=demoBtn('Добавить'),rows='',selectable=false}={})=>`<div class="crm-positions"><div class="crm-rule"><h2><span class="crm-toggle">◢</span>Позиции заказа</h2></div><div class="crm-actions">${add}</div><div class="crm-scroll"><table>${columns(['№','Тип','Номер продукта','','Наименование','Продуктовое предложение','Кол-во',''])}<tbody${selectable?' data-change-items':''}><tr>
 <td>1</td><td><b class="crm-icon">У</b></td><td style="min-width:145px"><input name="productNumber" aria-label="Номер продукта" readonly></td><td>${positionActions(screen==='details'?'installation':'inactive')}</td><td>1001_${name}</td><td>${demoBtn(name+'　⌄','crm-link','Продуктовое предложение')}</td><td style="min-width:84px"><input type="number" value="1" disabled aria-label="Количество"></td><td>${demoBtn('Характеристики')}${demoBtn('Удалить')}</td></tr>${rows}</tbody></table></div>${pagination()}</div>`;
 const numberDialog=`<dialog data-dialog="number" class="crm-light" aria-label="Выбор номера">${panelTitle('Выбор номера')}<div class="crm-dialog-body">
 <label for="crm-product-number-option">Номер продукта</label>${choose('productNumberOption',numbers,'id="crm-product-number-option"')}${feedback}
 <div class="crm-actions">${button(replaceStage?'Резервировать':'ОК','data-choose="number"','crm-primary')}${button('Отмена','data-close')}</div></div></dialog>`;
 const dealerRows=[['DEMO_FIRST','Учебный','Первый'],['DEMO_PARTNER','Учебный','Партнёр'],['DEMO_THIRD','Учебный','Третий']];
 const dealerDialog=`<dialog data-dialog="dealer" class="crm-dealer-dialog crm-light" aria-label="Выбор пользователя - дилера">${panelTitle('Выбор пользователя - дилера')}<div class="crm-dialog-body">
 <div class="crm-fields-line crm-rule"><input name="dealerSearch" aria-label="Введите ФИО дилера" placeholder="Введите ФИО дилера">${button('Поиск','data-search-dealer')}${button('Очистить','data-clear-dealer')}</div>
 <div class="crm-scroll"><table>${columns(['Выбор','Логин','Имя','Фамилия'])}<tbody>${dealerRows.map(([login,name,last])=>`<tr class="crm-table-row" data-radio-row><td><input type="radio" name="dealerOption" value="${name} ${last}" aria-label="${name} ${last}"></td><td>${login}</td><td>${name}</td><td>${last}</td></tr>`).join('')}<tr data-no-dealer hidden><td colspan="4">Нет данных для отображения.</td></tr></tbody></table></div>${pagination(' (1 – 3 из не менее чем 3 элем.)',true)}${feedback}
 <div class="crm-actions">${button('ОК','data-choose="dealer"')}${button('Отмена','data-close')}</div></div></dialog>`;
 const phone=index=>'70000000'+String(index+1).padStart(2,'0');
 const contactDialog=`<dialog data-dialog="contact" class="crm-contact-dialog crm-light" aria-label="Выбор контакта">${panelTitle('Выбор контакта')}<div class="crm-dialog-body">
 <div class="crm-actions" style="margin:0 0 14px">${demoBtn('Добавить','crm-primary')}</div><div class="crm-scroll crm-modal-results"><table>${columns(['Выбор','Связь','ФИО','Тип контакта','Контакт'])}<tbody>${contacts.map(([role,name,id],i)=>`<tr class="crm-table-row" data-radio-row><td><input type="radio" name="contactOption" value="${id}" aria-label="${role} — ${name}"></td><td>${role}</td><td>${name}</td><td>Мобильный</td><td>${phone(i)}</td></tr>`).join('')}</tbody></table></div>${pagination('из 2 (1 – 5 из 9 элем.)',true)}${feedback}
 <div class="crm-actions">${button('ОК','data-choose="contact"','crm-primary')}${button('Отмена','data-close')}</div></div></dialog>`;
 const details=`<div class="crm-layout-line crm-order-title"><div class="crm-fields-line">${demoBtn('❮ Назад')}<strong>${client}</strong></div><div class="crm-inline-actions">${button('✔ Передать в обработку','data-process aria-label="Передать в обработку"','crm-primary')}${demoBtn('⊗ Отменить','crm-red','Отменить')}${demoBtn('⊗ Получить пакет (отладка)','crm-blue','Получить пакет (отладка)')}</div></div>
 <div class="crm-scroll"><div class="crm-order-meta"><h2>Заказ №:<br>100001</h2><strong>Тип заказа:<br>Установка<br>Статус заказа:<br>Новый</strong><dl class="crm-info"><dt>Текущее продуктовое предложение</dt><dd style="color:#478e50">Нет</dd></dl><dl class="crm-info"><dt>Новое продуктовое предложение</dt><dd>${product}</dd></dl></div></div>
 ${tabs(detailsTabs,'Основная информация')}<div class="crm-form-block"><div class="crm-layout-line crm-form-header"><h2><span class="crm-toggle">◢</span>Информация о клиенте</h2>${demoBtn('❯ Сохранить','','Сохранить')}</div>
 <div class="crm-columns">${customerColumn}${installmentColumn}${dealerColumn}</div>${positionItems()}</div>${numberDialog}${dealerDialog}${contactDialog}`;
 const trunkStage=['trunk-client','trunk-number','trunk-submit'].includes(screen);
 const payerDialog=changeStage?`<dialog data-dialog="payer" class="crm-light crm-dealer-dialog" aria-label="Выбор плательщика">${panelTitle('Выбор плательщика')}
 <div class="crm-dialog-body"><div class="crm-fields-line crm-rule"><input name="payerSearch" aria-label="Поиск плательщика" placeholder="Имя или лицевой счёт">${button('Найти','data-search-payer')}${button('Очистить','data-clear-payer')}</div>
 <div class="crm-scroll"><table>${columns(['Выбор','Лицевой счёт','Плательщик'])}<tbody>${catalog.payers.map((name,i)=>`<tr class="crm-table-row" data-radio-row><td><input type="radio" name="payerOption" value="${name}" aria-label="${name}"></td><td>9000010${i+1}</td><td>${name}</td></tr>`).join('')}<tr data-no-payer hidden><td colspan="3">Плательщик не найден.</td></tr></tbody></table></div>
 ${feedback}<div class="crm-actions">${button('ОК','data-choose="payer"','crm-primary')}${button('Отмена','data-close')}</div></div></dialog>`:'';
 const changePositionDialog=changeStage?`<dialog data-dialog="change-position" class="crm-light" aria-label="Добавить позицию заказа">${panelTitle('Добавить позицию заказа')}
 <div class="crm-dialog-body">${row('changeProduct','Наименование продукта',choose('changeProduct',catalog.changeProducts,'id="crm-changeProduct"'))}
 ${feedback}<div class="crm-actions">${button('ОК','data-change-add-position','crm-primary')}${button('Отмена','data-close')}</div></div></dialog>`:'';
 const changePositionRow=name=>`<tr data-added-position><td>2</td><td>Услуга</td><td></td><td>${positionActions('inactive')}</td><td>${name}</td><td>Телефон ЮЛ</td><td>1</td><td>Добавлена</td></tr>`;
 const changePositions=()=>positionItems('Телефон ЮЛ',{
  add:changeEditing?button('Добавить','data-open="change-position"'):demoBtn('Добавить'),
  rows:catalog.changeProducts.includes(savedChange?.product)?changePositionRow(savedChange.product):'',
  selectable:true
 });
 const trunk=amendment?.trunk||{};
 const trunkName='Номер Business Trunk';
 const positionDialog=`<dialog data-dialog="trunk-position" class="crm-light" aria-label="Добавить позицию заказа">${panelTitle('Добавить позицию заказа')}
 <div class="crm-dialog-body">${row('trunk-position','Наименование продукта',choose('trunkPosition',[trunkName],'id="crm-trunk-position"'))}
 ${row('trunk-count','Количество','<input id="crm-trunk-count" value="1" readonly>')}${feedback}
 <div class="crm-actions">${button('ОК','data-trunk-add-position','crm-primary')}${button('Отмена','data-close')}</div></div></dialog>`;
 const trunkPositions=()=>`<div class="crm-positions">
 <div class="crm-rule"><h2><span class="crm-toggle">◢</span>Позиции заказа</h2></div>
 <div class="crm-actions">${screen==='trunk-client'?button('Добавить','data-open="trunk-position"'):demoBtn('Добавить')}</div>
 <div class="crm-scroll"><table aria-label="Позиции заказа">${columns(['№','Тип','Номер продукта','','Наименование','Продуктовое предложение','Кол-во',''])}<tbody>
 ${screen==='trunk-client'?'<tr><td colspan="8">Нет данных для отображения.</td></tr>':`<tr>
  <td>1</td><td><b class="crm-icon">У</b></td><td style="min-width:125px"><input name="productNumber" aria-label="Номер продукта" readonly></td>
  <td>${positionActions(screen==='trunk-number'?'trunk':'inactive')}</td>
  <td>${trunkName}</td><td>${choose('trunkModification',catalog.trunk,'aria-label="Продуктовое предложение"')}</td>
  <td><input type="number" value="1" disabled aria-label="Количество"></td><td>${demoBtn('Характеристики')}${demoBtn('Удалить')}</td></tr>`}
 </tbody></table></div>${pagination()}</div>`;
 const orderName=trunkStage?'Trunk':'Телефон ЮЛ';
 const amendmentStage=['amend-services','amend-once','amend-submit'].includes(screen)||changeStage;
 const savedOrder=['trunk-submit','change-submit','replace-submit','remove-submit'].includes(screen);
 const removalPositions=`<div class="crm-positions"><div class="crm-rule"><h2>Позиции заказа</h2></div>
  <div class="crm-actions">${demoBtn('Добавить')}</div><div class="crm-scroll"><table aria-label="Позиции на снятие">
  ${columns(['№','Тип','Номер продукта','','Наименование','Продуктовое предложение','Кол-во',''])}<tbody>
  <tr><td>1</td><td aria-label="Снятие">С</td><td>700006</td><td>${positionActions('inactive')}</td><td>20886_${orderName}</td>
  <td>${orderName}</td><td>1</td><td>${demoBtn('Характеристики')}${demoBtn('Удалить')}</td></tr>
  </tbody></table></div></div>`;
 const replacementPositions=()=>`<div class="crm-positions"><div class="crm-rule"><h2>Позиции заказа</h2></div>
  <div class="crm-scroll"><table aria-label="Старые и новые продукты">${columns(['№','Позиция','Продуктовое предложение','Номер продукта','Действия','Статус'])}<tbody>
  ${replacementProducts.map(([name,number],index)=>{
   const reservable=index===replacementProducts.length-1;
   return `<tr class="crm-replacement-${number?'remove':'install'}"><td>${index+1}</td><td>${number?'Старый продукт':'Новый продукт'}</td><td>${name}</td>
    <td>${reservable?'<input name="productNumber" aria-label="Номер нового продукта" readonly>':number}</td><td>${positionActions(replaceEditing&&reservable?'replace':'inactive')}</td>
    <td${reservable?' data-reservation':''}>${number?'К замене':reservable?(savedReplacement?'Зарезервирован':'Номер не выбран'):'К установке'}</td></tr>`;
  }).join('')}
  </tbody></table></div></div>`;
 const validSelection=(key,items)=>Array.isArray(items)?[...new Set(items.filter(i=>Number.isInteger(i)&&i>=0&&i<catalog[key].length))]:[];
 let selectedServices=validSelection('services',amendment?.services);
 let selectedOnce=validSelection('once',amendment?.once);
 const choice=(key,i,checked)=>`<input type="checkbox" name="amend-${key}" value="${i}" aria-label="${catalog[key][i]}" ${checked?'checked':''}>`;
 const recurringRows=()=>catalog.services.map((name,i)=>`<tr>
  <td>${choice('services',i,selectedServices.includes(i))}</td><td class="crm-amend-kind">У</td><td>1</td><td>${name}</td>
  <td>${i<20?'250,00':'0,00'}</td><td><input aria-label="Персональный коэффициент" value="1.00" disabled></td>
  <td><input aria-label="Количество" value="1.00" disabled></td><td>${i<20?'250,00':'0,00'}</td></tr>`).join('');
 const onceRows=()=>selectedOnce.length?selectedOnce.map(i=>`<tr><td>${catalog.once[i]}</td><td>Новый</td><td>1</td><td>${i>=11&&i<=14?'5000,00':'250,00'}</td><td>Учебный оператор</td></tr>`).join(''):'<tr><td colspan="5">Нет данных для отображения.</td></tr>';
 const amendmentModal=`<dialog data-dialog="amend-once" class="crm-light crm-amend-modal" aria-label="Новый элемент">${panelTitle('Новый элемент')}
  <div class="crm-dialog-body"><div class="crm-scroll"><table class="crm-amend-table">${columns(['Выбор','Наименование','Цена'])}
  <tbody>${catalog.once.map((name,i)=>`<tr><td>${choice('once',i,false)}</td><td>${name}</td><td>${i>=11&&i<=14?'5000':'250'}</td></tr>`).join('')}</tbody></table></div>
  <div class="crm-actions">${button('ОК','data-amend-confirm')}${button('Отмена','data-close')}</div></div></dialog>`;
 const amendmentDetails=()=>`<div class="crm-layout-line crm-order-title"><div class="crm-fields-line">${demoBtn('❮ Назад')}<strong>${client}</strong></div>
  <div class="crm-inline-actions">${button('✔ Передать в обработку','data-amend-process aria-label="Передать в обработку"','crm-primary')}${demoBtn('⊗ Отменить','crm-red','Отменить')}${demoBtn('⊗ Получить пакет (отладка)','crm-blue','Получить пакет (отладка)')}</div></div>
  <div class="crm-scroll"><div class="crm-order-meta"><h2>Заказ №:<br>${removalStage?'100006':replaceStage?'100005':changeStage?'100004':trunkStage?'100003':'100002'}</h2><strong>Тип заказа:<br>${removalStage?'Снятие':replaceStage?'Замена':'Изменение'}<br>Статус заказа:<br>${savedOrder&&!trunkStage?'Сохранён':'Новый'}</strong><dl class="crm-info"><dt>Текущее продуктовое предложение</dt><dd style="color:#478e50">${replaceStage?previousOffer:orderName}</dd></dl><dl class="crm-info"><dt>Новое продуктовое предложение</dt><dd>${removalStage?'—':replaceStage?replacementOffer:orderName}</dd></dl></div></div>
  <div class="crm-tabs crm-amend-tabs" role="tablist" aria-label="Вкладки заказа">${detailsTabs.map((label,i)=>{
   const tab=i===0?'main':trunkStage||changeStage||replaceStage||removalStage?null:{1:'services',3:'once'}[i];
   return tab?button(label,'role="tab" data-amend-tab="'+tab+'" aria-selected="'+(i===0)+'" aria-controls="crm-amend-'+tab+'"',i===0?'crm-current':''):demoBtn(label);
  }).join('')}</div>
  <div class="crm-amend-tab-panel" id="crm-amend-main" data-amend-panel="main" role="tabpanel">
   <div class="crm-layout-line crm-form-header"><h2><span class="crm-toggle">◢</span>Информация о клиенте</h2>${button('❯ Сохранить','data-amend-save aria-label="Сохранить"'+(savedOrder&&!trunkStage?' disabled':''))}</div>
   <div class="crm-columns" ${!changeEditing&&!replaceEditing&&!removalEditing&&(!trunkStage||savedOrder)?'inert':''}>${customerColumn}${installmentColumn}${dealerColumn}</div>
   ${removalStage?removalPositions:replaceStage?replacementPositions():changeStage?changePositions():trunkStage?`<div ${savedOrder?'inert':''}>${trunkPositions()}</div>`:`<div inert>${positionItems(orderName)}</div>`}
  </div>
  <div class="crm-amend-tab-panel" id="crm-amend-services" data-amend-panel="services" role="tabpanel" hidden><div class="crm-scroll">
   <table class="crm-amend-table" aria-label="Дополнительные сервисы">${columns(['Выбор','','№ позиции','Наименование','Цена','Персонал. коэфф','Количество','Стоимость'])}<tbody>${recurringRows()}</tbody></table></div></div>
  <div class="crm-amend-tab-panel" id="crm-amend-once" data-amend-panel="once" role="tabpanel" hidden>
   <div class="crm-actions" style="margin:0 0 12px">${button('Добавить','data-amend-add')}</div><div class="crm-scroll">
   <table class="crm-amend-table" aria-label="Единовременные">${columns(['Наименование','Статус','Количество','Цена','Кем обновлен'])}<tbody data-amend-items>${onceRows()}</tbody></table></div></div>
  ${removalStage?contactDialog+dealerDialog:replaceStage?numberDialog+contactDialog:changeStage?payerDialog+changePositionDialog+contactDialog+dealerDialog:trunkStage?positionDialog+numberDialog+contactDialog+dealerDialog:amendmentModal}`;
 const screens={home,orders,account:accountView(false),'account-amend':amendmentAccount(),'account-trunk':amendmentAccount('trunk'),'account-replace':amendmentAccount('replace'),offer:accountView(true)+offerDialog+addressDialog,review:accountView(true)+offerDialog+addressDialog+reviewDialog,details};
 if(replaceCatalog)screens[screen]=screens['account-replace']+(screen==='replace-offer'?replacementDialog:replacementReview);
 if(screen==='account-remove')screens[screen]=amendmentAccount('remove');
 if(!Object.hasOwn(screens,screen)&&!amendmentStage&&!trunkStage&&!replaceStage&&!removalStage)return false;
 const navItems=[
  ['Главная','M1 11 12 1l11 10-2 2-9-8-9 8zm4 1 7-6 7 6v10h-5v-7h-4v7H5z'],
  ['Физ.лица','M12 1a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 11h4l4 5 4-5h4v12H4z'],
  ['Юр.лица','M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6M4 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5m16 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M7 12h10v9H7zM1 13h5v7H1zm17 0h5v7h-5z'],
  ['Заказы','M5 1h16v21H5v-3H2v-2h3v-3H2v-2h3V9H2V7h3zm2 2v17h12V3zM8 4h10v15H8z'],
  ['Сделки','M1 1h6v6H1zm8 0h6v6H9zm8 0h6v6h-6zM1 9h6v6H1zm8 0h6v6H9zm8 0h6v6h-6zM1 17h6v6H1zm8 0h6v6H9zm8 0h6v6h-6z'],
  ['База знаний','M6 1h12v7l-6 5-6-5zM3 9h4l5 6 5-6h4v14H3z']
 ];
 const icon=path=>`<svg class="crm-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
 const navigation=navItems.map(([label,path],i)=>{
  const text=`${icon(path)}${label}${i===4?'<b class="crm-badge">0</b>':''}`;
  const active=(screen==='home'?i===0:i===3)?'crm-current':'';
  return screen==='home'&&i===3?button(text,'data-next aria-label="Заказы"'):demoBtn(text,active,label);
 }).join('');
 const panel=document.createElement('section');
 panel.className='crm-work';
 panel.innerHTML=style+`<header><nav aria-label="Разделы CRM">${navigation}</nav><div class="crm-header-right">${demoBtn(icon('M12 2a2 2 0 0 1 2 2c4 1 5 4 5 9l2 4v2H3v-2l2-4c0-5 1-8 5-9a2 2 0 0 1 2-2m-3 18h6a3 3 0 0 1-6 0'),'crm-quiet','Уведомления')}${demoBtn(user+' ▾','crm-quiet','Меню пользователя')}</div></header><div class="crm-content">${amendmentStage||trunkStage||replaceStage||removalStage?amendmentDetails():screens[screen]}</div>`;
 parent.append(panel);
 const editor=!!parent.closest('[inert]');
 const find=selector=>panel.querySelector(selector);
 const field=name=>find('[name="'+name+'"]');
 const value=name=>field(name)?.value||'';
 const checked=name=>find('[name="'+name+'"]:checked');
 const findDialog=name=>find('[data-dialog="'+name+'"]');
 const packageTargetSelector='[name="replacementOffer"][value="'+targetPackage+'"]';
 function renderPackages(){
  const first=packagePage*packagePageSize, total=packageMatches.length;
  find('[data-package-rows]').innerHTML=packageRows();
  find('[data-package-range]').textContent=total?(first+1)+' – '+Math.min(first+packagePageSize,total)+' из '+total:'0 предложений';
  find('[data-package-page="-1"]').disabled=packagePage===0;
  find('[data-package-page="1"]').disabled=first+packagePageSize>=total;
  setHint(packageTargetSelector);
  if(backdropStyle)fitDialogs();
 }
 function searchPackages(clear=false){
  if(clear)field('packageSearch').value='';
  const term=value('packageSearch').trim().toLocaleLowerCase();
  packageMatches=packages.filter(({name})=>name.toLocaleLowerCase().includes(term));
  packagePage=0;
  renderPackages();
 }
 function showAccountProducts(){
  find('[data-account-summary]').hidden=true;
  find('[data-account-order-list]').hidden=true;
  find('[data-account-tab]').classList.remove('crm-current');
  find('[data-account-product-list]').hidden=false;
  find('[data-account-products]').classList.add('crm-current');
 }
 let backdropStyle;
 function fitDialogs(){
  const frame=panel.getBoundingClientRect();
  const task=document.getElementById('task-banner');
  const taskBottom=task&&!task.hidden?task.getBoundingClientRect().bottom:0;
  const top=Math.max(0,frame.top+10,taskBottom+10);
  const bottom=Math.max(0,window.innerHeight-frame.bottom+10);
  const space=Math.max(0,window.innerHeight-top-bottom);
  panel.style.setProperty('--crm-dialog-top',top+'px');
  panel.style.setProperty('--crm-dialog-bottom',bottom+'px');
  panel.style.setProperty('--crm-dialog-space',space+'px');
  for(const [name,contentSelector,maxZoom] of [
   ['offer','[data-offer-content]',0.875],['address','[data-address-content]',0.9],
   ['replace-offer','[data-replacement-content]',0.9]
  ]){
   const dialog=findDialog(name);
   const content=dialog?.open?dialog.querySelector(contentSelector):null;
   if(!content)continue;
   content.style.zoom='1';
   const height=content.scrollHeight;
   content.style.zoom=String(height&&space>2?Math.min(maxZoom,(space-2)/height):maxZoom);
  }
  const clip='.crm-work dialog::backdrop{clip-path:inset('+Math.max(0,frame.top,taskBottom)+'px 0 '+Math.max(0,window.innerHeight-frame.bottom)+'px)}';
  if(backdropStyle.textContent!==clip)backdropStyle.textContent=clip;
 }
 const showDialog=name=>{
  const dialog=findDialog(name);
  if(!dialog||dialog.open)return;
  if(editor||typeof dialog.showModal!=='function'){
   dialog.classList.add('crm-editor-modal');
   dialog.setAttribute('open','');
  }else{
   if(!backdropStyle){
    backdropStyle=document.createElement('style');
    panel.append(backdropStyle);
    if(typeof ResizeObserver==='function'){
     const observer=new ResizeObserver(()=>{
      if(panel.isConnected)fitDialogs();
      else observer.disconnect();
     });
     observer.observe(panel);
     const task=document.getElementById('task-banner');
     if(task)observer.observe(task);
    }
   }
   fitDialogs();
   dialog.showModal();
   if(['address','offer','replace-offer'].includes(name))fitDialogs();
  }
 };
 const setHint=selector=>{
  panel.querySelector('[data-hint]')?.removeAttribute('data-hint');
  if(learn)find(selector)?.setAttribute('data-hint','');
 };
 const addressFields=[
  ['branch',value=>value==='г.Семей','Выберите подразделение «г.Семей».'],
  ['district',Boolean,'Выберите район.'],
  ['townType',value=>value==='Город','Выберите тип населённого пункта «Город».'],
  ['town',Boolean,'Укажите населённый пункт.'],
  ['streetType',value=>value==='Улица','Выберите тип «Улица».'],
  ['street',Boolean,'Укажите улицу.'],
  ['house',value=>/^\d{1,4}$/.test(value)&&Number(value)>0,'Введите номер дома от 1 до 9999.']
 ];
 const expected={date:'10.12.2026',time:'До обеда',visit:'Требуется',reason:'Клиентский заказ',contact:'1-й Руководитель',...rules};
 const dateKey=text=>{
  const parts=/^(\d{2})\.(\d{2})\.(\d{2}|\d{4})$/.exec(text.trim());
  if(!parts)return '';
  const [,day,month,shortYear]=parts,year=shortYear.length===2?'20'+shortYear:shortYear;
  const date=new Date(Date.UTC(Number(year),Number(month)-1,Number(day)));
  return date.getUTCFullYear()===Number(year)&&date.getUTCMonth()+1===Number(month)&&date.getUTCDate()===Number(day)?year+month+day:'';
 };
 const matches=(key,actual,normalize=value=>value.trim().toLowerCase())=>
  typeof expected[key]!=='string'||!expected[key].trim()||normalize(actual)===normalize(expected[key]);
 const showError=(message,dialog)=>{
  const feedback=dialog?.querySelector('[data-feedback]');
  if(feedback)feedback.textContent=learn?message:'Неверное действие. Попробуйте ещё раз.';
  wrong(message);
 };
 const updateAddress=()=>{
  const first=addressFields.findIndex(([name,valid])=>!valid(value(name)));
  field('tariff').value=value('town')?'Семей (ГТС)':'';
  setHint(first<0?'[data-address-confirm]':'[name="'+addressFields[first][0]+'"]');
 };
 const openCatalog=()=>{
  find('[data-catalog]').hidden=false;
  find('[data-recommend-content]').hidden=true;
  find('[data-recommend]').classList.remove('crm-current');
  find('[data-simple]').classList.add('crm-current');
  setHint('[data-open="address"]');
  if(backdropStyle)fitDialogs();
 };
 let accountPage=0;
 let selectedOffer=-1;
 let replacementCategory='package';
 let variantSelected=false;
 const initialContact=removalStage?savedRemoval?.contactId:replaceStage?savedReplacement?.contactId:changeStage?(savedChange?.contactId||'director-1'):trunk.contactId;
 let contactType=contacts.some(([, ,key])=>key===initialContact)?initialContact:'';
 let addedProduct=savedChange?.product||'';
 let numberMethod=trunkStage?trunk.method:'';
 let calendarMonth=10;
 const changeCalendar=increment=>{
  calendarMonth=Math.max(10,Math.min(24,calendarMonth+increment));
  const month=new Date(2026,calendarMonth,1);
  find('[data-calendar-title]').textContent=month.toLocaleDateString('ru-RU',{month:'long',year:'numeric'}).replace(' г.','');
  const offset=(month.getDay()+6)%7;
  const days=new Date(2026,calendarMonth+1,0).getDate();
  const monthLabel=String(month.getMonth()+1).padStart(2,'0');
  const yearLabel=String(month.getFullYear()).slice(-2);
  const headings=['П','В','С','Ч','П','С','В'].map(day=>'<span>'+day+'</span>').join('');
  const buttons=Array.from({length:days},(_,index)=>{
   const day=index+1;
   const dayValue=String(day).padStart(2,'0')+'.'+monthLabel+'.'+yearLabel;
   const attrs='data-calendar-day="'+dayValue+'" aria-label="'+dayValue+'"';
   return button(day,attrs+(calendarMonth===10?(day<30?' disabled':' aria-current="date"'):''));
  }).join('');
  find('[data-calendar-grid]').innerHTML=headings+'<span></span>'.repeat(offset)+buttons;
  find('[data-calendar-month="-1"]').disabled=calendarMonth===10;
  find('[data-calendar-month="1"]').disabled=calendarMonth===24;
 };
 const toggleCalendar=open=>{
  const calendar=find('[data-calendar]');
  calendar.hidden=!open;
  find('[data-calendar-toggle]').setAttribute('aria-expanded',String(open));
  if(open){
   changeCalendar(0);
   calendar.classList.toggle('crm-calendar-up',find('[data-calendar-toggle]').getBoundingClientRect().bottom>window.innerHeight-315);
  }
 };
 const selected=key=>Array.from(panel.querySelectorAll('[name="amend-'+key+'"]:checked'),input=>Number(input.value));
 const matchesServices=(key,values)=>[rules[key+'1'],rules[key+'2']].filter(Boolean)
  .every(label=>values.some(i=>catalog[key][i]===label));
 const required=(key,values)=>{
  if(values.length!==2){wrong('Выберите ровно две позиции.');return false;}
  if(!matchesServices(key,values)){wrong('Проверьте выбранные услуги по заданию.');return false;}
  return true;
 };
 const servicesReady=()=>{
  const services=selected('services');
  return services.length===2&&matchesServices('services',services);
 };
 const changeAmendTab=key=>{
  for(const tab of panel.querySelectorAll('[data-amend-tab]')){
   const on=tab.dataset.amendTab===key;
   tab.classList.toggle('crm-current',on);
   tab.setAttribute('aria-selected',String(on));
  }
  for(const section of panel.querySelectorAll('[data-amend-panel]'))section.hidden=section.dataset.amendPanel!==key;
  if(key==='once')setHint('[data-amend-add]');
  if(key==='main')setHint(screen==='amend-submit'?'[data-amend-process]':'[data-amend-save]');
 };
 const trunkCustomer=()=>({
  contactId:contactType,date:value('date'),time:value('time'),visit:value('visit'),reason:value('reason'),dealer:value('dealer')
 });
 const validateTrunkCustomer=()=>{
  const checks=[
   [contactType,'Выберите контактный телефон.'],
   [dateKey(value('date')),'Укажите корректную дату инсталляции.'],
   [value('time'),'Укажите время инсталляции.'],
   [value('visit'),'Укажите, требуется ли выезд инсталлятора.'],
   [value('reason'),'Укажите причину создания заказа.']
  ];
  const failed=checks.find(([valid])=>!valid);
  if(failed)wrong(failed[1]);
  return !failed;
 };
 const originalDate='10.12.2026';
 const offerChange=()=>({payer:value('payer'),contactId:contactType,date:value('date'),visit:value('visit'),product:addedProduct});
 const changeChecks={
  payer:[()=>catalog.payers.includes(value('payer'))&&matches('payer',value('payer')),'Выберите нового плательщика по заданию.'],
  contactId:[()=>contactType&&contactType!=='director-1'&&matches('contactId',contactType),'Измените контактный телефон по заданию.'],
  visit:[()=>value('visit')&&matches('visit',value('visit')),'Укажите выезд инсталлятора по заданию.'],
  date:[()=>dateKey(value('date'))&&dateKey(value('date'))!==dateKey(originalDate)&&matches('date',value('date'),dateKey),'Введите новую дату инсталляции по заданию.'],
  changeProduct:[()=>catalog.changeProducts.includes(addedProduct)&&matches('changeProduct',addedProduct),'Добавьте позицию заказа по заданию.']
 };
 const updateOfferChange=()=>{
  for(const [key,[valid]] of Object.entries(changeChecks))if(valid())advance(key);
  const pending=Object.entries(changeChecks).find(([, [valid]])=>!valid())?.[0];
  setHint(({payer:'[data-open="payer"]',contactId:'[data-open="contact"]',visit:'[name="visit"]',date:'[name="date"]',changeProduct:'[data-open="change-position"]'})[pending]||'[data-amend-save]');
 };
 const reservedNumber=()=>value('productNumber');
 const removalFields=['refusal','email','date','time','cancelService','visit','reason','dealer','comment'];
 const removalLabels={
  refusal:'причину отказа',email:'контактный email',date:'дату',time:'время',cancelService:'услугу при отмене',visit:'выезд инсталлятора',
  reason:'причину создания заказа',dealer:'дилера',comment:'комментарий'
 };
 const validRemovalField=key=>{
  const entered=value(key).trim();
  if(!entered)return false;
  if(key==='refusal'&&!catalog.removalReasons.includes(entered))return false;
  if(key==='cancelService'&&!catalog.cancellationServices.includes(entered))return false;
  if(key==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entered))return false;
  if(key==='date'&&!dateKey(entered))return false;
  return key==='date'?matches(key,entered,dateKey):matches(key,entered);
 };
 const updateRemovalHint=()=>{
  for(const key of removalFields)if(validRemovalField(key))advance(key);
  const pending=removalFields.find(key=>!validRemovalField(key));
  setHint(!contactType?'[data-open="contact"]':pending==='dealer'?'[data-open="dealer"]':pending?'[name="'+pending+'"]':'[data-amend-save]');
 };
 if(removalStage){
  field('orderAddress').value=field('newAddress').value='Город г. Семей, ул. Абая, дом 12';
  if(contactType)field('contact').value=phone(contacts.findIndex(([, ,key])=>key===contactType));
  if(savedRemoval)for(const key of removalFields)field(key).value=savedRemoval[key]||'';
  if(removalEditing){
   updateRemovalHint();
   panel.addEventListener('change',event=>{if(removalFields.includes(event.target.name))updateRemovalHint();});
  }else setHint('[data-amend-process]');
 }
 const updateReplacementHint=()=>setHint(!reservedNumber()?'[data-open="number"]':!contactType?'[data-open="contact"]':'[data-amend-save]');
 if(replaceStage){
  field('orderAddress').value=field('newAddress').value='Город г. Семей, ул. Абая, дом 12';
  field('productNumber').value=numbers.includes(savedReplacement?.number)?savedReplacement.number:'';
  if(contactType)field('contact').value=phone(contacts.findIndex(([, ,key])=>key===contactType));
  if(replaceEditing)updateReplacementHint();
  else setHint('[data-amend-process]');
 }
 if(replaceCatalog){
  showAccountProducts();
  showDialog(screen);
  setHint(screen==='replace-offer'?packageTargetSelector:'[data-replace-confirm]');
 }
 const selectReplacement=radio=>{
  if(screen!=='replace-offer'||radio?.name!=='replacementOffer'||radio.value!==targetPackage)return;
  advance('replacement');
  setHint('[data-replace-proceed]');
 };
 if(screen==='replace-offer'){
  panel.addEventListener('change',event=>selectReplacement(event.target));
  panel.addEventListener('keydown',event=>{
   if(event.key==='Enter'&&event.target.name==='packageSearch'){event.preventDefault();searchPackages();}
  });
 }
 if(changeStage){
  field('payer').value=savedChange?.payer||account;
  field('contact').value=phone(contacts.findIndex(([, ,key])=>key===contactType));
  field('orderAddress').value=field('newAddress').value='Город г. Семей, ул. Абая, дом 12';
  field('date').value=savedChange?.date||originalDate;
  field('visit').value=savedChange?.visit||'';
  if(changeEditing){
   setHint('[data-open="payer"]');
   panel.addEventListener('change',event=>{
    if(['date','visit'].includes(event.target.name))updateOfferChange();
   });
  }else setHint('[data-amend-process]');
 }
 if(trunkStage){
  const stepAddress='Город г. Семей, ул. Абая, дом 12';
  field('orderAddress').value=field('newAddress').value=stepAddress;
  field('date').value=trunk.date||'30.11.26';
  field('time').value=trunk.time||'До обеда';
  field('visit').value=trunk.visit||'';
  field('reason').value=trunk.reason||'';
  field('dealer').value=trunk.dealer||'';
  if(contactType)field('contact').value=phone(contacts.findIndex(([, ,key])=>key===contactType));
  if(screen!=='trunk-client'){
   field('trunkModification').value=trunk.modification||'';
   field('productNumber').value=numbers.includes(trunk.number)?trunk.number:'';
  }
  setHint(screen==='trunk-client'?'[data-open="contact"]':screen==='trunk-number'?'[name="trunkModification"]':'[data-amend-process]');
  panel.addEventListener('change',event=>{
   if(event.target.name==='trunkModification'){
    field('productNumber').value='';
    numberMethod='';
    setHint('[data-trunk-auto]');
    if(screen==='trunk-number'&&catalog.trunk.includes(event.target.value)&&matches('trunkModification',event.target.value))advance('modification');
   }
   if(screen==='trunk-client'&&event.target.name==='visit'){setHint('[name="reason"]');if(event.target.value)advance('visit');}
   if(screen==='trunk-client'&&event.target.name==='reason'){setHint('[data-open="trunk-position"]');if(event.target.value)advance('reason');}
  });
 }
 if(['account-amend','account-trunk','account-replace','account-remove'].includes(screen))setHint('[data-account-products]');
 if(amendmentStage&&!changeStage){
  const assigned=screen==='amend-services'?'services':screen==='amend-once'?'once':'';
  setHint(assigned?'[data-amend-tab="'+assigned+'"]':'[data-amend-process]');
  panel.addEventListener('change',event=>{
   if(screen==='amend-services'&&event.target.name==='amend-services'&&servicesReady()){
    setHint('[data-amend-tab="main"]');
    advance('services-selected');
   }
  });
 }
 if(screen==='home'||screen==='orders')setHint('[data-next]');
 if(screen==='account')setHint('[data-account-orders]');
 if(screen==='offer'){
  showDialog('offer');
  setHint('[data-simple]');
 }
 if(screen==='review'){
  showDialog('offer');
  openCatalog();
  selectedOffer=0;
  field('connection').value=address;
  find('[data-offer="0"]').setAttribute('aria-pressed','true');
  find('[data-proposal]').disabled=false;
  showDialog('review');
  setHint('[data-variant-select]');
 }
 if(screen==='details'){
  field('orderAddress').value=field('newAddress').value=typeof address==='string'?address.slice(0,120):'';
  setHint('[name="date"]');
  panel.addEventListener('change',event=>{
   const {name,value}=event.target;
   if(name==='date'&&dateKey(value)&&matches('date',value,dateKey))advance('date');
   if(['time','visit','reason'].includes(name)&&value&&matches(name,value))advance(name);
  });
 }
 panel.addEventListener('change',event=>{
  if(!event.target.closest('[data-dialog="address"]'))return;
  const i=addressFields.findIndex(([name])=>name===event.target.name);
  if(i>=0&&event.target.name!=='house')for(const [name] of addressFields.slice(i+1))field(name).value='';
  updateAddress();
 });
 panel.addEventListener('keydown',event=>{
  if(screen!=='details'&&!trunkStage&&!changeEditing&&!removalEditing)return;
  if(event.target===field('date')&&event.key==='ArrowDown'){
   event.preventDefault();
   toggleCalendar(true);
  }else if(event.key==='Escape'&&!find('[data-calendar]').hidden){
   toggleCalendar(false);
   field('date').focus();
  }
 });
 panel.addEventListener('click',event=>{
  const target=event.target;
  if((screen==='details'||trunkStage||changeEditing||removalEditing)&&!target.closest('.crm-calendar-anchor'))toggleCalendar(false);
  const radio=target.closest('[data-radio-row]')?.querySelector('input[type="radio"]');
  if(radio){
   radio.checked=true;
   selectReplacement(radio);
  }
  const control=target.closest('button')||target.closest('[data-product-row]')?.querySelector('[data-offer],[data-variant-select]');
  if(!control||!panel.contains(control)||control.disabled||control.getAttribute('aria-disabled')==='true')return;
  const data=control.dataset;
  const dialog=control.closest('dialog');
  if('next' in data){next();return;}
  if('accountProducts' in data){
   showAccountProducts();
   setHint(screen==='account-remove'?'[data-offer-remove]':screen==='account-replace'?'[data-offer-replace]':'[data-amend-edit]');
   advance('products');
   return;
  }
  if('amendEdit' in data){next(undefined,{});return;}
  if('offerReplace' in data){next(undefined,{});return;}
  if('offerRemove' in data){next(undefined,{});return;}
  if('replaceTab' in data){
   const type=data.replaceTab;
   if(type===replacementCategory)return;
   replacementCategory=type;
   for(const tab of dialog.querySelectorAll('[data-replace-tab]')){
    const active=tab.dataset.replaceTab===type;
    tab.classList.toggle('crm-current',active);
    tab.setAttribute('aria-selected',String(active));
   }
   for(const block of dialog.querySelectorAll('[data-replace-panel]'))block.hidden=block.dataset.replacePanel!==type;
   for(const radio of dialog.querySelectorAll('[name="replacementOffer"]'))radio.checked=false;
   setHint(type==='package'?packageTargetSelector:'[data-replace-tab="package"]');
   if(backdropStyle)fitDialogs();
   return;
  }
  if('packageSearch' in data||'packageClear' in data){searchPackages('packageClear' in data);return;}
  if('packagePage' in data){
   const last=Math.max(0,Math.ceil(packageMatches.length/packagePageSize)-1);
   packagePage=Math.max(0,Math.min(last,packagePage+Number(data.packagePage)));
   renderPackages();
   return;
  }
  if('replaceProceed' in data){
   if(replacementCategory!=='package'||checked('replacementOffer')?.value!==targetPackage){
    showError('Выберите пакетное предложение по заданию.',dialog);
    return;
   }
   next();
   return;
  }
  if('replaceConfirm' in data){next();return;}
  if('amendTab' in data){
   if(data.amendTab==='once'&&screen==='amend-services'){wrong('Сначала сохраните дополнительные сервисы.');return;}
   if(data.amendTab==='services'&&screen!=='amend-services'){wrong('Дополнительные сервисы уже сохранены.');return;}
   changeAmendTab(data.amendTab);
   if(screen==='amend-services'){
    if(data.amendTab==='services')advance('services-tab');
    if(data.amendTab==='main'&&servicesReady())advance('back-to-order');
   }
   if(screen==='amend-once'){
    if(data.amendTab==='once')advance('once-tab');
    if(data.amendTab==='main'&&selectedOnce.length===2)advance('back-to-order');
   }
   return;
  }
  if('amendAdd' in data){
   if(screen!=='amend-once')return;
   for(const input of panel.querySelectorAll('[name="amend-once"]'))input.checked=selectedOnce.includes(Number(input.value));
   showDialog('amend-once');
   setHint('[data-amend-confirm]');
   advance('add-once');
   return;
  }
  if('amendConfirm' in data){
   const choices=selected('once');
   if(!required('once',choices))return;
   selectedOnce=choices;
   find('[data-amend-items]').innerHTML=onceRows();
   dialog.close();
   setHint('[data-amend-tab="main"]');
   advance('once-added');
   return;
  }
  if('trunkAddPosition' in data){
   if(value('trunkPosition')!==trunkName){wrong('Выберите позицию «'+trunkName+'».');return;}
   if(!validateTrunkCustomer())return;
   dialog.close();
   next(undefined,{trunk:trunkCustomer()});
   return;
  }
  if('changeAddPosition' in data){
   const selectedProduct=value('changeProduct');
   if(!catalog.changeProducts.includes(selectedProduct)||!matches('changeProduct',selectedProduct)){
    showError('Выберите позицию заказа по заданию.',dialog);
    return;
   }
   const items=find('[data-change-items]');
   items.querySelector('[data-added-position]')?.remove();
   items.insertAdjacentHTML('beforeend',changePositionRow(selectedProduct));
   addedProduct=selectedProduct;
   dialog.close();
   updateOfferChange();
   return;
  }
  if('trunkAuto' in data){
   if(!catalog.trunk.includes(value('trunkModification'))){wrong('Выберите модификацию.');return;}
   field('productNumber').value=numbers[Math.floor(Math.random()*numbers.length)]||'';
   numberMethod='auto';
   if((rules.trunkMethod||'auto')==='auto'&&matches('productNumber',value('productNumber')))advance('number');
   setHint('[data-amend-save]');
   return;
  }
  if('amendSave' in data){
   if(removalEditing){
    if(!contactType||!matches('contactId',contactType)){wrong('Выберите контактный телефон по заданию.');return;}
    const missing=removalFields.find(key=>!validRemovalField(key));
    if(missing){wrong('Укажите '+removalLabels[missing]+' по заданию.');return;}
    const details=Object.fromEntries(removalFields.map(key=>[key,value(key).trim()]));
    next(undefined,{removal:{contactId:contactType,...details}});
   }else if(replaceEditing){
    if(!numbers.includes(reservedNumber())||!matches('productNumber',reservedNumber())){wrong('Зарезервируйте номер нового продукта по заданию.');return;}
    if(!contactType||!matches('contactId',contactType)){wrong('Выберите контактный телефон по заданию.');return;}
    next(undefined,{replacement:{number:reservedNumber(),contactId:contactType}});
   }else if(changeEditing){
    const failed=Object.values(changeChecks).find(([valid])=>!valid());
    if(failed){wrong(failed[1]);return;}
    next(undefined,{offerChange:offerChange()});
   }else if(trunkStage){
    if(screen==='trunk-submit')return;
    if(screen==='trunk-client'){wrong('Сначала добавьте позицию заказа.');return;}
    if(!validateTrunkCustomer())return;
    const modification=value('trunkModification'),number=value('productNumber');
    if(!catalog.trunk.includes(modification)||!matches('trunkModification',modification)){wrong('Проверьте модификацию в колонке «Продуктовое предложение».');return;}
    if(!numbers.includes(number)){wrong('Выберите номер продукта.');return;}
    const method=rules.trunkMethod||'auto';
    if(numberMethod!==method){wrong(method==='manual'?'Выберите номер продукта вручную из списка.':'Используйте автоматическое получение номера.');return;}
    if(!matches('productNumber',number)){wrong('Проверьте номер продукта по заданию.');return;}
    next(undefined,{trunk:{...trunkCustomer(),modification,number,method:numberMethod}});
   }else if(screen==='amend-services'){
    const services=selected('services');
    if(required('services',services))next(undefined,{services});
   }else if(screen==='amend-once'){
    if(required('once',selectedOnce))next(undefined,{services:selectedServices,once:selectedOnce});
   }
   return;
  }
  if('amendProcess' in data){
   if(removalStage){
    if(!savedRemoval||removalEditing){wrong('Сначала заполните поля и сохраните заказ на снятие.');return;}
    next();
    return;
   }
   if(replaceStage){
    if(!savedReplacement||replaceEditing){wrong('Сначала сохраните заказ с номером продукта и контактом.');return;}
    next();
    return;
   }
   if(changeStage){
    if(!savedChange||changeEditing){wrong('Сначала измените и сохраните заказ.');return;}
    next();
    return;
   }
   if(screen!=='amend-submit'&&screen!=='trunk-submit'){wrong(trunkStage?'Сначала добавьте позицию, укажите номер продукта и сохраните заказ.':'Сначала добавьте услуги и сохраните заказ.');return;}
   next(undefined,{});
   return;
  }
  if('close' in data){dialog.close();return;}
  if('pageAccounts' in data){
   accountPage=Math.max(0,Math.min(lastAccountPage,accountPage+Number(data.pageAccounts)));
   find('[data-account-rows]').innerHTML=accountRows(accountPage);
   find('[data-account-range]').textContent=accountRange(accountPage);
   find('[data-page-accounts="-1"]').disabled=accountPage===0;
   find('[data-page-accounts="1"]').disabled=accountPage===lastAccountPage;
   return;
  }
  if('accountOrders' in data){
   find('[data-account-products]')?.classList.remove('crm-current');
   const productList=find('[data-account-product-list]');
   if(productList)productList.hidden=true;
   find('[data-account-summary]').hidden=true;
   find('[data-account-order-list]').hidden=false;
   find('[data-account-tab]').classList.remove('crm-current');
   control.classList.add('crm-current');
   setHint('[data-next]');
   if(screen==='account')advance('orders-tab');
   return;
  }
  if('simple' in data){openCatalog();if(screen==='offer')advance('catalog');return;}
  if('open' in data){
   if(data.open==='trunk-position'&&!validateTrunkCustomer())return;
   if(data.open==='number'&&trunkStage&&!catalog.trunk.includes(value('trunkModification'))){wrong('Выберите модификацию.');return;}
   showDialog(data.open);
   if(data.open==='address')updateAddress();
   if(data.open==='number')field('productNumberOption').value=value('productNumber');
   if(data.open==='change-position')field('changeProduct').value=addedProduct;
   if(screen==='offer'&&data.open==='address')advance('address-dialog');
   if(screen==='trunk-client'&&data.open==='trunk-position')advance('position-dialog');
   return;
  }
  if('addressConfirm' in data){
   const missing=addressFields.find(([name,valid])=>!valid(value(name)));
   if(missing){showError(missing[2],dialog);return;}
   if(!matches('street',value('street'))||!matches('house',value('house'),Number)){
    showError('Проверьте улицу и номер дома по заданию.',dialog);return;
   }
   dialog.querySelector('[data-feedback]').textContent='';
   const flat=Number(value('flat'))>0?'кв. '+value('flat'):'кв. /';
   field('connection').value=`Город г.Семей Улица ${value('street')} дом ${value('house')}/ ${flat}`;
   dialog.close();
   setHint('[data-offer="0"]');
   advance('address');
   return;
  }
  if('offer' in data){
   if(!value('connection')){showError('Сначала укажите адрес подключения.',dialog);return;}
   find('[data-offer][aria-pressed="true"]')?.setAttribute('aria-pressed','false');
   control.setAttribute('aria-pressed','true');
   selectedOffer=Number(data.offer);
   find('[data-proposal]').disabled=false;
   setHint('[data-proposal]');
   if(screen==='offer'&&selectedOffer===0)advance('offer-selected');
   return;
  }
  if('proposal' in data){
   if(selectedOffer!==0){showError('Выберите верхнее продуктовое предложение.',dialog);return;}
   if(screen==='review')showDialog('review');
   else next(value('connection'));
   return;
  }
  if('variantSelect' in data){
   variantSelected=true;
   control.setAttribute('aria-pressed','true');
   setHint('[data-variant]');
   advance('variant');
   return;
  }
  if('variant' in data){
   if(!variantSelected){showError('Выберите строку предложения.',dialog);return;}
   next(value('connection'));return;
  }
  if('calendarToggle' in data){toggleCalendar(find('[data-calendar]').hidden);return;}
  if('calendarMonth' in data){changeCalendar(Number(data.calendarMonth));return;}
  if('calendarDay' in data){
   field('date').value=data.calendarDay;toggleCalendar(false);field('date').focus();setHint('[name="time"]');
   if(screen==='details'&&matches('date',data.calendarDay,dateKey))advance('date');
   if(changeEditing)updateOfferChange();
   if(removalEditing)updateRemovalHint();
   return;
  }
  if('searchDealer' in data||'clearDealer' in data||'searchPayer' in data||'clearPayer' in data){
   const type='searchPayer' in data||'clearPayer' in data?'payer':'dealer';
   const searchName=type+'Search';
   if('clearDealer' in data||'clearPayer' in data)field(searchName).value='';
   const term=value(searchName).trim().toLowerCase();
   const rows=[...dialog.querySelectorAll('[data-radio-row]')];
   rows.forEach(row=>{
    row.hidden=!row.textContent.toLowerCase().includes(term);
    if(row.hidden)row.querySelector('input').checked=false;
   });
   find('[data-no-'+type+']').hidden=rows.some(row=>!row.hidden);
   return;
  }
  if('choose' in data){
   if(data.choose==='payer'){
    const payer=checked('payerOption')?.value;
    if(!catalog.payers.includes(payer)||!matches('payer',payer)){
     showError('Выберите плательщика по заданию.',dialog);
     return;
    }
    field('payer').value=payer;
    updateOfferChange();
   }else if(data.choose==='number'){
    const selected=value('productNumberOption');
    if(!numbers.includes(selected)){showError('Выберите номер продукта.',dialog);return;}
    if(replaceEditing&&!matches('productNumber',selected)){showError('Выберите номер продукта по заданию.',dialog);return;}
    field('productNumber').value=selected;
    if(replaceEditing){
     find('[data-reservation]').textContent='Зарезервирован';
     advance('number');
     updateReplacementHint();
    }
    if(trunkStage){
     numberMethod='manual';setHint('[data-amend-save]');
     if(rules.trunkMethod==='manual'&&matches('productNumber',selected))advance('number');
    }else if(screen==='details'&&matches('productNumber',selected))advance('number');
   }else if(data.choose==='dealer'){
    if(!checked('dealerOption')){showError('Выберите дилера.',dialog);return;}
    field('dealer').value=checked('dealerOption').value;
    if(screen==='details'&&matches('dealer',value('dealer')))advance('dealer');
    if(removalEditing)updateRemovalHint();
   }else{
    if(!checked('contactOption')){showError('Выберите контакт.',dialog);return;}
    const selection=checked('contactOption').value;
    if(changeEditing&&(selection==='director-1'||!matches('contactId',selection))){
     showError('Выберите новый контакт по заданию.',dialog);return;
    }
    if((replaceEditing||removalEditing)&&!matches('contactId',selection)){showError('Выберите контакт по заданию.',dialog);return;}
    contactType=selection;
    field('contact').value=phone(contacts.findIndex(([, ,key])=>key===contactType));
    if(screen==='trunk-client'){setHint('[name="visit"]');advance('contact');}
    if(changeEditing)updateOfferChange();
    if(replaceEditing){advance('contact');updateReplacementHint();}
    if(removalEditing){advance('contact');updateRemovalHint();}
    if(screen==='details'){
     const role=contacts.find(([, ,key])=>key===contactType)?.[0]||'';
     if(expected.contactId?contactType===expected.contactId:role&&matches('contact',role))advance('contact');
    }
   }
   dialog.querySelector('[data-feedback]').textContent='';
   dialog.close();return;
  }
  if('process' in data){
   const contactRole=contacts.find(([, ,key])=>key===contactType)?.[0]||'';
   const checkName=typeof expected.contactId==='string'&&expected.contactId!=='';
   const checks=[
    [dateKey(value('date'))&&matches('date',value('date'),dateKey),'Укажите корректную дату инсталляции по заданию.'],
    [value('time')&&matches('time',value('time')),'Проверьте время инсталляции.'],
    [value('visit')&&matches('visit',value('visit')),'Укажите, требуется ли выезд инсталлятора, по заданию.'],
    [value('reason')&&matches('reason',value('reason')),'Проверьте причину создания заказа.'],
    [value('dealer')&&matches('dealer',value('dealer')),'Проверьте выбранного дилера.'],
    [checkName?contactType===expected.contactId:contactRole&&matches('contact',contactRole),checkName?'Проверьте ФИО контактного лица.':'Проверьте роль контактного лица.'],
    [matches('productNumber',value('productNumber')),'Проверьте номер продукта в позициях заказа.']
   ];
   const failed=checks.find(([valid])=>!valid);
   if(failed){showError(failed[1]);return;}
   next();
  }
 });
 return true;
}
root.ScenaCRM={mountCRM,addressStreets,productNumbers,contactRows,amendmentCatalog,migrateStreetRules};
})(typeof window!=='undefined'?window:globalThis);
