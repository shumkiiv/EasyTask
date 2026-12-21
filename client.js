window.__ModuleLoader__.load({id:'@local/task-panel',factory:require=>{
 const React=require('react'),h=React.createElement,{useState,useEffect,useRef}=React;
 const panelVersion='0.3.96';
 const suggestionUrl='https://github.com/shumkiiv/EasyTask/issues/new';
 const labels={
  ru:{panelPage:'Панель',planStageName:'Этап',planStageRange:'Этапы',planStageTotal:'Всего',eventNames:{completed:'Ход завершён',waiting:'Модель ждёт ответа или подтверждения',error:'Ошибка выполнения'},eventChannels:{desktop:'На рабочем столе',sound:'Звук'},toneNames:{'two-tone':'Короткий сигнал — две ноты','three-tone':'Звонкий сигнал — три ноты',arpeggio:'Перелив — четыре ноты',triangle:'Мягкий колокольчик','low-alert':'Низкий сигнал — две ноты вниз'},previewTone:'Прослушать',previousCustomTone:'Мой звук из настроек напоминаний',briefDeliveryHint:'«Выполнить» отправит сформулированную задачу с вложениями из чата.',briefSendPlan:'Отправить на планирование',briefSubmitUnavailable:'Из этого черновика нельзя отправить поручение напрямую. Можно вставить текст для проверки.',closeNotifications:'Закрыть',notificationAutosave:'Настройки сохраняются сразу',notificationPending:'Разрешение не выдано. Если запрос не появился, разрешите уведомления для этого сайта в браузере.',notificationInsecure:'Откройте Harness по HTTPS или через локальный адрес запуска.',notificationSent:'Тест передан браузеру. Если баннера нет, проверьте центр уведомлений Windows и режим «Не беспокоить».',notificationSendFailed:'Браузер не принял тестовое уведомление. Проверьте разрешение для этого сайта.',desktopOnCompletion:'Системное уведомление',soundOnCompletion:'Звуковой сигнал',inferBrief:'Необязательные детали можно оставить пустыми. Агент сверит их с контекстом перед работой.',briefLimits:'Лимиты (необязательно)',briefMinutes:'Время активной работы, мин',briefRounds:'Автоматические ходы цели',positiveLimit:'Укажите положительное целое число или оставьте поле пустым.',briefRoles:'Модели и усилия по ролям (необязательно)',inferRoles:'Укажите только нужные роли. Остальные наследуют текущую цепочку, сохранённый выбор или доступную модель по умолчанию.',plannerRole:'Планировщик',implementerRole:'Исполнитель',testerRole:'Тестировщик',reviewerRole:'Ревьюер',panel:'EasyTask — Лёгкая задача',progress:'Готовность по этапам',accepted:'Принято',verification:'Ждёт приёмки',in_progress:'В работе',partial:'Частично',planned:'Не начато',blocked:'Заблокировано',unknown:'Нет оценки',of:'из',noProgress:'Статусы этапов пока не сохранены. Это не означает нулевую готовность.',historical:'Сохранённая историческая оценка',updated:'Обновлено',review:'Источники или оценка требуют сверки.',details:'Этапы и основания',countNote:'Один сегмент соответствует этапу. Объём этапов может различаться; счётчик не заменяет итоговую приёмку.',scope:'План',proof:'Основания',settings:'Настройки',budget:'Бюджет',budgetUnknown:'Достоверный учёт пока недоступен',remaining:'Осталось времени',timeReserve:'Запас времени',cycles:'Проходы',request:'Текущий запрос',lastRequest:'Последний запрос',paused:'На паузе',running:'Работает',loading:'Загружаю…',connection:'Нет актуального ответа сервера. Сохранённые данные не изменены.',failed:'Действие не подтверждено. Состояние перечитано.',save:'Сохранить',cancel:'Отмена',language:'Язык',auto:'Автоматически',showProgress:'Показывать готовность',showBudget:'Показывать бюджет',showTiming:'Показывать время запроса',settingsHint:'Эти настройки меняют только отображение панели.',adjust:'Изменить лимиты',hours:'Лимит времени, часы',limitCycles:'Лимит проходов',adjustHint:'Фактические ограничения и разрешения проверяет подключённый адаптер.',defer:'Добавить после текущего шага',extraHours:'Добавить времени, часы',extraCycles:'Добавить проходов',resumeAfter:'Продолжить задачу после применения',deferred:'Отложенное изменение бюджета',deferredStatus:'Статус',shortHours:'ч',shortCycles:'проходов',deferredStates:{waiting:'Ожидает',queued:'В очереди',applying:'Применяется',applied:'Применено',cancelled:'Отменено',conflict:'Конфликт',suspended:'Приостановлено',failed:'Ошибка',uncertain:'Требует сверки',waitingBoundary:'Ожидает границы шага'},confirm:'Подтвердите действие с бюджетом текущей задачи.',brief:'Сформулировать задачу',goal:'Что нужно сделать?',context:'Где и с чем работать?',done:'Готово, когда…',limits:'Разрешения и ограничения',mode:'Результат',execute:'Выполнить',plan:'Только план',insert:'Вставить в сообщение',draftHint:'Текст попадёт в черновик. Отправите его сами.',draftChanged:'Черновик изменился. Откройте форму ещё раз.',sync:'Сверить по плану',draftReady:'Сообщение подготовлено в поле ввода.',stateChanged:'Настройки изменились в другой вкладке. Перечитайте состояние.',pending:'Выполняется…',unknownTime:'неизвестно'},
  en:{panelPage:'Panel',planStageName:'Stage',planStageRange:'Stages',planStageTotal:'Total',eventNames:{completed:'Turn complete',waiting:'Waiting for an answer or approval',error:'Execution error'},eventChannels:{desktop:'On the desktop',sound:'Sound'},toneNames:{'two-tone':'Short two-note chime','three-tone':'Bright three-note chime',arpeggio:'Four-note ripple',triangle:'Soft bell','low-alert':'Low descending alert'},previewTone:'Preview',previousCustomTone:'My custom sound from reminder settings',briefDeliveryHint:'Execute sends the prepared task with your chat attachments.',briefSendPlan:'Send for planning',briefSubmitUnavailable:'This draft cannot be submitted directly. Insert the text to review it first.',closeNotifications:'Close',notificationAutosave:'Settings save automatically',notificationPending:'Permission is pending. If no prompt appears, allow notifications for this site in your browser.',notificationInsecure:'Open Harness over HTTPS or through the local launcher address.',notificationSent:'Test sent to the browser. If no banner appears, check Windows Notification Center and Do not disturb.',notificationSendFailed:'The browser did not accept the test notification. Check site permissions.',desktopOnCompletion:'Desktop notification',soundOnCompletion:'Play a sound',inferBrief:'Leave optional details blank to infer them from context.',briefLimits:'Limits (optional)',briefMinutes:'Active work, minutes',briefRounds:'Automatic goal rounds',positiveLimit:'Enter a positive whole number or leave the field blank.',briefRoles:'Role models and effort (optional)',inferRoles:'Choose any roles. The rest inherit the current chain, saved defaults, or an available default model.',plannerRole:'Plan',implementerRole:'Implementation',testerRole:'Testing',reviewerRole:'Review',panel:'EasyTask',progress:'Stage progress',accepted:'Accepted',verification:'Awaiting acceptance',in_progress:'In progress',partial:'Partial',planned:'Not started',blocked:'Blocked',unknown:'Unassessed',of:'of',noProgress:'Stage status has not been reported. This does not mean zero progress.',historical:'Saved historical assessment',updated:'Updated',review:'The assessment or its sources need review.',details:'Stages and evidence',countNote:'One segment represents one stage. Stages may differ in size; this count is not final task acceptance.',scope:'Scope',proof:'Evidence',settings:'Settings',budget:'Budget',budgetUnknown:'Reliable accounting is not available yet',remaining:'Time remaining',timeReserve:'Time reserve',cycles:'Cycles',request:'Current request',lastRequest:'Last request',paused:'Paused',running:'Running',loading:'Loading…',connection:'No current server response. Saved data has not changed.',failed:'Action not confirmed. State was refreshed.',save:'Save',cancel:'Cancel',language:'Language',auto:'Automatic',showProgress:'Show progress',showBudget:'Show budget',showTiming:'Show request time',settingsHint:'These settings control the panel display.',adjust:'Set limits',limitsMenu:'Limits',newPeriod:'New period',add:'Add',hours:'Time limit, hours',limitCycles:'Cycle limit',adjustHint:'The connected adapter enforces actual limits and permissions.',defer:'Add after current step',extraHours:'Extra time, hours',extraCycles:'Extra cycles',resumeAfter:'Resume task after applying',deferred:'Deferred budget change',deferredStatus:'Status',shortHours:'h',shortCycles:'cycles',deferredStates:{waiting:'Waiting',queued:'Queued',applying:'Applying',applied:'Applied',cancelled:'Cancelled',conflict:'Conflict',suspended:'Suspended',failed:'Failed',uncertain:'Needs reconciliation',waitingBoundary:'Waiting for step boundary'},confirm:'Confirm this budget action for the current task.',brief:'Prepare task request',agents:'Agents',agentSetup:'Agent configuration',single:'Single route',chain:'Chain',lead:'Lead',implement:'Implementation',test:'Testing',check:'Acceptance',provider:'Provider',model:'Model',reasoning:'Reasoning',defaultEffort:'Default',saveDefault:'Save as default for future tasks',applyCurrent:'Apply to current task',lockedCurrent:'Only future defaults can be changed right now. Reopen settings in the main chat after all agents finish.',capabilityMissing:'Agent configuration is unavailable in this host.',agentLoadFailed:'Agent configuration could not be loaded.',invalidAgentChoice:'Choose an available provider and model for every route.',brief:'Prepare task request',goal:'What should be done?',context:'Where and with what?',done:'Done when…',limits:'Permissions and constraints',mode:'Result',execute:'Execute',plan:'Plan only',insert:'Insert into draft',draftHint:'Text goes into the draft. You send it yourself.',draftChanged:'The draft changed. Reopen this form.',sync:'Review plan status',draftReady:'Message prepared in the input field.',stateChanged:'Settings changed in another tab. Refresh the state.',pending:'Working…',unknownTime:'unknown'}
 };
 Object.assign(labels.ru,{appearance:'Внешний вид',balanced:'Сбалансированный',compact:'Компактный',detailed:'Подробный',remainingUnknown:'Остаток времени неизвестен',timeExhausted:'Лимит исчерпан',usedThisPeriod:'Использовано в этом периоде',limitUsed:'Лимит использован',accountingRunning:'Учёт идёт',accountingPaused:'Учёт на паузе',actions:'Действия',budgetActions:'Действия с бюджетом',limitsMenu:'Лимиты',newPeriod:'Новый период',add:'Добавить',agents:'Агенты',agentSetup:'Настройка агентов',single:'Один маршрут',chain:'Цепочка',lead:'Ведущий',implement:'Реализация',test:'Тестирование',check:'Приёмка',provider:'Провайдер',model:'Модель',reasoning:'Рассуждение',defaultEffort:'По умолчанию',saveDefault:'Сохранить как настройку будущих задач',applyCurrent:'Применить к текущей задаче',lockedCurrent:'Сейчас доступны только настройки будущих задач. После завершения работы откройте настройки заново в основном чате.',capabilityMissing:'Настройка агентов недоступна в этом хосте.',agentLoadFailed:'Не удалось получить или сохранить настройку агентов.',invalidAgentChoice:'Выберите доступный провайдер и модель для каждого маршрута.'});
 Object.assign(labels.en,{appearance:'Appearance',balanced:'Balanced',compact:'Compact',detailed:'Detailed',remainingUnknown:'Time remaining unknown',timeExhausted:'Time limit exhausted',usedThisPeriod:'Used this period',limitUsed:'Time limit used',accountingRunning:'Accounting active',accountingPaused:'Accounting paused',actions:'Actions',budgetActions:'Budget actions',notifications:'Notifications',notificationPermission:'Notification permission',notificationUnsupported:'Notifications are not supported by this browser.',reminderMissing:'No reminder plugin is available.',testSound:'Test sound',testNotification:'Test notification',allowNotifications:'Allow notifications',notificationDenied:'Notifications are blocked. Change this site permission in your browser settings.',notificationReady:'Browser notifications are available.',diagnosticFailed:'The diagnostic did not complete.'});
 Object.assign(labels.ru,{notifications:'Оповещения',notificationPermission:'Разрешение уведомлений',notificationUnsupported:'Этот браузер не поддерживает уведомления.',reminderMissing:'Плагин напоминаний недоступен.',testSound:'Тест звука',testNotification:'Тестовое уведомление',allowNotifications:'Разрешить уведомления',notificationDenied:'Уведомления заблокированы. Измените разрешение сайта в настройках браузера.',notificationReady:'Уведомления браузера доступны.',diagnosticFailed:'Диагностика не выполнена.'});
 Object.assign(labels.ru,{showFoldedAgents:'Показывать субагентов в свёрнутой панели'});
 Object.assign(labels.en,{showFoldedAgents:'Show subagents in the collapsed panel'});
 Object.assign(labels.ru,{panelVersion:'Версия панели',showPercent:'Показывать проценты на шкале',suggestion:'Внести предложение'});
 Object.assign(labels.en,{panelVersion:'Panel version',showPercent:'Show percentages on the stage bar',suggestion:'Suggest a change'});
 Object.assign(labels.ru,{actionGroups:{work:'Работа с задачей',progress:'Просмотр прогресса',tools:'Настройки и справка'},appearanceHints:{balanced:'Шкала и текущий этап. Подробности открываются кнопкой.',compact:'Шкала свёрнута до заголовка, кнопки доступны сразу.',detailed:'Более высокая шкала с процентами и счётчики по каждому статусу.'}});
 Object.assign(labels.en,{actionGroups:{work:'Task actions',progress:'Progress views',tools:'Settings and help'},appearanceHints:{balanced:'See the stage bar and current stage. Open the details when you need them.',compact:'Stage progress starts collapsed, with its actions available.',detailed:'A taller bar with percentages and a count for each status.'}});
 Object.assign(labels.ru,{syncButton:'Сверить',legendButton:'Легенда',detailsButton:'Этапы'});
 Object.assign(labels.en,{syncButton:'Review',legendButton:'Legend',detailsButton:'Stages'});
 const colors={in_progress:'#1e50d0',partial:'#985400',verification:'#793cb3',accepted:'#11723f',blocked:'#b22242',planned:'#8592a4',unknown:'#56637a'};
 const stageIcons={
  in_progress:{d:'M7 4 21 12 7 20Z',fill:true},
  partial:{d:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M12 3v18a9 9 0 0 0 0-18Z',fill:true},
  verification:{d:'M5 3h14M5 21h14M7 3v3c0 3 3 4 5 6-2 2-5 3-5 6v3M17 3v3c0 3-3 4-5 6 2 2 5 3 5 6v3M9 18h6'},
  accepted:{d:'M4 12.5 9.5 18 20 6',weight:3.2},
  blocked:{d:'M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM12 14v3'},
  planned:{d:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z',dash:'3.1 3.18'},
  unknown:{d:'M6.8 7.5a5.2 4.5 0 1 1 8 3.8C13 12.3 12 13 12 15M12 19.5v.1',weight:2.8},
 };
 const agentColors=['#1d4ed8','#a21caf','#007568','#b34400','#6941c6','#a51342','#176285','#576313','#773810','#375393','#9a3068','#1f633b'];
 function agentBadgesView(numbers,t,count=numbers.length){
  if(!count)return null;
  if(!numbers.length)return agentCountBadge(count,t);
  return h('span',{'data-task-agent-count':count,style:{display:'inline-flex',gap:3,alignItems:'center',flexWrap:'wrap',justifyContent:'center',verticalAlign:'middle'}},
   ...numbers.map(number=>agentCountBadge(number,t,true)));
 }
 function agentCountBadge(count,t,individual=false){
  if(!count)return null;
  const label=individual?(t===labels.ru?'Субагент ':'Subagent ')+'A'+count:t.backgroundWork+' · '+count;
  const color=individual?(agentColors[count-1]??'hsl('+((count*137.508)%360)+' 66% 32%)'):'#526078';
  return h('span',{key:count,...(individual?{'data-task-agent-slot':count}:{'data-task-agent-count':count}),title:label,'aria-label':label,
   style:{display:'inline-flex',gap:2,alignItems:'center',verticalAlign:'middle',borderRadius:8,padding:'1px 4px',background:color,color:'#fff',fontSize:11,fontWeight:600,lineHeight:1.2}},
   h('svg',{'aria-hidden':true,width:13,height:13,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round'},
    h('circle',{cx:9,cy:7,r:3.5}),h('path',{d:'M2 20v-1a7 6 0 0 1 14 0v1M16 4a3.5 3.5 0 0 1 0 7m2 3a6 6 0 0 1 4 6'})),individual?'A'+count:String(count));
 }
 function stageIcon(status,size){
  const icon=stageIcons[status];
  return h('svg',{'aria-hidden':true,'data-stage-icon':status,width:size,height:size,viewBox:'0 0 24 24',
   style:{display:'inline-block',verticalAlign:'middle',flexShrink:0}},
   h('path',{d:icon.d,stroke:'currentColor',strokeWidth:icon.weight??2.2,strokeLinecap:'round',strokeLinejoin:'round',
    strokeDasharray:icon.dash,fill:icon.fill?'currentColor':'none',fillRule:'evenodd'}));
 }
 const stagePaint=status=>status==='planned'
  ?'repeating-linear-gradient(135deg,#d2dbe6 0 3px,#f2f5f8 3px 6px)':colors[status];
 const validStagePercent=value=>Number.isInteger(value)&&value>=0&&value<=99;
 function language(value){
  if(value==='ru'||value==='en')return value;
  const interfaceLanguage=typeof document!=='undefined'?document.documentElement?.lang:'';
  const browserLanguage=typeof navigator!=='undefined'?navigator.language:'';
  return /^ru(?:-|$)/i.test(interfaceLanguage||browserLanguage)?'ru':'en';
 }
 const local=(x,lang,fallback)=>typeof x==='string'?x:x?.[lang]??x?.en??fallback;
 const duration=n=>typeof n!=='number'||!Number.isFinite(n)?'—':[Math.floor(Math.max(0,n)/3600),Math.floor(Math.max(0,n)%3600/60),Math.floor(Math.max(0,n)%60)].map(x=>String(x).padStart(2,'0')).join(':');
 const appearance=x=>x==='compact'||x==='detailed'||x==='balanced'?x:'balanced';
 const timeReserve=(seconds,paused,t)=>{if(paused)return {kind:'paused',label:t.paused};if(!Number.isFinite(seconds))return {kind:'unknown',label:t.remainingUnknown};if(seconds===0)return {kind:'exhausted',label:t.timeExhausted};if(seconds>3600)return {kind:'healthy',label:t.remaining};if(seconds>=900)return {kind:'warning',label:t.remaining};return {kind:'critical',label:t.remaining};};
 const deferredStatus=(status,t)=>t.deferredStates?.[status]??status??t.unknown;
 const deferredAdditions=(additions,t)=>{const a=additions??{},values=[];if(Number.isFinite(a.seconds)&&a.seconds!==0)values.push((a.seconds>0?'+':'')+(a.seconds/3600)+' '+t.shortHours);if(Number.isFinite(a.cycles)&&a.cycles!==0)values.push((a.cycles>0?'+':'')+a.cycles+' '+t.shortCycles);return values.join(', ')||'—';};
 const button={font:'inherit',fontSize:12,padding:'6px 9px',border:'1px solid #8885',borderRadius:8,background:'transparent',color:'inherit',cursor:'pointer'};
 const toolbarIcons={
  refocus:'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-6 4v-4a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3ZM8 11l3 3 5-6',
   brief:'M13 5H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-6 M16 6l3 3 M9 15l.8-3.8 8.3-8.3a2.1 2.1 0 0 1 3 3l-8.3 8.3Z',
   sync:'M20 6v5h-5 M4 18v-5h5 M19.7 10a8 8 0 0 0-14-3 M4.3 14a8 8 0 0 0 14 3',
   stages:'M3 6l2 2 3-4m-5 9 2 2 3-4M4 20h3M12 6h9M12 13h9M12 20h9',
   help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4.4 2.65Q12 12.5 12 14m0 3h.01',
   settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10 M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
   limits:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 13l4-4M10 2h4',
   suggestion:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 4v-4a2 2 0 0 1-1-2V6a2 2 0 0 1 2-2ZM8 9h8m-8 4h5',
   legend:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
   explain:'M8 16H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-5l-6 5zM7 8h10M7 12h6',
   reports:'M5 3h10l4 4v14H5zM14 3v5h5M9 17v-3m3 3v-6m3 6v-4',
   menu:'M4 6h16M4 12h16M4 18h16'
  };
  const toolbarIcon=name=>h('svg',{'aria-hidden':true,'data-task-action-icon':name,width:17,height:17,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round',style:{flexShrink:0}},h('path',{d:toolbarIcons[name]}));
  const actionGroup=(id,label,...children)=>h('div',{role:'group','aria-label':label,'data-task-action-group':id},...children);
  const actionButton=(id,label,title,props)=>h('button',{type:'button','data-task-action':id,'aria-label':title,title,...props},toolbarIcon(id),label);
  const taskActionsCss=`
   .task-panel-action-strip{container-type:inline-size;min-width:0}
   [data-task-panel] .task-panel-actions{flex-wrap:nowrap;gap:5px;padding:2px;min-width:0}
   .task-panel-actions [data-task-action-group]{display:flex;align-items:center;gap:5px}
   :is(.task-panel-actions,.task-refocus) button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:none;gap:7px;min-height:34px;padding:0 11px;border:1px solid transparent;border-radius:10px;font:inherit;font-size:13px;font-weight:500;line-height:1.3;white-space:nowrap;cursor:pointer;color:inherit;background:transparent;transition:background .15s,box-shadow .15s,transform .15s}
   :is(.task-panel-actions,.task-refocus) button:hover:not(:disabled){background:color-mix(in srgb,currentColor 8%,transparent)}
   :is(.task-panel-actions,.task-refocus) button:focus-visible{outline:2px solid #599aff;outline-offset:1px}
   :is(.task-panel-actions,.task-refocus) button:active:not(:disabled){transform:translateY(1px)}
   .task-panel-actions button:disabled{opacity:.5;cursor:default}
   .task-panel-actions button[data-task-action="brief"]{background:light-dark(#2856cf,#345fd8);color:#fff;box-shadow:0 1px 3px #15388433,inset 0 1px 0 #ffffff25;font-weight:600;padding-inline:13px}
   .task-panel-actions button[data-task-action="brief"]:hover{background:light-dark(#1e46b8,#2751c6);box-shadow:0 2px 6px #15388438}
   .task-refocus{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 14px;padding:10px 12px;margin:9px 0 2px;border-radius:12px;background:color-mix(in srgb,#5685ef 7%,transparent);font-size:12px;line-height:1.45}
    .task-refocus>[role=status]{flex:1 1 290px;min-width:0}
    .task-refocus [data-task-action="refocus"]{max-width:100%;white-space:normal;color:light-dark(#214bb4,#b6ceff);background:light-dark(#fff,#222d42);border-color:color-mix(in srgb,#5685ef 38%,transparent)}
    .task-panel-actions [data-task-action="sync"],.task-panel-actions [data-task-action="stages"],.task-panel-actions [data-task-action="explain"]{background:color-mix(in srgb,currentColor 5%,transparent);border-color:color-mix(in srgb,currentColor 9%,transparent)}
   .task-panel-actions :is(.task-more,[data-task-fold]){width:34px;padding:0}
   .task-panel-actions [data-task-fold]{margin-inline-start:auto}
   .task-panel-actions .task-empty-brand+[data-task-fold]{margin-inline-start:0}
   [data-task-panel] .easytask-folded{width:100%;margin:0 0 4px;max-width:none}
   [data-task-panel][data-task-folded]{padding:5px 7px}
   @media(prefers-reduced-motion:reduce){:is(.task-panel-actions,.task-refocus) button{transition:none!important;transform:none!important}}
   .task-more-list{position:fixed;inset:auto;margin:0;padding:5px;width:min(245px,calc(100vw - 24px));max-height:70vh;overflow:auto;box-sizing:border-box;border:1px solid #8885;border-radius:12px;background:light-dark(#fff,#212326);color:light-dark(#202124,#eee);box-shadow:0 6px 24px #0002}
  .task-more-list [data-task-action-group]{padding:4px;flex-direction:column;align-items:stretch!important;background:none!important;gap:2px!important}
  .task-more-list [data-task-action-group]+[data-task-action-group]{border-top:1px solid #8884;border-radius:0!important}
  .task-more-list button{justify-content:flex-start;display:flex!important;align-items:center;gap:9px;min-height:34px;text-align:left;width:100%;border:0!important;white-space:normal!important;font-size:13px!important}
  .task-more-list button:is(:hover,:focus-visible),[data-task-question-popup] button:is(:hover,:focus-visible){background:color-mix(in srgb,#5685ef 14%,transparent)!important}
  @container (max-width:735px){.task-empty-brand .task-subtitle{display:none}}
   @container (max-width:756px){.task-panel-actions .task-empty-brand{display:none!important}.task-panel-actions .task-empty-brand+[data-task-fold]{margin-inline-start:auto}}
   @container (max-width:612px){
    .task-panel-actions [data-task-action-group="work"] button:not([data-task-action="brief"]){font-size:0;gap:0;padding:0;width:34px}
   }
   @container (max-width:406px){
    .task-panel-actions button[data-task-action="brief"]{font-size:0;gap:0;padding:0;width:36px}
    .task-panel-actions button[data-task-action="brief"]::after{content:attr(data-short);font-size:12px;margin-inline-start:5px}
    .task-panel-actions [data-task-action-group="work"] button[data-task-action="brief"]{width:auto;padding-inline:10px}
   }
   @container (max-width:307px){
    .task-panel-actions button[data-task-action="brief"]::after{display:none}
    [data-task-panel] .task-panel-actions,.task-panel-actions [data-task-action-group]{gap:2px}
    .task-panel-actions [data-task-action-group="work"] button[data-task-action="brief"]{padding-inline:7px}
   }
   @container (max-width:235px){[data-task-panel] .task-panel-actions{flex-wrap:wrap}}
  `;
 const input={boxSizing:'border-box',width:'100%',font:'inherit',padding:8,border:'1px solid #8885',borderRadius:8,background:'transparent',color:'inherit'};
 function uuid(){
  if(typeof crypto==='undefined'||crypto===null)throw Error('Secure randomness is unavailable');
  if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
  const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  const x=Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');return x.slice(0,8)+'-'+x.slice(8,12)+'-'+x.slice(12,16)+'-'+x.slice(16,20)+'-'+x.slice(20);
 }
 function Modal({title,onClose,children,maxWidth=620}){
  const ref=useRef(null);useEffect(()=>{const d=ref.current;d?.showModal();return()=>d?.close();},[]);
  return h('dialog',{ref,'aria-label':title,onCancel:e=>{e.preventDefault();onClose();},style:{width:`min(${maxWidth}px, calc(100vw - 32px))`,boxSizing:'border-box',maxHeight:'85vh',overflowY:'auto',border:'1px solid #8886',borderRadius:14,padding:20,color:'var(--dsw-alias-label-primary, #222)',background:'var(--dsw-specific-input-major, white)'}},h('h3',{style:{marginTop:0}},title),children);
 }
 const stageRoleWords={
  plan:/^(?:план(?:$|\s)|планирован|планировщик|planning\b|plan\b)/iu,
  implement:/^(?:реализац|исполнител|разработк|вычислен|implement|develop)/iu,
  test:/(?:^|[\s(])(?:проверк|тест|test\b|testing\b)/iu,
  review:/(?:^|[\s(])(?:ревью|рецензи|review\b)/iu,
  check:/(?:^|[\s(])(?:при[её]мк|acceptance\b)/iu,
 };
 Object.assign(labels.ru,{stageRoleUnknown:'Роль этапа не указана',stageRouteUnknown:'Модель для роли не назначена',defaultStageEffort:'По умолчанию',activeStages:'Сейчас в работе',activeStageUnknown:'Текущий этап не указан. Агент ещё не записал актуальный статус «В работе».'});
 Object.assign(labels.en,{stageRoleUnknown:'Stage role not specified',stageRouteUnknown:'No model assigned to the role',defaultStageEffort:'Default',activeStages:'In progress now',activeStageUnknown:'Current stage not recorded. The agent has yet to report an up-to-date in-progress status.'});
 Object.assign(labels.ru,{stageLegend:'Легенда статусов',stageEstimate:'Оценка готовности',recordedStages:'По сводке в работе',recordedStage:'В работе по сводке',awaitingStage:'Ведущий работает. В текущем ходе нет привязки к этапу.',simpleReplies:'Простые отчёты',simpleRepliesHint:'Что сделано, что проверено и почему работа остановилась. Если нужен выбор, агент предложит варианты, объяснит последствия и даст рекомендацию. Настройка сохраняется.',simpleRepliesFailed:'Не удалось сохранить настройку ответов.'});
 Object.assign(labels.en,{stageLegend:'Stage status legend',stageEstimate:'Estimated progress',recordedStages:'In progress in the saved plan',recordedStage:'In progress in the saved plan',awaitingStage:'The lead is working. This turn has no stage assignment.',simpleReplies:'Plain-language reports',simpleRepliesHint:'Results, checks and reasons for stopping. Each decision comes with options, consequences and a recommendation. This preference is saved.',simpleRepliesFailed:'Could not save your reply preference.'});
 Object.assign(labels.ru,{stageStatusColumn:'Статус',stagePercentColumn:'Готовность',stageModelColumn:'Модель по цепочке',stageEffortColumn:'Усилие',stageRowDetails:'Подробности'});
 Object.assign(labels.en,{stageStatusColumn:'Status',stagePercentColumn:'Progress',stageModelColumn:'Assigned model',stageEffortColumn:'Effort',stageRowDetails:'Details'});
 Object.assign(labels.ru,{backgroundWork:'Субагенты в работе',backgroundUnknown:'Этап пока не отмечен',previouslyAccepted:'Ранее принят',stageLead:'Ведущий',stageBackground:'Субагенты'});
 Object.assign(labels.en,{backgroundWork:'Subagents working',backgroundUnknown:'Stage not marked yet',previouslyAccepted:'Previously accepted',stageLead:'Lead',stageBackground:'Subagents'});
 function stageAssignment(stage,title,chain,models,t){
  const selection=chain?.current?.selection;
  if(selection?.mode!=='single'&&selection?.mode!=='chain')return {};
  let route=selection.single;
  if(selection.mode==='chain'){
   const matches=Object.keys(stageRoleWords).filter(role=>stageRoleWords[role].test(title));
   const role=stage.role??(matches.length===1?matches[0]:null);
   if(!role)return {note:t.stageRoleUnknown};
   route=role==='lead'?selection.lead:selection.roles?.[role];
  }
  if(typeof route?.model!=='string'||!route.model)return {note:t.stageRouteUnknown};
  const model=models.find(item=>item.provider===route.provider&&item.id===route.model);
  const effort=model?.reasoning?.efforts.find(item=>item.id===route.reasoningEffort)?.name??route.reasoningEffort??t.defaultStageEffort;
  return {model:model?.displayName??routeName(route,t),effort};
 }
 const stageShineCss=`
  [data-task-panel] [data-task-stage-active] {
   position: relative;
   overflow: hidden;
   outline: 1px solid #6c96fa;
   outline-offset: 1px;
  }
  [data-task-panel] [data-task-stage-active]::after {
   content: "";
   position: absolute;
   inset: 0 auto 0 0;
   width: 44%;
   pointer-events: none;
   background: linear-gradient(110deg, transparent 10%, #ffffff55 34%, #ffffffbc 50%, #ffffff55 66%, transparent 90%);
   animation: task-panel-stage-shine 2.2s linear infinite;
  }
  @keyframes task-panel-stage-shine {
   from { transform: translateX(-105%); }
   to { transform: translateX(240%); }
  }
  @media (prefers-reduced-motion: reduce) {
   [data-task-panel] [data-task-stage-active]::after { content: none; animation: none; }
  }
 `;
 function stageSwatch(status,size=20){
  return h('span',{'aria-hidden':true,style:{display:'inline-grid',placeItems:'center',flexShrink:0,width:size,height:size,
   borderRadius:6,color:status==='planned'?'#41516a':'#fff',background:stagePaint(status)}},
   stageIcon(status,size-4));
 }
 function agentLegend(t){
  const ru=t===labels.ru;
  return h('div',{'data-task-agent-legend':true,style:{marginTop:14,paddingTop:12,borderTop:'1px solid #8884',fontSize:13,lineHeight:1.45}},
   h('div',{style:{display:'flex',gap:8,alignItems:'center'}},agentBadgesView([1,2],t),
    h('span',{style:{fontWeight:600}},ru?'Субагенты в работе':'Active subagents')),
   h('p',{style:{margin:'5px 0'}},ru?'Цвет полосы показывает статус. Цвет и номер значка обозначают субагента. Найдите одинаковый значок, например A1, у подзадачи и её основного этапа. Если показаны A1 и A2, работают двое. В общем счётчике каждый учитывается один раз.':'Bar colors show status. Match each subagent by badge color and number on both the subtask and its parent. A1 and A2 are two agents, each counted once.'),
   h('div',null,ru?'«По ветке» — рабочая ветка в поручении совпала с веткой одной подзадачи в работе.':'“By branch” means the branch in the assignment matched one active subtask.'));
 }
 function StageStatuses({t,statusCounts,summary=false}){
  const statuses=Object.keys(colors).filter(status=>!summary||statusCounts[status]);
  if(!statuses.length)return null;
  const layout=summary?{display:'flex',flexWrap:'wrap',gap:6}:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(158px,100%),1fr))',gap:'12px 14px'};
  return h('ul',{[summary?'data-task-stage-summary':'data-task-stage-legend']:true,style:{...layout,fontSize:summary?12:13,listStyle:'none',padding:0,margin:'8px 0'}},
   ...statuses.map(status=>{const count=statusCounts[status]??0;return h('li',{key:status,'data-task-status-legend-entry':status,'data-task-status-count':count,
    style:{display:'flex',gap:6,alignItems:'center',minWidth:0,padding:summary?'4px 7px':undefined,border:summary?'1px solid #8884':undefined,borderRadius:8}},stageSwatch(status,summary?20:24),h('span',null,t[status]),count?h('strong',{style:{fontVariantNumeric:'tabular-nums'}},count):null);}));
 }
 function stageText(stage,text){
   const original=/^(?:stage)?(\d+)$/i.exec(stage.id)?.[1];
   return original===undefined?text:text.replace(new RegExp(`^(?:Этап|Stage)\\s+${original}(?=\\s|[.:–—-]|$)\\s*(?:[.:–—-]\\s*)?`,'i'),'');
 }
 Object.assign(labels.ru,{globalStages:'Общий план',localStages:'Подзадачи',allLevels:'Все уровни',level:'Уровень плана',recheck:'Нужна сверка',priorStatus:'По последней сводке',proofChanged:'Файл изменён или недоступен. Сохранённая версия',proofMissing:'Нет подтверждающих файлов',verifiedCount:'Подтверждено сейчас',savedCount:'Принято по сводке',linksCount:'Этапов с субагентами',remainingCount:'Без актуальной приёмки',goalEnded:'Текущая цель завершена',globalEnded:'Глобальная цель завершена',goalStopped:'Цель заблокирована',unknownReason:'Причина в Harness не указана.'});
 Object.assign(labels.en,{globalStages:'Overall plan',localStages:'Subtasks',allLevels:'All levels',level:'Plan level',recheck:'Review needed',priorStatus:'Last reported',proofChanged:'Changed or unavailable file. Saved version',proofMissing:'Missing evidence',verifiedCount:'Verified now',savedCount:'Accepted in report',linksCount:'Stages with subagents',remainingCount:'Without current acceptance',goalEnded:'Current goal completed',globalEnded:'Global goal completed',goalStopped:'Goal blocked',unknownReason:'Harness did not supply a reason.'});
 function planLevel(stage){
  const note=stage.note??'';
  if(/^\[(?:Глобальный|Global)\]/iu.test(note))return 'global';
  if(/^\[(?:Задача|Task)\]/iu.test(note))return 'local';
  // Older mixed plans explicitly name numbered top-level stages.
  const number=/^(?:stage)?(\d+)$/i.exec(stage.id)?.[1];
  return number!==undefined&&stageText(stage,stage.title)!==stage.title?'global':'local';
 }
 function parentLinks(stages){
  const indexed=new Map(stages.map(s=>[s.id,s]));
  const parents=new Set(stages.map(s=>s.parentStageId).filter(id=>id!=null&&indexed.has(id)));
  // An explicit hierarchy includes standalone roots, even if they have no children.
   const level=s=>{
    if(parents.has(s.id))return 'global';
    if(s.parentStageId!=null)return 'local';
    if(!parents.size)return planLevel(s);
    if(/^\[(?:Задача|Task)\]/iu.test(s.note??''))return 'local';
    return 'global';
   };
  const links=new Map();
  const taskNumber=s=>/^(?:задача|task)\s*№?\s*(\d+)(?=\s|[:.()–—-]|$)/iu.exec(s.title)?.[1];
  for(const s of stages){
   if(level(s)!=='local')continue;
   if(Object.hasOwn(s,'parentStageId')){
    if(parents.has(s.parentStageId))links.set(s.id,s.parentStageId);
    continue;
   }
   // Older reports sometimes declare an active task number in the parent note.
   const number=taskNumber(s);
   if(!number||stages.filter(x=>taskNumber(x)===number).length!==1)continue;
   const candidates=stages.filter(x=>level(x)==='global'&&!x.needsReview&&
    Array.from((x.note??'').matchAll(/(?:^|[.!?;\n]\s*)(?:в работе\s*[:–—-]?\s*задача|in progress\s*[:–—-]?\s*task)\s*№?\s*(\d+)(?=\s|[.:,;()–—-]|$)/giu)).some(m=>m[1]===number));
   if(candidates.length===1)links.set(s.id,candidates[0].id);
  }
  return {links,level,explicit:parents.size>0};
 }
 function progressRows({value,t,running=false,assignmentHint,activeStageIds,activeStageEstimates={},backgroundStages={},backgroundAssignments=[],agentBadges=[],branchStages=[],runningSubagents=0}){
  const stages=value?.available?value.stages:[];
  const stageLabel=(stage,index)=>t.planStageName+' '+(index+1)+'. '+stageText(stage,stage.title);
  const markedStages=new Set(activeStageIds);
  const isActive=stage=>running&&markedStages.has(stage.id);
  const statusCounts={};
  const {links,level,explicit}=parentLinks(stages);
  const work=new Map();
  for(const child of stages){
   const parent=links.get(child.id);
   if(parent===undefined)continue;
   const live=isActive(child)||(Object.hasOwn(backgroundStages,child.id)&&backgroundStages[child.id]>0);
   if(!live&&(value.basis==='historical'||child.needsReview||child.status!=='in_progress'))continue;
   const items=work.get(parent)??[];
   items.push({id:child.id,title:plainWork(child.title,child.needsReview?null:child.note,t),live});
   work.set(parent,items);
  }
  const rows=stages.map((stage,index)=>{
   const backgroundCount=Object.hasOwn(backgroundStages,stage.id)?backgroundStages[stage.id]:0;
   const active=isActive(stage);
   const fromRequest=running&&!markedStages.size&&assignmentHint?.ids?.includes(stage.id)===true;
   const sourceLabel=fromRequest?(assignmentHint.continued?
    (t===labels.ru?' · По ветке задачи':' · Continuing task branch'):
    (t===labels.ru?' · По поручению':' · From assignment'))+
    (assignmentHint.task?(t===labels.ru?' №':' #')+assignmentHint.task:''):'';
   const childWork=work.get(stage.id)??[];
   const viaBranch=branchStages.includes(stage.id)||childWork.some(item=>branchStages.includes(item.id));
   const linked=childWork.length>0;
   // Count each agent once even when it works on multiple children of this stage.
   const numbers=agentBadges.filter(agent=>agent.stageIds.includes(stage.id)||childWork.some(child=>agent.stageIds.includes(child.id))).map(agent=>agent.number);
   const agentCount=numbers.length?numbers.length:linked&&backgroundAssignments.length?
    backgroundAssignments.filter(ids=>ids.includes(stage.id)||childWork.some(child=>ids.includes(child.id))).length:backgroundCount;
   const linkedLive=childWork.some(item=>item.live);
   const parentFocus=level(stage)==='global'&&(linked||
    (stage.status==='in_progress'&&value.basis!=='historical')||active||backgroundCount>0);
   const glow=fromRequest||linkedLive||(parentFocus&&(running||runningSubagents>0));
   const wasAccepted=stage.reportedStatus==='accepted'||stage.status==='accepted';
   const revisiting=wasAccepted&&(active||backgroundCount>0||linkedLive);
   const stale=stage.needsReview&&stage.reportedStatus&&stage.reportedStatus!=='unknown';
   // Show current assignments without rewriting the saved assessment.
   const started=(backgroundCount>0&&stage.status!=='verification')||(stage.status==='planned'&&parentFocus);
   const status=started||active||revisiting||linkedLive||(parentFocus&&backgroundCount>0)?'in_progress':Object.hasOwn(colors,stage.status)?stage.status:'unknown';
   const liveEstimate=activeStageEstimates?.[stage.id];
   const estimate=active&&validStagePercent(liveEstimate)?liveEstimate:!revisiting&&stage.needsReview!==true&&validStagePercent(stage.estimatePercent)?stage.estimatePercent:null;
   statusCounts[status]=(statusCounts[status]??0)+1;
   return {stage,index,active,fromRequest,backgroundCount,agentCount,numbers,status,level:level(stage),childWork,parentFocus,linkedLive,glow,recorded:!active&&!backgroundCount&&!linkedLive&&(status==='in_progress'||parentFocus),title:stageLabel(stage,index)+sourceLabel+(viaBranch?(t===labels.ru?' · По ветке':' · By branch'):'')+(revisiting?' · '+t.previouslyAccepted:'')+(stale?' · '+reviewReason(stage,t):''),estimate};
  });
  return {rows,statusCounts,explicit};
 }
 function stagePercentage(status,estimate,t){
  if(status==='accepted')return {text:'100%',label:'100%'};
  if(status==='planned')return {text:'0%',label:'0%'};
  if(estimate===null)return {text:'—',label:t.unknown};
  return {text:'≈'+estimate+'%',label:t.stageEstimate+' '+estimate+'%'};
 }
 function levelHeading(group,t){
  return h('div',{'data-stage-level':group.id,style:{display:'flex',gap:9,alignItems:'center',flexWrap:'wrap',fontSize:12,lineHeight:1.4}},
   h('span',{style:{fontWeight:600}},group.name),
   h('span',{style:{fontWeight:400,opacity:.85,fontVariantNumeric:'tabular-nums'}},t.accepted+' '+group.accepted+' / '+group.total),
   group.rows.length<group.total?h('span',{style:{fontWeight:400,opacity:.8}},t.shownStages+' '+group.rows.length):null);
 }
 function StageTable({groups,chain,t}){
  const models=catalogModels(chain?.catalog,t);
  const columns=[t.planStageName,t.stageStatusColumn,t.stagePercentColumn,t.stageModelColumn,t.stageEffortColumn];
  const cell={textAlign:'start',verticalAlign:'top',padding:'8px 10px',borderBottom:'1px solid #8884',overflowWrap:'anywhere'};
  const heading={...cell,background:'color-mix(in srgb,currentColor 7%,transparent)'};
  return h('div',{role:'region','aria-label':t.details,tabIndex:0,style:{maxWidth:'100%',overflowX:'auto',border:'1px solid #8884',borderRadius:8}},
   h('table',{'aria-label':t.details,style:{width:'100%',minWidth:570,borderCollapse:'collapse',lineHeight:1.4}},
    h('thead',null,h('tr',null,columns.map((label,index)=>h('th',{key:label,scope:'col',style:{...heading,width:[null,'19%','13%','22%','12%'][index]}},label)))),
    groups.map(group=>h('tbody',{key:group.id},
     group.name?h('tr',null,h('th',{scope:'rowgroup',colSpan:columns.length,style:{...heading,padding:'8px 10px',background:'color-mix(in srgb,#5183d9 12%,transparent)'}},levelHeading(group,t))):null,
     group.rows.map(({stage,title,status,active,fromRequest,backgroundCount,agentCount,numbers,recorded,estimate,childWork,parentFocus})=>{
     const {model,effort,note}=stageAssignment(stage,stageText(stage,stage.title),chain,models,t);
     const percent=stagePercentage(status,estimate,t);
     const steps=stepNotes(stage,t);
     const details=stage.note||stage.needsReview||stage.evidence?.length?h('details',{style:{marginTop:4,fontSize:12,fontWeight:400}},
      h('summary',{style:{cursor:'pointer',opacity:.8}},t.stageRowDetails),
      stage.note?h('div',null,stageText(stage,stage.note)):null,
      stage.needsReview?h('div',null,t.review,
       ...(stage.reviewSources??[]).map(item=>h('div',{key:item.path,style:{overflowWrap:'anywhere'}},(item.kind==='plan'?(t===labels.ru?'Файл плана требует сверки':'Plan file needs review'):t.proofChanged)+' · '+item.path+' · SHA-256 '+item.savedHash)),
       !stage.evidence?.length&&['accepted','verification'].includes(stage.reportedStatus)?h('div',null,t.proofMissing):null):null,
      stage.evidence?.length?h('div',{style:{marginTop:3}},t.proof+': '+stage.evidence.join(', ')):null):null;
     return h('tr',{key:stage.id,'data-task-stage-row':stage.id,style:{background:active||fromRequest||backgroundCount||parentFocus?'color-mix(in srgb,#1e50d0 9%,transparent)':undefined}},
      h('th',{scope:'row',style:{...cell,fontWeight:400}},title,
        steps?.summary?h('div',{style:{fontSize:12,marginTop:4}},steps.summary):null,
        steps?.limit?h('div',{'data-acceptance-limit':true,style:{fontSize:12,marginTop:4,color:'light-dark(#92400e,#fbbf24)'}},(t===labels.ru?'Ограничение: ':'Limitation: ')+steps.limit):null,
        childWork.length?h('div',{style:{marginTop:4,fontSize:12}},'↳ '+childWork.map(item=>item.title).join(' · ')):null,details),
      h('td',{style:cell},h('span',{style:{display:'inline-flex',gap:6,alignItems:'flex-start'}},stageSwatch(parentFocus?'in_progress':status),recorded?t.recordedStage:stage.needsReview&&status==='unknown'?t.recheck:t[status]),
       stage.needsReview?h('div',{'data-review-reason':true,style:{fontSize:12,marginTop:4}},reviewReason(stage,t)):null,
       stage.needsReview&&stage.reportedStatus&&stage.reportedStatus!==status?h('div',{style:{marginTop:4,fontSize:12}},t.priorStatus+' · '+t[stage.reportedStatus]):null,
       agentCount?h('div',{style:{marginTop:4,fontSize:12}},numbers.length?agentBadgesView(numbers,t):t.backgroundWork+' · '+agentCount):null),
      h('td',{style:{...cell,fontVariantNumeric:'tabular-nums',whiteSpace:'nowrap'}},h('span',{title:percent.label,'aria-label':percent.label},percent.text)),
      h('td',{style:cell},model??note??'—'),h('td',{style:cell},effort??'—'));
    })))));
 }
 function stageKind(stage){
  if(/^\[(?:Функция|Feature)\]/iu.test(stage.note??''))return 'feature';
  if(/^\[(?:Стенд|Test setup)\]/iu.test(stage.note??''))return 'setup';
  return 'other';
 }
 function workBreakdown(rows,t){
  const groups={feature:[],setup:[],other:[]};
  for(const row of rows)groups[stageKind(row.stage)].push(row);
  if(!groups.feature.length&&!groups.setup.length)return null;
  const labelsByKind=t===labels.ru?{feature:'Функции',setup:'Тестовая среда',other:'Остальные'}:
   {feature:'Features',setup:'Test setup',other:'Other'};
  return h('div',{style:{display:'flex',flexWrap:'wrap',gap:12,marginBlock:8}},
   ...Object.entries(groups).filter(([,group])=>group.length).map(([kind,group])=>
    h('span',{key:kind,'data-stage-kind':kind},labelsByKind[kind]+' · '+t.accepted+' '+group.filter(row=>row.status==='accepted').length+'/'+group.length)));
 }
 function observeSetupWork(){
  let scope,features;
  const counters=new Map();
  return (report,activity={})=>{
   const stages=report?.available&&report.basis==='current'&&Array.isArray(report.stages)?report.stages:[];
   const product=stages.filter(s=>stageKind(s)==='feature'||/^\[(Глобальный|Global)\]/iu.test(s.note??''));
   const next=JSON.stringify(product.map(s=>[s.id,s.status,s.estimatePercent,s.evidence]).sort(([a],[b])=>a.localeCompare(b)));
   if(scope!==report?.scopeSource||next!==features)counters.clear();
   scope=report?.scopeSource;features=next;
   const watching=new Set(),warn=[];
   if(product.some(s=>s.status!=='accepted')&&!['paused','blocked','complete'].includes(activity.goal?.phase)&&activity.goal?.activation!=='disarmed'){
    for(const s of stages){
     const assigned=activity.requestTiming?.running&&activity.activeStages?.includes(s.id)||
      activity.runningSubagents>0&&activity.backgroundStages?.[s.id]>0;
     if(!assigned||stageKind(s)!=='setup'||s.status!=='in_progress'||s.needsReview)continue;
     watching.add(s.id);
     const last=counters.get(s.id);
     const note=JSON.stringify([s.title,s.note]),proof=JSON.stringify(s.evidence??[]);
     const percent=s.estimatePercent??-1;
     const count=!last||proof!==last.proof||percent>last.percent?0:last.count+Number(last.note!==note);
     counters.set(s.id,{count,note,proof,percent});
     if(count>=3)warn.push(s.id);
    }
   }
   for(const id of counters.keys())if(!watching.has(id))counters.delete(id);
   return warn;
  };
 }
  Object.assign(labels.ru,{filterStages:'Фильтр этапов',allStages:'Все этапы',remainingStages:'Скрыть принятые',onlyAccepted:'Только принятые',shownStages:'Показано',emptyStages:'Нет этапов с таким статусом.',resetStages:'Показать все',
  pendingStages:'Этапы ещё не записаны. Когда агент сохранит план в EasyTask, таблица обновится автоматически. Фильтр можно выбрать заранее.',
  badStages:'Не удалось прочитать сводку. Попросите агента проверить файл плана и пути к подтверждающим материалам.',requestStages:'Подготовить запрос в чате',
  filterHint:'Чтобы поставить текущую цель на паузу, отправьте отдельным сообщением «Стоп» или «Останови работу». Новые автоходы не запускаются. Уже запущенные команды могут завершиться. Возобновление — кнопкой ▶ у цели. При первом открытии панель ждёт сводку. Если чат уже работает, сразу виден статус задачи. При вопросе вместо таймера ведущего видно время ожидания с момента обнаружения в этой вкладке. Текущая сводка и глобальный план считаются отдельно. Вкладка над EasyTask раскрывает глобальный план вверх. Кнопка «Подробности» показывает основания приёмки. В «Этапах» видны подэтапы, ограничения и причины сверки. При перезапуске доступна последняя сохранённая сводка. Явное внешнее действие агента ведёт к исходному отчёту. Стрелка сворачивает подробности. Кнопки остаются доступны даже до первого сообщения. Нажмите на полосу, чтобы развернуть. Новые чаты в этом браузере запоминают ваш последний выбор. У каждого открытого чата сохраняется свой вид. В процент входят все основные этапы, в том числе без подзадач. Подзадачи второй раз не учитываются. Фильтры на процент не влияют. Если план принят, а работа продолжается, вместо 100% движется полоса. В режиме одного агента вместо общей полосы видны имя, значок и выбранная модель. В цепочке полоса видна только во время работы. Если процент неизвестен, она движется. В «Этапах» есть история смены планов и назначений в открытом чате. «В работе» отдаёт приоритет текущим назначениям. Остаток раундов не включает уже начатый раунд. Зелёная точка показывает активность. У субагента случайное имя и значок на время работы. Список можно скрыть в настройках панели. После начала задачи откройте «Этапы». Если таблицы ещё нет, подготовьте запрос и отправьте его из чата. На панели фильтр появится вместе со шкалой. Каждому работающему субагенту соответствует цветной значок с номером. Одинаковые значки связывают подзадачу с основным этапом. На основном этапе каждый исполнитель учитывается один раз. «По ветке» означает, что ветка из поручения совпала с одной подзадачей в работе. Когда подзадача в работе, на шкале виден её основной этап, даже если подзадачи скрыты. «По поручению» показывает пункты из задания этого хода, пока нет свежей отметки. При продолжении той же цели «По ветке задачи» связывает текущую ветку с предыдущим поручением. Статус в сводке не меняется. В режиме «Все уровни» общий план и подзадачи разделены на две шкалы. Счётчик каждого блока учитывает все его пункты, даже если часть скрыта фильтром. «Нужна сверка» покажет пункты с изменившимися основаниями. Прежняя приёмка видна в таблице, актуальная проверяется отдельно. Отбор общий для шкалы и таблицы. Выберите «Скрыть принятые», «Только принятые» или нужный статус. Номера этапов и итог по плану сохраняются. В фильтре «В работе» каждый этап показан отдельной строкой со значками исполнителей. Оба фильтра запоминаются в этом браузере для каждого чата и плана. Для полного сброса выберите «Все уровни» и «Все этапы».'});
 Object.assign(labels.en,{filterStages:'Filter stages',allStages:'All stages',remainingStages:'Hide accepted',onlyAccepted:'Accepted only',shownStages:'Showing',emptyStages:'No stages match this filter.',resetStages:'Show all',
  pendingStages:'No stages saved yet. The table will update when the agent reports the plan. You can select a filter now.',
  badStages:'Cannot read the report. Ask the agent to check the plan and evidence paths.',requestStages:'Prepare a chat request',
  filterHint:'Send “Stop” or “Pause the goal” as a separate message to pause automatic rounds. Existing commands may finish. Use ▶ on the goal to resume. The panel waits for the first summary unless chat activity is already known. Pending input shows time since this tab first saw the question. The current report and global plan have separate counts. The tab above EasyTask expands the global plan upwards. Details shows the acceptance evidence. Stages lists substeps, limitations and review reasons. After a restart the last saved report is available. An explicit external action links to its original report. The arrow hides details. Actions remain available even before the first message. Click the bar to expand. New chats in this browser inherit your last choice. Existing chats keep their own view. All top-level stages count, including those without children. Filters do not change the percentage. If all stages are accepted while work continues, the bar moves instead of showing 100%. Single-agent mode shows a name, icon and selected model instead of the overall bar. Chains show the bar during work and animate it when progress is unknown. Stages lists observed assignments and plan changes. Active assignments take priority. Remaining rounds exclude the current round. A green dot shows activity. Temporary agent names and icons can be hidden in panel settings. Open Stages after starting a task. If the table is missing, prepare and send a request in chat. Match the same agent on both levels by badge color and number. Active subtasks identify their visible parent even when subtasks are hidden. Assignment and branch hints do not change saved statuses. All levels separates the overall plan and subtasks into two bars. Each count covers the full group, including filtered items. Review needed shows stale evidence and the table keeps the last reported status. The panel filter appears with the stage bar and also filters the table. Hide accepted stages, show only accepted ones or select a status. Stage numbers and overall totals are preserved. In progress shows a compact row with assigned agents for each stage. Both filters are remembered in this browser for each chat and plan. Select All levels and All stages to reset.'});
 // Only numbered assignments and counts, never prompts, filenames or agent IDs.
  function activityLog(sessionId){
   const key='task-panel.activity.'+stageFilterKey(sessionId,null);
   let entries=[];
   try{
    const stored=JSON.parse(window.localStorage.getItem(key)??'[]');
    if(Array.isArray(stored))entries=stored.filter(x=>x&&Number.isFinite(x.time)&&typeof x.plan==='string'&&typeof x.work==='string'&&Number.isInteger(x.count)&&Number.isInteger(x.total)).slice(0,30);
   }catch{}
   return data=>{
    const p=data.progress;
    if(!sessionId||data.stagesVisible===false||!p?.available||!p.scopeSource||p.basis==='historical'||!Array.isArray(p.stages))return [];
    const plan=stageFilterKey(sessionId,p.scopeSource);
    const ids=new Map(p.stages.map((s,i)=>[s.id,i+1]));
    const work=[];
    for(const [id,n] of ids){
     if(!data.waiting&&data.requestTiming?.running&&data.activeStages?.includes(id))work.push('#'+n+' ●');
     const agents=(data.agentBadges??[]).filter(a=>a.stageIds?.includes(id)).map(a=>'A'+a.number);
     if(agents.length)work.push('#'+n+' '+agents.join(', '));
     else if(data.backgroundStages?.[id]>0)work.push('#'+n+' ×'+data.backgroundStages[id]);
    }
    const next={plan,waiting:!!data.waiting,work:work.join(' · '),count:p.stages.filter(s=>s.status==='accepted'&&!s.needsReview).length,total:p.stages.length};
    const prev=entries[0];
    if(!prev||Object.keys(next).some(k=>next[k]!==prev[k])){
     entries=[{...next,time:Date.now(),changed:!!prev&&prev.plan!==plan,growth:prev?.plan===plan?Math.max(0,next.total-prev.total):0},...entries].slice(0,30);
     try{window.localStorage.setItem(key,JSON.stringify(entries));}catch{}
    }
    return entries;
   };
  }
  function historyView(entries,t){
   if(!entries?.length)return null;
   const ru=t===labels.ru;
   return h('details',{style:{marginBlock:8,fontSize:12}},
    h('summary',{style:{cursor:'pointer'}},ru?'История плана и назначений':'Plan and assignment history'),
    h('div',{style:{opacity:.8,marginBlock:5}},ru?'По наблюдениям в этом браузере. ● ведущий, A1 и далее — номера агентов на тот момент.':'Observed in this browser. ● lead, A1 etc. are agent slots at the time.'),
    h('div',{style:{maxHeight:180,overflowY:'auto'}},entries.map((e,i)=>h('div',{key:i,style:{paddingBlock:4,borderBottom:'1px solid #8883'}},
     new Date(e.time).toLocaleString()+' · '+(e.changed?(ru?'Смена плана · ':'Plan changed · '):'')+(e.growth>0?(ru?'План расширен на ':'Plan grew by ')+e.growth+' · ':'')+t.accepted+' '+e.count+'/'+e.total+' · '+([e.waiting?(ru?'Нужен ответ':'Waiting for input'):null,e.work].filter(Boolean).join(' · ')||(ru?'Нет привязки':'No assignment'))))));
  }
  function activityNote(rows,props,all=rows){
   const {value,t,offline}=props,ru=t===labels.ru;
   const lines=[];
   const minutes=Math.floor((Date.now()-Date.parse(value?.updatedAt))/60000);
   const live=rows.filter(r=>r.active||r.backgroundCount>0||r.linkedLive||r.fromRequest);
   const mismatch=live.filter(r=>!r.linkedLive&&r.stage.status!=='in_progress'&&!r.fromRequest);
   if(offline)lines.push(ru?'Нет связи. Показана последняя полученная сводка.':'Offline. Showing the last known report.');
   else if(mismatch.length||((props.running||props.runningSubagents>0)&&minutes>=60)){
    const current=mismatch.map(r=>'№'+(r.index+1)).join(', ');
    lines.push([current?(ru?'Сейчас в работе '+current+' · статус в плане отличается':'Working on '+current+' · plan status differs'):null,
     minutes>=60?(ru?'Сводка не обновлялась '+minutes+' мин':'Report age: '+minutes+' min'):null].filter(Boolean).join(' · '));
   }
   if(live.length){
    const links=parentLinks(all.map(r=>r.stage)).links;
    for(const r of live){
     const children=all.filter(x=>links.get(x.stage.id)===r.stage.id);
     if(!children.length||children.every(x=>x.stage.parentStageId===r.stage.id))continue;
     const done=children.filter(x=>x.stage.status==='accepted'&&!x.stage.needsReview).length;
     lines.push(t.planStageName+' '+(r.index+1)+(ru?' · принято подзадач ':' · subtasks accepted ')+done+'/'+children.length);
    }
   }
   return lines.length?h('div',{'data-task-activity-note':true,style:{fontSize:12,marginBlock:5}},lines.map((l,i)=>h('div',{key:i},l))):null;
  }
 function stepNotes(stage,t){
  if(!stage?.note||stage.needsReview)return null;
  const raw=stage.note.replace(/^\[[^\]\n]{1,24}\]\s*/,'');
  const matched=raw.match(/^(?:Подэтапы|Substeps):\s*(\d{1,4})\s*\/\s*(\d{1,4})\s*$/im);
  const field=pattern=>raw.match(pattern)?.[1]?.trim();
  const last=field(/^(?:Готово|Проверено|Done|Verified):[ \t]*([^\r\n]{1,200})$/im);
  const current=field(/^(?:Сейчас|Now):[ \t]*([^\r\n]{1,200})$/im)
   ??field(/(?:[.!?;][ \t]+)(?:Сейчас|Now):[ \t]*([^\r\n]{1,200}?)(?=[.!?;][ \t]+(?:Далее|Следующий шаг|Next):|$)/im);
  const next=field(/^(?:Далее|Следующий шаг|Next):[ \t]*([^\r\n]{1,200})$/im);
  const limit=field(/^(?:Ограничение|Отложено|Не проверено|Deferred|Limitation|Not tested):[ \t]*([^\r\n]{1,220})$/im)
    ??field(/(?:^|[.!?]\s+)Известное ограничение(?: \([^()\n]{1,55}\))?:[ \t]*([^\r\n]{1,220})$/i);
  const count=matched&&+matched[2]>0&&+matched[1]<=+matched[2]?matched[1]+'/'+matched[2]:null;
  if(!count&&!last&&!current&&!next&&!limit)return null;
  const ru=t===labels.ru;
  return {count,last,current,next,limit,summary:[count&&(ru?'Подэтапы ':'Substeps ')+count,last&&(ru?'Готово: ':'Done: ')+last,current&&(ru?'Сейчас: ':'Now: ')+current,next&&(ru?'Далее: ':'Next: ')+next].filter(Boolean).join(' · ')};
 }
 function stageSubstepLine(stage,stages,t){
  const notes=stepNotes(stage,t);
  if(stage.needsReview)return '';
  const children=(stages??[]).filter(child=>child.parentStageId===stage.id);
  if(!children.length||notes?.count)return notes?.summary??'';
  const accepted=children.filter(child=>child.status==='accepted'&&!child.needsReview).length;
  const ru=t===labels.ru;
  return [(ru?'Подэтапы ':'Substeps ')+accepted+'/'+children.length,notes?.summary].filter(Boolean).join(' · ');
 }
 function observePlanDelta(){
  let baseline;
  return report=>{
   if(!report?.available||!report.scopeSource||!Array.isArray(report.stages))return null;
   const current=new Map(report.stages.map(stage=>[stage.id,stage.reportedStatus??stage.status]));
   if(!baseline||baseline.scope!==report.scopeSource){
    baseline={scope:report.scopeSource,stages:current,previousScope:baseline?.scope};
   }
   const added=[...current.keys()].filter(id=>!baseline.stages.has(id)).length;
   const accepted=[...current].filter(([id,status])=>status==='accepted'&&baseline.stages.get(id)!=='accepted').length;
   return added||accepted||baseline.previousScope?{added,accepted,previousScope:baseline.previousScope}:null;
  };
 }
 function reviewReason(stage,t){
  if(!stage.needsReview)return '';
  const ru=t===labels.ru;
  const missing=['accepted','verification'].includes(stage.reportedStatus)&&!stage.evidence?.length;
  return [missing&&(ru?'Нет ссылки на результат':'Missing result link'),
    stage.reviewSources?.some(source=>source.kind==='plan')&&(ru?'Изменился или недоступен файл плана':'Plan file changed or unavailable'),
    stage.reviewSources?.some(source=>source.kind!=='plan')&&(ru?'Файл подтверждения изменился или недоступен':'Evidence file changed or unavailable')].filter(Boolean).join(' · ')||t.recheck;
 }
 function reviewSummary(all,t){
  const groups=new Map();
  for(const {stage,index} of all){
   const sources=stage.reviewSources??[];
   const onlyPlan=sources.some(source=>source.kind==='plan')&&sources.every(source=>source.kind==='plan');
   const missing=['accepted','verification'].includes(stage.reportedStatus)&&!stage.evidence?.length;
   if(onlyPlan&&!missing)continue;
   const reason=reviewReason({...stage,reviewSources:sources.filter(source=>source.kind!=='plan')},t);
   if(!reason)continue;
   if(!groups.has(reason))groups.set(reason,[]);
   groups.get(reason).push(index+1);
  }
  return [...groups].map(([reason,ids])=>{
   const ranges=[];
   for(const id of ids){
    const last=ranges.at(-1);
    if(last&&last[1]+1===id)last[1]=id;
    else ranges.push([id,id]);
   }
   return reason+' · № '+ranges.map(([a,b])=>a===b?a:a+'–'+b).join(', ');
  });
 }
 function progressContext(all,t,goal,runningSubagents=0,delta,report){
  const saved=all.filter(r=>(r.stage.reportedStatus??r.stage.status)==='accepted').length;
  const verified=all.filter(r=>r.stage.status==='accepted'&&!r.stage.needsReview).length;
  const assigned=all.filter(r=>r.backgroundCount>0).length;
  const incomplete=all.length-verified;
  const message=goal?.phase==='blocked'?t.goalStopped+' · '+(goal.roundsStarted>=goal.maxGoalRounds&&goal.maxGoalRounds>0?(t===labels.ru?'Лимит раундов исчерпан':'Round limit reached'):goal.reason||t.unknownReason):
   goal?.phase==='paused'?t.goalPaused:
   goal?.phase==='active'&&goal.activation==='disarmed'?t.goalInactive:
   goal?.phase==='complete'&&incomplete?(goal.global?t.globalEnded:t.goalEnded):null;
  const parts=[];
  const limits=all.filter(r=>stepNotes(r.stage,t)?.limit).map(r=>'№'+(r.index+1));
  if(limits.length)parts.push((t===labels.ru?'Этапы с ограничениями: ':'Stages with limitations: ')+limits.join(', '));
  if(delta?.previousScope)parts.push(t===labels.ru?'Открыта другая сводка. Предыдущий план — '+delta.previousScope:
   'A different report is open. Previous plan — '+delta.previousScope);
  if(report?.scopeNeedsReview)parts.push(t===labels.ru?'Изменился или недоступен общий файл плана. Нужна сверка всей сводки — '+report.scopeSource:
   'The shared plan file changed or is unavailable. Review the whole report — '+report.scopeSource);
  if(delta?.added||delta?.accepted)parts.push(t===labels.ru?'С открытия чата · добавлено '+delta.added+' · новых приёмок '+delta.accepted:
   'Since opening this chat · added '+delta.added+' · newly accepted '+delta.accepted);
  if(saved>verified)parts.push(t.savedCount+' '+saved+' · '+t.verifiedCount+' '+verified);
  if(all.some(r=>r.stage.needsReview)){
   const pending=all.filter(r=>r.stage.needsReview).length;
   const byStatus=['accepted','in_progress','verification','partial','planned','blocked','unknown'].map(key=>{
    if(key==='accepted'&&saved>verified)return null;
    const n=all.filter(r=>!r.stage.needsReview&&r.stage.status===key).length;
    return n?t[key]+' '+n:null;
   }).filter(Boolean);
   parts.push([t.recheck+' '+pending,...byStatus].join(' · '),...reviewSummary(all,t));
  }
  if(runningSubagents>0)parts.push(t.backgroundWork+' · '+runningSubagents+(assigned?' · '+t.linksCount+' · '+assigned:''));
  if(message)parts.push(message+(incomplete?' · '+t.remainingCount+' '+incomplete+' / '+all.length:''));
  return parts.length?h('div',{'data-task-context':true,style:{display:'grid',gap:4,fontSize:12,marginBlock:6,overflowWrap:'anywhere'}},
    ...parts.map((part,index)=>h('div',{key:index},part))):null;
 }
 function stageFilterKey(sessionId,scope){
  if(!sessionId)return null;
  // Do not store chat titles, paths or plan content in browser preferences.
  const source=JSON.stringify([sessionId,scope??null]);
  let a=2166136261,b=5381;
  for(let i=0;i<source.length;i++){
   a=Math.imul(a^source.charCodeAt(i),16777619);
   b=Math.imul(b,33)^source.charCodeAt(i);
  }
  return 'easytask.filters.v1.'+(a>>>0).toString(36)+'.'+(b>>>0).toString(36);
 }
 function readStageFilter(key){
  if(!key)return null;
  try{
   const saved=JSON.parse(window.localStorage.getItem(key));
   if(!['global','local','all'].includes(saved?.level)||!['all','remaining','recheck',...Object.keys(colors)].includes(saved?.value))return null;
   return saved;
  }catch{return null;}
 }
 function storeStageFilter(key,level,value){
  if(!key)return;
  try{
   if(level==='all'&&value==='all')window.localStorage.removeItem(key);
   else window.localStorage.setItem(key,JSON.stringify({level,value}));
  }catch{/* The selection still works in memory when browser storage is disabled. */}
 }
 function planGroups({rows:all,explicit}){
  const globalRows=all.filter(row=>row.level==='global');
  // A numbered plan may include headings only on some rows. Do not split it
  // solely because a few titles happen to start with "Stage N".
  const numericPlan=all.every(({stage})=>/^(?:stage)?\d+$/i.test(stage.id));
  const explicitLevel=all.some(({stage})=>/^\[(?:Глобальный|Global|Задача|Task)\]/iu.test(stage.note??''));
  const mixed=globalRows.length>0&&globalRows.length<all.length&&(!numericPlan||explicitLevel||explicit);
  return {mixed,globalRows};
 }
 function filteredStages(props){
  const progress=progressRows(props);
  const {rows:all,statusCounts}=progress;
  const {mixed,globalRows}=planGroups(progress);
  const {stageFilter='all',onStageFilter,t}=props;
  const level=mixed?props.stageLevel??'all':'all';
  const base=level==='all'?all:all.filter(row=>row.level===level);
  // A parent keeps its own status filters even while a linked child is busy.
  const confirmed=row=>row.active||row.fromRequest||row.backgroundCount>0||row.linkedLive;
   const hasLive=all.some(confirmed);
   const matches=(row,key)=>key==='all'||(key==='remaining'?(row.parentFocus?row.stage.status:row.status)!=='accepted':
   key==='recheck'?row.stage.needsReview:key==='in_progress'?(hasLive?confirmed(row):row.status===key||row.parentFocus||row.agentCount>0):(row.parentFocus&&row.stage.status!=='planned'?row.stage.status:row.status)===key);
  const rows=base.filter(row=>matches(row,stageFilter));
  const options=[['all',t.allStages],['remaining',t.remainingStages],['recheck',t.recheck],
   ...Object.keys(colors).map(status=>[status,status==='accepted'?t.onlyAccepted:t[status]])]
   .map(([id,label])=>[id,label,base.filter(row=>matches(row,id)).length]);
  const localRows=all.filter(row=>row.level==='local');
  const mainStages=props.separateGlobal?(t===labels.ru?'Основные этапы':'Main stages'):t.globalStages;
  const acceptedIn=group=>group.filter(row=>row.stage.status==='accepted'&&!row.stage.needsReview).length;
  const levelLabel=(name,group)=>name+' · '+acceptedIn(group)+'/'+group.length;
  // Filter displayed items only. Section totals and row numbers follow the full plan.
  const groups=mixed&&level==='all'?
   [['global',mainStages,globalRows],['local',t.localStages,localRows]].map(([id,name,items])=>({
    id,name,accepted:acceptedIn(items),total:items.length,rows:items.filter(row=>matches(row,stageFilter))
   })).filter(group=>group.rows.length):[{id:level,rows}];
  const levels=mixed&&props.onLevel?h('select',{'aria-label':t.level,value:level,onChange:e=>props.onLevel(e.target.value),
   style:{...button,padding:'4px 6px',maxWidth:'100%',background:'light-dark(#fff,#212326)'}},
   h('option',{value:'all'},t.allLevels),h('option',{value:'global'},levelLabel(mainStages,globalRows)),
   h('option',{value:'local'},levelLabel(t.localStages,localRows))):null;
  const control=onStageFilter?h('div',{style:{display:'flex',gap:6,alignItems:'center',marginInlineStart:'auto',maxWidth:'100%',flexWrap:'wrap'}},
   levels,all.length>0&&(stageFilter!=='all'||level!=='all')?h('span',{role:'status',style:{fontSize:12}},t.shownStages+' '+rows.length+'/'+all.length):null,
   h('select',{'aria-label':t.filterStages,title:t.filterStages,value:stageFilter,onChange:e=>onStageFilter(e.target.value),
    style:{...button,padding:'4px 6px',maxWidth:'100%',borderColor:stageFilter==='all'?'#8885':'#5685ef',background:'light-dark(#fff,#212326)'}},
    ...options.map(([id,label,count])=>h('option',{key:id,value:id},all.length?label+' ('+count+')':id==='all'?t.filterStages:label)))):null;
  const empty=h('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginTop:8}},
   t.emptyStages,h('button',{type:'button',style:button,onClick:()=>{if(props.onResetFilters)props.onResetFilters();else{props.onLevel?.('all');onStageFilter('all');}}},t.resetStages));
  return {all,rows,groups,statusCounts,control,empty};
 }
 function planScopeSummary({globalReport,working,globalGoal,savedOnly,t}){
  if(!working&&!savedOnly&&(!globalGoal||globalReport))return null;
  const ru=t===labels.ru;
  const globalLabel=ru?'Глобальный план':'Global plan';
  const workLabel=ru?'Текущая сводка':'Current report';
  const multiple=globalReport||globalGoal;
  const saved=ru?'Сохранённая сводка · сессия ещё не загружена':'Saved report · session not loaded';
  const date=new Date(working?.updatedAt??globalReport?.updatedAt??NaN);
  const savedDate=Number.isFinite(date.getTime())?date.toLocaleString(ru?'ru-RU':'en'):null;
  const rowStyle={display:'flex',flexWrap:'wrap',alignItems:'baseline',gap:'4px 8px',overflowWrap:'anywhere'};
  return h('div',{'data-task-plan-scope':true,style:{display:'grid',gap:4,padding:'6px',fontSize:12}},
   savedOnly?h('span',{role:'status'},[saved,savedDate].filter(Boolean).join(' · ')):null,
   globalGoal&&!globalReport?h('div',{'data-task-global-plan':true},
    globalLabel+' · '+(ru?'отдельная сводка ещё не сохранена':'separate report not saved yet')):null,
   working?h('div',{'data-task-working-plan':true,style:rowStyle,title:working.scopeSource},
    multiple?h('strong',null,workLabel):null,
    h('span',null,[working.title??working.scopeSource,multiple?t.accepted+' '+working.accepted+' / '+working.total:null].filter(Boolean).join(' · '))):null);
 }
 const globalDockCss=[
  '.easytask-global-dock{box-sizing:border-box;width:calc(100% - 2 * var(--dsh-composer-side-clearance,16px));max-width:var(--dsh-composer-card-max-width,952px);margin:6px auto 0;display:flex;flex-direction:column-reverse;align-items:stretch;color:inherit;font-size:12px}',
  '.easytask-global-tab{position:relative;align-self:center;display:inline-flex;align-items:center;gap:6px;min-height:27px;margin-bottom:-1px;padding:3px 8px;background:light-dark(#f5f6f7,#252830);border:1px solid #8885;border-bottom-color:transparent;border-radius:9px 9px 0 0;color:inherit;font:inherit;font-weight:600;cursor:pointer}',
  '.easytask-global-tab:hover{background:light-dark(#ecf1fc,#303c56)}',
  '.easytask-global-tab[aria-expanded=true]{border-color:#5485df;border-bottom-color:transparent}',
  '.easytask-global-tab:focus-visible{outline:2px solid #5485df;outline-offset:2px}',
  '.easytask-global-sheet{margin-bottom:5px;border:1px solid #8885;border-radius:10px;background:light-dark(#fff,#212326);padding:8px 11px;animation:easytask-plan-rise 160ms ease-out both}',
  '.easytask-global-sheet[hidden]{display:none}',
  '@keyframes easytask-plan-rise{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}',
  '@media(prefers-reduced-motion:reduce){.easytask-global-sheet{animation:none}}',
  '@media(max-width:320px){.easytask-global-dock{width:calc(100% - 12px)}}',
 ].join('');
 function globalPlanDock({report,t,regionId,open,trigger,onToggle,onClose,onDetails}){
  if(!report)return null;
  const ru=t===labels.ru;
  const label=ru?'Глобальный план':'Global plan';
  const tally=report.accepted+' / '+report.total;
  return h('div',{className:'easytask-global-dock','data-task-global-plan':true,
   onKeyDown:event=>{if(open&&event.key==='Escape'){event.stopPropagation();event.preventDefault();onClose();trigger.current?.focus();}}},
   h('style',null,globalDockCss),
   h('button',{type:'button',ref:trigger,className:'easytask-global-tab','data-task-global-trigger':true,
    'aria-controls':regionId,'aria-expanded':open,onClick:onToggle},
    label,h('span',{style:{fontVariantNumeric:'tabular-nums'},'aria-label':t.accepted+' '+tally},tally),foldArrow(!open)),
   h('section',{id:regionId,hidden:!open,className:'easytask-global-sheet','aria-label':label,'data-task-global-drawer':true},open?h(React.Fragment,null,
    h('div',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:'4px 12px',marginBottom:6}},
     h('strong',null,report.title),
     h('button',{type:'button',style:{...button,padding:'3px 7px'},'aria-haspopup':'dialog',onClick:onDetails},ru?'Подробности':'Details')),
    report.needsReview?h('div',{style:{marginBottom:5}},t.recheck):null,
    h('ul',{tabIndex:0,'aria-label':ru?'Этапы глобального плана':'Global plan stages',
     style:{listStyle:'none',margin:0,padding:0,maxHeight:'min(45dvh, 360px)',overflowY:'auto',overscrollBehavior:'contain'}},
     report.stages.map(stage=>{
      const status=stage.needsReview?'unknown':Object.hasOwn(colors,stage.status)?stage.status:'unknown';
      return h('li',{key:stage.id,style:{display:'grid',gridTemplateColumns:'minmax(0,1fr) auto',alignItems:'baseline',
       gap:'3px 10px',padding:'4px 0',borderTop:'1px solid #8884',overflowWrap:'anywhere'}},
       h('span',null,stageText(stage,stage.title)),h('span',{style:{display:'inline-flex',alignItems:'center',gap:5,whiteSpace:'nowrap'}},
        stageSwatch(status,16),stage.needsReview?t.recheck:t[status]));
     }))):null));
 }
 function ProgressDialog(props){
  const {kind,value:p,t,chain,onClose}=props;
  const {all,rows,groups,statusCounts,control,empty}=filteredStages(props);
  const legend=kind==='legend';
  const detailBody=!p?.available?h(React.Fragment,null,
   h('p',{role:'status'},p?.reason==='invalid-progress'?t.badStages:t.pendingStages),control,
   h('button',{type:'button',style:button,onClick:()=>{onClose();props.onRequest();}},t.requestStages)):
   !legend?h(React.Fragment,null,
   h('p',null,t.countNote),p.scopeSource?h('p',{style:{overflowWrap:'anywhere'}},t.scope+': '+p.scopeSource):null,
   p.needsReview&&!all.some(r=>r.stage.needsReview)?h('p',{role:'status',style:{padding:'7px 9px',border:'1px solid #8885',borderRadius:6}},t.review):null,
   progressContext(all,t,props.goal,props.runningSubagents,props.delta,p),activityNote(all,props),historyView(props.activityHistory,t),workBreakdown(all,t),control,rows.length?StageTable({groups,chain,t}):empty):null;
  return h(Modal,{title:legend?t.stageLegend:t.details,onClose,maxWidth:legend?undefined:940},
   legend?h(React.Fragment,null,StageStatuses({t,statusCounts}),agentLegend(t)):h('section',{'data-task-stage-details':true,style:{fontSize:13}},detailBody),
   h('div',{style:{display:'flex',justifyContent:'flex-end',marginTop:14}},h('button',{type:'button',style:button,onClick:onClose},t.closeNotifications)));
 }
 function plainWork(text,note,t){
  const summary=/^(?:\[(?:Функция|Стенд|Feature|Test setup)\]\s*)?(?:Сейчас|Now):[ \t]*([^\r\n]{1,160})[ \t]*(?:\r?\n|$)/i.exec(note??'')?.[1]?.trim();
  if(summary)return summary;
  if(t!==labels.ru)return text;
  const simple=text.replace(/^P\d+\s+шаг\s+\d+\s*:\s*/i,'')
   .replace(/совмещение тестовых точек/gi,'объединяем тесты')
   .replace(/контроль send_once(?!\w)/gi,'проверяем, что сообщение отправляется один раз')
   .replace(/регрессионное тестирование/gi,'проверка, что старые функции работают после изменений');
  return simple.charAt(0).toUpperCase()+simple.slice(1)||text;
 }
 function workLabel(stage,title,t){
  const original=stageText(stage,stage.title);
  const label=plainWork(original,stage.needsReview?null:stage.note,t);
  return original&&label!==original?title.replace(original,()=>label):title;
 }
 function StageActivity({rows,stages,t,solo,assignmentHint,running,runningSubagents,unmarkedSubagents,agentBadges=[],accepted,total}){
  const live=rows.filter(row=>row.active||row.backgroundCount||row.linkedLive);
  const hinted=rows.some(row=>row.fromRequest);
  const visible=rows.filter(row=>row.fromRequest||live.includes(row)||(!hinted&&(row.parentFocus||(!live.length&&row.recorded))));
  const unknown=unmarkedSubagents??(live.some(row=>row.backgroundCount)?0:runningSubagents);
  const awaiting=running&&accepted<total&&!visible.length&&!unknown;
  if(!visible.length&&!unknown&&!awaiting)return null;
  const entry={display:'flex',gap:7,alignItems:'flex-start',overflowWrap:'anywhere'};
  return h('div',{role:'status','data-task-active-summary':true,style:{display:'grid',gap:6,marginTop:8,padding:'7px 9px',border:'1px solid #8885',borderRadius:6,fontSize:12}},
   h('strong',null,hinted?(assignmentHint?.continued?(t===labels.ru?'Продолжение по ветке':'Continuing on the same branch'):(t===labels.ru?'Поручение текущего хода':'Current turn assignment')):live.length||unknown||awaiting?t.activeStages:t.recordedStages),
   ...visible.map(({stage,title,active,backgroundCount,agentCount,numbers,recorded,parentFocus,childWork})=>{
    const substep=stageSubstepLine(stage,stages,t);
    const people=[active?(solo?.name??t.stageLead):null,agentCount&&!numbers.length?t.stageBackground+' · '+agentCount:null].filter(Boolean).join(' · ');
    return h('div',{key:stage.id,'data-task-activity-stage':stage.id,style:entry},stageSwatch(recorded&&!parentFocus?'unknown':'in_progress'),
     h('div',{style:{minWidth:0}},h('span',{title:workLabel(stage,title,t)===title?undefined:title},workLabel(stage,title,t)),childWork.length?h('span',null,' → '+childWork.map(item=>item.title).join(' · ')):null,
      parentFocus&&recorded&&(live.length||unknown)?h('span',null,' · '+t.recordedStage):null,people?h('span',{style:{marginInlineStart:8,fontWeight:650}},people):null,numbers.length?h('span',{style:{marginInlineStart:6}},agentBadgesView(numbers,t)):null,
      substep?h('div',{'data-task-substeps':true,style:{marginTop:3}},substep):null));
   }),
   unknown?h('div',{'data-task-background-summary':true,style:entry},stageSwatch('unknown'),
    h('span',null,t.stageBackground+' · '+unknown+' · '+t.backgroundUnknown),agentBadgesView(agentBadges.filter(a=>!a.stageIds.length).map(a=>a.number),t)):null,
   awaiting?h('div',{style:entry},stageSwatch('unknown'),solo?(t===labels.ru?'Агент работает. Этап не указан.':'Agent working. No stage specified.'):t.awaitingStage):null);
 }
 Object.assign(labels.ru,{reports:'Отчёты',reportSearch:'Поиск по запросам и ответам',reportSearchHint:'Введите слово или фразу',reportChat:'Чат',thisChat:'Текущий чат',reportDay:'Дата',reportClearFilters:'Сбросить фильтры',reportOlder:'Ранние отчёты',reportTurn:'Ход',reportNone:'Отчёты пока отсутствуют.',reportNoMatch:'По этому запросу ничего не найдено.',reportError:'Не удалось загрузить отчёты.',reportRetry:'Повторить',reportNoText:'Итоговое сообщение для этого хода отсутствует.',reportTruncated:'Показано начало. Полный текст доступен в чате.',reportOriginal:'Исходный запрос',reportGoal:'Запрос автопродолжения',reportAnswer:'Ответ агента',reportNoPrompt:'Исходный запрос для этого хода отсутствует в журнале.',reportStatuses:{completed:'Завершён',error:'Ошибка',interrupted:'Прерван',forked:'Продолжен в другом чате',unknown:'Исход не определён'}});
 Object.assign(labels.en,{reports:'Reports',reportSearch:'Search requests and replies',reportSearchHint:'Enter a word or phrase',reportChat:'Chat',thisChat:'Current chat',reportDay:'Date',reportClearFilters:'Clear filters',reportOlder:'Older reports',reportTurn:'Turn',reportNone:'No reports yet.',reportNoMatch:'No reports match your search.',reportError:'Could not load reports.',reportRetry:'Retry',reportNoText:'This turn has no final response.',reportTruncated:'Only the beginning is shown. See the chat for the full text.',reportOriginal:'Original request',reportGoal:'Automatic continuation request',reportAnswer:'Agent response',reportNoPrompt:'The log has no original request for this turn.',reportStatuses:{completed:'Completed',error:'Error',interrupted:'Interrupted',forked:'Continued in another chat',unknown:'Unknown outcome'}});
 const reportColors={completed:'#11723f',error:'#b22242',interrupted:'#985400',forked:'#793cb3',unknown:'#56637a'};
 const reportHeading=text=>(text?.split('\n').find(line=>line.trim())??'').replace(/^\s*(?:#{1,6}\s+|[-*]\s+)?/,'')
  .replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*`]/g,'').trim().slice(0,125);
 function reportInline(text){
  return text.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`|\[[^\]\n]+\]\((?:<[^>\n]+>|[^)\n]+)\))/g).filter(Boolean).map((part,index)=>{
   if(part.startsWith('**')&&part.endsWith('**'))return h('span',{key:index,style:{fontWeight:500}},part.slice(2,-2));
   if(part.startsWith('`')&&part.endsWith('`'))return h('code',{key:index},part.slice(1,-1));
   const link=/^\[([^\]]+)\]\(<?([^)>]+)>?\)$/.exec(part);
   if(!link)return part;
   const [,title,target]=link;
   if(/^https?:\/\//i.test(target))return h('a',{key:index,href:target,target:'_blank',rel:'noopener noreferrer'},title);
   return h('span',{key:index,title:target},title);
  });
 }
 function reportContent(text){
  return text.split(/^[ \t]*```[^\n]*\n([\s\S]*?)^[ \t]*```[ \t]*$/m).flatMap((part,index)=>{
   if(index%2)return h('pre',{key:index,style:{padding:10,borderRadius:6,background:'#8882',overflowX:'auto'}},h('code',null,part));
   return part.trim().split(/\n[ \t]*\n/).filter(Boolean).map((paragraph,row)=>{
    const key=index+'-'+row;
    const lines=paragraph.split('\n');
    const heading=/^(?:#{1,6}\s+)(.+)$/.exec(lines[0]);
    if(heading){
     return h('section',{key},h('h4',{style:{margin:'12px 0 5px',fontWeight:500}},...reportInline(heading[1])),
      lines.length>1?h('p',{style:{whiteSpace:'pre-wrap'}},...reportInline(lines.slice(1).join('\n'))):null);
    }
    const numbered=lines.every(line=>/^\s*\d+[.)]\s+/.test(line));
    if(numbered||lines.every(line=>/^\s*[-*]\s+/.test(line))){
     return h(numbered?'ol':'ul',{key,style:{paddingInlineStart:23}},...lines.map((line,i)=>
      h('li',{key:i,style:{marginBlock:4}},...reportInline(line.replace(/^\s*(?:[-*]|\d+[.)])\s+/,'')))));
    }
    return h('p',{key,style:{whiteSpace:'pre-wrap',margin:'0 0 10px'}},...reportInline(paragraph));
   });
  });
 }
 const reportCss='[data-task-report-layout]{display:grid;grid-template-columns:minmax(210px,1fr) minmax(0,2fr);gap:14px}[data-task-report-list],[data-task-report-body]{overflow:auto;max-height:52vh}@media(max-width:700px){[data-task-report-layout]{grid-template-columns:1fr}[data-task-report-list]{max-height:220px}[data-task-report-body]{max-height:none;overflow:visible}}';
 function Explanation({t,result,onClose,onRetry,onDraft}){
  const ru=t===labels.ru,word=(a,b)=>ru?a:b;
  const [picked,pick]=useState({}),[custom,edit]=useState(null),[notice,say]=useState('');
  const v=result.value;
  const generated=v?.decisions.flatMap((d,i)=>picked[i]==null?[]:[d.options[picked[i]].reply]).join('\n\n')??'';
  const reply=custom??generated;
  const pickOne=(i,j)=>{if(custom!==null)return;pick({...picked,[i]:picked[i]===j?null:j});say('');};
  const muted={fontSize:12,opacity:.8,lineHeight:1.45};
  const card={border:'1px solid #8885',borderRadius:10,padding:12,display:'grid',gap:7,minWidth:0};
  const err=result.error;
  const [seconds,setSeconds]=useState(0);
  useEffect(()=>{
   setSeconds(0);
   if(v||err)return;
   const start=Date.now(),timer=setInterval(()=>setSeconds(Math.floor((Date.now()-start)/1000)),1000);
   return ()=>clearInterval(timer);
  },[result]);
  const failures={
   timeout:word('Время ожидания модели истекло.','The model timed out.'),
   incomplete:word('Ответ модели превысил лимит длины.','Model output exceeded the length limit.'),
   'invalid-explanation':word('Не удалось разобрать варианты ответа модели.','Could not parse the reply options.'),
   'no-model':word('Подключение модели недоступно.','The model connection is unavailable.'),
   'model-failed':word('Модель прервала ответ.','The model stopped before finishing.')
  };
  const draft=async()=>{
   if(onDraft?.(reply.trim())){onClose();return;}
   say(word('Черновик изменился. Скопируйте ответ вручную.','Draft changed. Copy the reply manually.'));
  };
  return h(Modal,{title:word('Отчёт простыми словами','Report explained'),onClose,maxWidth:680},
   h('div',{'data-explanation':true,style:{display:'grid',gap:12,lineHeight:1.48,fontSize:14,overflowWrap:'anywhere'}},
    !v&&!err?h('div',{role:'status'},word('Готовлю пояснение…','Preparing explanation…')+' '+seconds+word(' с',' s')):null,
    err?h('div',{role:'alert'},failures[err]??(err==='no-report'?word('Нет подходящего завершённого ответа. Выберите текстовый отчёт в меню «Отчёты».','No eligible reply. Pick a text report in Reports.'):err==='busy'?word('Пояснение уже готовится.','An explanation is already in progress.'):word('Не удалось получить пояснение от исходной модели. Чат не изменён.','The original model could not explain this report. Your chat is unchanged.'))):null,
    v?h(React.Fragment,null,
     h('div',{style:muted},word('Ход ','Turn ')+v.ordinal+' · '+new Date(v.time).toLocaleString(ru?'ru-RU':'en')+' · '+v.model),
     h('div',{style:{...card,background:'color-mix(in srgb,#5080ee 8%,transparent)'}},
      h('strong',null,word('Главное','Summary')),h('div',{style:{whiteSpace:'pre-wrap'}},v.summary),
      v.remaining?h('div',null,h('strong',{style:{display:'block',marginBottom:4}},word('Что осталось','What remains')),v.remaining):null),
     h('details',null,h('summary',{style:{cursor:'pointer'}},word('Исходный отчёт','Original report')),h('div',{style:{whiteSpace:'pre-wrap',marginTop:8}},v.original)),
     v.plain?h('div',null,word('Модель ответила текстом. Можно написать ответ ниже.','The model replied in plain text. Write your reply below.')):v.decisions.length?h('div',null,word('Выберите ответы по пунктам. Можно пропустить любой вопрос.','Choose replies. You can skip any question.')):h('div',null,word('В отчёте нет вопросов к вам.','No questions for you in this report.')),
     ...v.decisions.map((d,i)=>h('section',{key:i,style:card},
      h('strong',null,(i+1)+'. '+d.question),h('div',null,d.why),
      ...d.options.map((o,j)=>h('button',{key:j,type:'button','aria-pressed':picked[i]===j,disabled:custom!==null,onClick:()=>pickOne(i,j),
       style:{...button,whiteSpace:'normal',width:'100%',height:'auto',textAlign:'left',display:'grid',gap:4,padding:'10px 12px',borderRadius:8,background:picked[i]===j?'color-mix(in srgb,#5080ee 16%,transparent)':'transparent',border:'1px solid '+(picked[i]===j?'#5080ee':'#8885')}},
       h('span',null,picked[i]===j?'✓ ':'',o.reply,o.recommended?h('span',{style:{...muted,marginLeft:7}},word('Рекомендуется','Recommended')):null),h('span',{style:muted},o.effect))))),
     h('label',null,word('Ваш ответ','Your reply'),h('textarea',{rows:4,value:reply,onChange:e=>{edit(e.target.value);say('');},placeholder:word('Выберите варианты выше или напишите свой ответ','Choose options or write your own reply'),style:{display:'block',boxSizing:'border-box',width:'100%',resize:'vertical',border:'1px solid #8886',borderRadius:8,padding:9,marginTop:5,font:'inherit',color:'inherit',background:'transparent'}})),
     custom!==null?h('button',{type:'button',style:button,onClick:()=>edit(null)},word('Сбросить правки и вернуться к выбору','Discard edits and return to choices')):null,
     h('div',{style:muted},word('Проверьте текст перед отправкой. В чат попадёт только черновик.','Check the text before sending. Only a draft will be inserted.'))):null,
    notice?h('div',{role:'status'},notice):null,
    h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8,flexWrap:'wrap'}},
     h('button',{type:'button',style:button,onClick:onClose},word('Закрыть','Close')),
     err&&err!=='no-report'?h('button',{type:'button',style:button,onClick:onRetry},word('Повторить','Retry')):null,
     v?h('button',{type:'button',style:button,disabled:!reply.trim(),onClick:async()=>{try{await navigator.clipboard.writeText(reply.trim());say(word('Скопировано','Copied'));}catch{say(word('Выделите и скопируйте текст вручную.','Copy the text manually.'));}}},word('Скопировать','Copy')):null,
     v&&onDraft?h('button',{type:'button',disabled:!reply.trim(),style:{...button,background:'#2956ce',color:'white',opacity:reply.trim()?1:.5},onClick:draft},word('Вставить в чат','Insert into chat')):null)));
 }
 function Reports({sessionId,chats,api,t,lang,onClose,onExplain,picker=false,reportId}){
  const [chat,setChat]=useState(sessionId),[query,setQuery]=useState(''),[day,setDay]=useState(''),[revision,reload]=useState(0);
  const [data,setData]=useState(null),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(false);
  const request=useRef(null);
  const params={sessionId:chat,...query.trim()?{query:query.trim()}:{}};
  if(day){
   const start=new Date(day+'T00:00:00');
   const next=new Date(start);next.setDate(start.getDate()+1);
   if(Number.isFinite(start.getTime()))Object.assign(params,{from:start.getTime(),to:next.getTime()-1});
  }
  const load=async(before)=>{
   request.current?.abort();
   const ac=new AbortController();request.current=ac;setBusy(true);setError(false);
   try{
    const boundary=before??(!query.trim()&&!day&&reportId?reportId+1:undefined);
    const response=await api('reports',{...params,...boundary?{before:boundary}:{}},ac.signal);
    if(!response?.ok||!Array.isArray(response.value?.items))throw Error();
    if(!ac.signal.aborted)setData(previous=>before&&previous?{...response.value,items:[...previous.items,...response.value.items]}:response.value);
   }catch{if(!ac.signal.aborted)setError(true);}
   finally{if(!ac.signal.aborted)setBusy(false);}
  };
  useEffect(()=>{
   request.current?.abort();
   setData(null);setSelected(reportId??null);setError(false);setBusy(true);
   const timer=setTimeout(()=>void load(),query.trim()?230:0);
   return()=>{clearTimeout(timer);request.current?.abort();};
  },[chat,query,day,revision,reportId]);
  const items=data?.items??[];
  const current=items.find(row=>row.id===selected)??items[0];
  const date=new Intl.DateTimeFormat(lang,{dateStyle:'long'});
  const time=new Intl.DateTimeFormat(lang,{timeStyle:'short'});
  const groups=new Map();
  for(const row of items){
   const label=date.format(row.time);
   if(!groups.has(label))groups.set(label,[]);
   groups.get(label).push(row);
  }
  const badge=row=>h('span',{style:{display:'inline-flex',gap:5,alignItems:'center',fontSize:12}},
   h('span',{'aria-hidden':true,style:{width:8,height:8,background:reportColors[row.status],borderRadius:3}}),
   t.reportStatuses[row.status]??t.reportStatuses.unknown);
  const heading=row=>(picker&&reportHeading(row.text))||reportHeading(row.request?.text)||(row.request?.kind==='goal'?t.reportGoal:t.reportTurn+' '+row.ordinal);
  const filter=(label,width,field)=>h('label',{style:{display:'grid',gap:4,flex:width,minWidth:0,fontSize:12}},h('span',null,label),field);
  const sectionTitle={fontSize:13,fontWeight:500,margin:'0 0 7px'};
  return h(Modal,{title:picker?(lang==='ru'?'Какой отчёт объяснить?':'Which report should I explain?'):t.reports,onClose,maxWidth:1050},
   picker?h('p',{style:{fontSize:13,margin:'0 0 12px'}},lang==='ru'?'Здесь только завершённые ответы этого чата. Выберите нужный и проверьте текст. Кнопка «Объяснить выбранный» отправит его исходной модели отдельным запросом.':'Only finished replies in this chat are shown. Preview one before sending it to the original model in a separate request.'):null,
   h('style',null,reportCss),
   h('div',{style:{display:'flex',gap:10,flexWrap:'wrap',alignItems:'end',marginBottom:16}},
    chats.length>1?filter(t.reportChat,'0 1 205px',h('select',{'aria-label':t.reportChat,style:input,value:chat,onChange:e=>setChat(e.target.value)},
     ...chats.map(row=>h('option',{key:row.id,value:row.id},row.title||t.thisChat)))):null,
    filter(t.reportSearch,'1 1 190px',h('input',{type:'search','aria-label':t.reportSearch,placeholder:t.reportSearchHint,style:input,maxLength:200,value:query,onChange:e=>setQuery(e.target.value)})),
    filter(t.reportDay,'0 1 145px',h('input',{type:'date','aria-label':t.reportDay,style:input,value:day,onChange:e=>setDay(e.target.value)})),
    day||query?h('button',{type:'button',style:button,onClick:()=>{setDay('');setQuery('');}},t.reportClearFilters):null),
   error?h('p',{role:'alert'},t.reportError,' ',h('button',{type:'button',style:button,onClick:()=>reload(n=>n+1)},t.reportRetry)):null,
   !items.length&&!error?h('p',{role:'status'},busy?t.loading:query.trim()||day?t.reportNoMatch:t.reportNone):null,
   items.length?h('div',{'data-task-report-layout':true},
    h('nav',{'aria-label':t.reports,'data-task-report-list':true,style:{display:'grid',gap:8,paddingInlineEnd:5,alignContent:'start'}},
     ...Array.from(groups,([label,rows])=>h('section',{key:label},h('h4',{style:{margin:'2px 0 6px',fontSize:12,fontWeight:500,opacity:.8}},label),
      ...rows.map(row=>h('button',{key:row.id,type:'button','aria-current':current?.id===row.id?'true':undefined,onClick:()=>setSelected(row.id),
       style:{...button,width:'100%',textAlign:'start',padding:8,marginBottom:4,borderColor:current?.id===row.id?'#6c96fa':'#8883',background:current?.id===row.id?'#6c96fa18':'transparent'}},
       h('span',{style:{display:'block',fontSize:13,fontWeight:400,lineHeight:1.35,overflowWrap:'anywhere'}},heading(row)),
       h('div',{style:{display:'flex',flexWrap:'wrap',gap:8,marginTop:4}},h('time',{dateTime:new Date(row.time).toISOString()},time.format(row.time)),badge(row)))))),
     data.nextBefore?h('button',{type:'button',style:button,disabled:busy,onClick:()=>void load(data.nextBefore)},busy?t.loading:t.reportOlder):null),
    current?h('article',{'data-task-report-body':true,style:{minWidth:0,padding:'10px 12px',border:'1px solid #8884',borderRadius:8,fontSize:14,lineHeight:1.55,overflowWrap:'anywhere'}},
     h('div',{style:{display:'flex',gap:'4px 11px',flexWrap:'wrap',borderBottom:'1px solid #8884',paddingBottom:8,marginBottom:10}},
      h('time',{dateTime:new Date(current.time).toISOString()},date.format(current.time)+' · '+time.format(current.time)),
      h('span',null,t.reportTurn+' '+current.ordinal),badge(current),onExplain&&chat===sessionId&&current.text&&!current.truncated?h('button',{type:'button',disabled:busy,style:picker?{...button,background:'#2956ce',color:'white',marginInlineStart:'auto'}:button,onClick:()=>onExplain(current.id)},picker?(lang==='ru'?'Объяснить выбранный':'Explain selected'):lang==='ru'?'Объяснить отчёт':'Explain report'):null,current.duration===null?null:h('span',null,duration(current.duration))),
     h(picker?'details':'section',{style:{padding:'9px 11px',marginBottom:12,borderRadius:6,background:'#8882'}},
      h(picker?'summary':'h4',{style:sectionTitle},current.request?.kind==='goal'?t.reportGoal:t.reportOriginal),
      current.request?.text?h('div',{style:{whiteSpace:'pre-wrap',margin:0}},current.request.text):h('div',{style:{opacity:.75}},t.reportNoPrompt),
      current.request?.truncated?h('p',{style:{opacity:.75}},t.reportTruncated):null),
     h('section',null,h('h4',{style:sectionTitle},t.reportAnswer),current.text?reportContent(current.text):h('p',null,t.reportNoText),
      current.truncated?h('p',{style:{opacity:.75}},t.reportTruncated):null)):null):null,
   h('div',{style:{display:'flex',justifyContent:'flex-end',marginTop:14}},h('button',{type:'button',style:button,onClick:onClose},t.closeNotifications)));
 }
 function stageGrid(count,focus){
  if(focus)return {display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:8};
  // Keep short plans compact. Narrow panels wrap before labels start clipping.
  const columns=Math.min(12,count);
  return {display:'grid',gap:5,width:'100%',maxWidth:columns*116+(columns-1)*5,
   gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,max(68px,calc((100% - 55px) / 12))),1fr))'};
 }
 function focusCaption({stage,title,active,recorded,childWork,numbers,agentCount,t,solo,stages}){
  const substep=stageSubstepLine(stage,stages,t);
  const badges=agentBadgesView(numbers,t,agentCount);
  return h('div',{'data-task-activity-stage':stage.id,style:{minWidth:0,fontSize:13,lineHeight:1.45,overflowWrap:'anywhere'}},
   h('div',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'4px 8px'}},
    badges,active?h('span',{style:{fontSize:12,opacity:.8}},solo?.name??t.stageLead):null,
    h('span',{title:workLabel(stage,title,t)===title?undefined:title,style:{minWidth:0,flex:'1 1 160px'}},workLabel(stage,title,t))),
   recorded?h('div',{style:{fontSize:12,opacity:.8}},t.recordedStage):null,
   ...childWork.map(item=>h('div',{key:item.id,style:{fontSize:12,opacity:.85,marginTop:2}},'↳ '+item.title)),
   substep?h('div',{'data-task-substeps':true,style:{marginTop:3}},substep):null);
 }
 function Progress(props){
  const {value:p,t,running=false,showPercent=true,expandedDetails=false,runningSubagents=0,unmarkedSubagents}=props;
  const {all,rows,groups,statusCounts,control,empty}=filteredStages(props);
  const counts=p?.available?
    [all.length>1&&all.length===rows.length?t.planStageRange+' 1–'+all.length:null,
     t.planStageTotal+': '+p.total,expandedDetails?null:t.accepted+': '+(statusCounts.accepted??0)].filter(Boolean).join(' · '):null;
  const stageHeight=showPercent?(expandedDetails?24:18):8;
  const focus=props.stageFilter==='in_progress';
  return h('section',{'aria-label':t.progress,style:{marginTop:10,paddingTop:9,borderTop:'1px solid #8883'}},
   h('div',{style:{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}},h('strong',null,t.progress),counts?h('span',null,counts):null,p?.available&&!props.idle?control:null),
   !p?.available?h('p',{style:{fontSize:12,opacity:.75}},t.noProgress):h(React.Fragment,null,
    progressContext(all,t,props.goal,runningSubagents,props.delta,p),
    props.idle?null:!rows.length?empty:groups.map((group,position)=>h('div',{key:group.id,
     style:group.name?{marginTop:9,...(position?{paddingTop:9,borderTop:'1px solid #8885'}:{})}:undefined},
     group.name?levelHeading(group,t):null,
     h('div',{role:'list','aria-label':group.name??t.progress,style:{...stageGrid(group.rows.length,focus),marginTop:group.name?7:9}},group.rows.map(({stage,index,active,fromRequest,backgroundCount,agentCount,numbers,status,recorded,title,estimate,parentFocus,childWork,glow})=>{
     const {text:percentage,label:amount}=stagePercentage(fromRequest?'in_progress':status,fromRequest?null:estimate,t);
     const live=active||backgroundCount>0||glow;
     const activeDash=live&&percentage==='—';
     const striped=status==='planned'&&!parentFocus&&!fromRequest;
     const label=title+(childWork.length?' → '+childWork.map(item=>item.title).join(' · '):'')+': '+(recorded?t.recordedStage:stage.needsReview&&stage.reportedStatus?t.priorStatus+' · '+t[stage.reportedStatus]:t[status])+(showPercent?' · '+amount:'')+(agentCount?' · '+t.backgroundWork+' '+agentCount:'');
     return h('div',{role:'listitem',key:stage.id,title:label,'aria-label':label,
      style:focus?{minWidth:0,display:'grid',gridTemplateColumns:'minmax(0,min(30%,116px)) minmax(0,1fr)',alignItems:'center',gap:12,padding:'4px 2px'}:{minWidth:0,maxWidth:116}},
      h('div',{'data-task-stage-active':live||undefined,'data-task-stage-status':status,style:{height:stageHeight,display:'grid',placeItems:'center',borderRadius:5,background:stagePaint(parentFocus||fromRequest?'in_progress':status),outline:parentFocus&&!live?'2px solid #6c96fa':undefined,opacity:recorded&&!parentFocus ? .66 : undefined}},
       showPercent?h('span',{'aria-hidden':true,style:{position:'relative',zIndex:1,
        color:activeDash?'#ffe66d':striped?'#243145':'#fff',lineHeight:1.15,
        textShadow:live?'0 1px 2px #122459,0 0 3px #122459':undefined,
        fontSize:activeDash?13:'clamp(9px, 1.2vw, 11px)',fontWeight:750,whiteSpace:'nowrap'}},percentage):null),
      focus?focusCaption({stage,title,active,recorded,childWork,numbers,agentCount,t,solo:props.solo,stages:p.stages}):
      h('div',{style:{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:agentCount?6:3,alignItems:'center',fontSize:12,fontVariantNumeric:'tabular-nums',fontWeight:live?700:500,marginTop:6}},
       agentCount?null:h('span',{'aria-hidden':true},stageIcon(parentFocus||fromRequest?'in_progress':recorded?'planned':status,14)),index+1,agentBadgesView(numbers,t,agentCount)));
    })))),
    focus&&unmarkedSubagents>0?h('div',{style:{display:'flex',alignItems:'center',gap:6,marginTop:7,fontSize:12}},
     agentBadgesView((props.agentBadges??[]).filter(a=>!a.stageIds.length).map(a=>a.number),t),t.backgroundUnknown+' · '+unmarkedSubagents):null,
    activityNote(rows,props,all),
    !props.idle&&!focus&&rows.length?StageActivity({rows,stages:p.stages,t,solo:props.solo,assignmentHint:props.assignmentHint,agentBadges:props.agentBadges,running:running&&rows.length===all.length,
     runningSubagents:rows.length===all.length?runningSubagents:0,unmarkedSubagents:rows.length===all.length?unmarkedSubagents:0,
     accepted:statusCounts.accepted??0,total:p.total}):null,
    !props.idle&&!props.offline&&props.onRefocus&&p?.basis==='current'&&rows.some(r=>
     props.setupWarning?.includes?.(r.stage.id)&&stageKind(r.stage)==='setup'&&r.stage.status==='in_progress'&&(r.active||r.backgroundCount>0))?
     h('div',{className:'task-refocus'},
      h('div',{role:'status'},
       h('div',null,t===labels.ru?'Подготовку стенда трижды обновили в плане. По функциям изменений нет.':'Three setup updates with no change in feature progress.'),
       h('div',{style:{opacity:.78,marginTop:2}},t===labels.ru?'В чат добавится черновик с просьбой перейти к тестам.':'Draft a request to start testing. You decide when to send it.')),
      actionButton('refocus',t===labels.ru?'Попросить не расширять стенд':'Ask to limit test setup',
       t===labels.ru?'Попросить не расширять стенд — добавить в черновик':'Ask to limit test setup — add to draft',{onClick:props.onRefocus})):null,
         expandedDetails?StageStatuses({t,statusCounts,summary:true}):null));
 }
 Object.assign(labels.ru,{
  help:'Справка по панели',
  helpBrief:'Укажите результат, ограничения и критерии приёмки. «Вставить в сообщение» создаёт черновик. «Выполнить» отправляет задачу, а «Только план» просит остановиться после подготовки плана.',
  helpProgress:'«С начала задачи» показывает общее время с первого запроса в чате в обоих видах панели. Формат подбирается по длительности, точное время видно при наведении. Отсчёт включает паузы между ходами. При остановке остаётся последнее значение. Если работает только команда, отдельно видно время самого долгого активного хода субагента. Исходные названия открываются в «Этапах». Включите «Составить план и показать этапы», чтобы агент сохранил сводку. Блик и ▶ показывают этап, отмеченный в текущем запросе. Строка «По сводке в работе» сохраняет последнее подтверждённое название этапа. «Этапы» открывают таблицу со статусами, готовностью, назначенными моделями и усилиями. Комментарии и основания раскрываются в строке этапа. Фильтр «Нужна сверка» показывает этапы без подтверждения. Под сводкой указаны их номера и причина. Агент получает напоминание восстановить ссылки на результаты при чтении и записи сводки. Принято — 100%, не начато — 0%, ≈42% — обоснованная оценка. «—» означает, что оценки пока нет. «Легенда» объясняет цвета и значки. «Сверить» готовит запрос на обновление, который нужно отправить. Для глобальной цели он также просит сохранить отдельную сводку, если её ещё нет.',
  helpAgents:'В «Настройки → Агенты» можно выбрать одну модель или цепочку по ролям. В деталях этапа видно назначение по цепочке, а в меню субагентов — модель их последнего запроса. Для редактирования нужен подключённый модуль цепочек.',
  helpAlerts:'В «Настройки → Оповещения» есть тест баннера и настройки доступных событий. Системные баннеры зависят от разрешения браузера. Звук и дополнительные настройки зависят от плагина напоминаний.',
  helpInApp:'«Тест в Harness» проверяет всплывающее сообщение внутри приложения без разрешения браузера.',
  stageNoticeSetting:'Уведомлять о завершении этапа',
  stageNoticeDetail:'Срабатывает при переходе от принятого этапа к следующему.',
  stageNoticeTitle:'Этап принят',
  stageNoticeNext:'Следующий в работе',
  helpLimits:'Счётчик и кнопки лимитов появляются при подключённом адаптере. Запас времени и проходы относятся к бюджету, а автоматические ходы — к цели. Завершение запроса не означает завершение цели.',
 });
 Object.assign(labels.en,{
  help:'Task panel help',
  helpBrief:'Add the intended result, constraints and acceptance criteria. Insert into draft lets you review the message. Execute sends it, while Plan only stops after preparing the plan.',
  helpProgress:'Since task start shows elapsed time from the first request in both panel views. The display adapts to the duration. Hover to see the exact time. It includes pauses between turns and freezes when work stops. The longest active subagent turn has its own timer. Enable Create a plan and show stages to ask the agent to save a report. A highlight and ▶ mark a stage confirmed in the current request. The saved report keeps the last confirmed stage between requests. Stages opens a table with status, progress, assigned model and effort. Expand a row to read its notes and evidence. Accepted is 100%, not started is 0%, and ≈42% is a supported estimate. A dash means no estimate is available. Legend explains the colors and symbols. Review prepares a message to send. For a global goal it also asks for a separate report if one is missing.',
  helpAgents:'Use Settings → Agents to choose a single model or a chain with separate roles. Stage details show the assigned model. The subagent menu shows the model of its last request. Editing requires the execution chain service.',
  helpAlerts:'Use Settings → Notifications to test banners and configure supported events. System banners require browser permission. Sounds and additional options depend on the reminder plugin.',
  helpInApp:'Test in Harness previews an in-app notification without browser permission.',
  stageNoticeSetting:'Notify when a stage is completed',
  stageNoticeDetail:'Shows a “Stage accepted” banner in Harness when the next stage starts.',
  stageNoticeTitle:'Stage accepted',
  stageNoticeNext:'Next in progress',
  helpLimits:'Budget time and cycle controls appear with a connected adapter. Automatic rounds belong to the goal. The end of a request does not complete the goal.',
 });
 function PanelHelp({t,onClose}){
  const section=(title,body,extra,open=false)=>h('details',{open:open||undefined,style:{padding:'9px 0',borderTop:'1px solid #8884'}},
   h('summary',{style:{cursor:'pointer',fontWeight:650}},title),
   h('p',{style:{margin:'6px 0 2px',lineHeight:1.55}},body),extra);
  const legend=h('div',{style:{marginTop:8}},h('strong',null,t.stageLegend),StageStatuses({t,statusCounts:{}}));
  return h(Modal,{title:t.help,onClose},
   section(t.brief,t.helpBrief,
    h('p',{style:{lineHeight:1.5}},t===labels.ru?'Пример вопроса. В прайсе у двух товаров нет артикула. Как их обработать? 1. Вынести отдельно — рекомендую, чтобы не перепутать товары. 2. Сравнить по названию — быстрее, но возможны ошибки при совпадении названий. Вариант «Сделай всё как рекомендуешь» относится только к перечисленным действиям в пределах выданных прав.':'Example. Two products have no SKU. How should I compare them? 1. List them separately (recommended to avoid false matches). 2. Match by name (faster, but identical names can be misleading).'),h('div',{style:{display:'grid',gap:10,marginTop:10}},
    h('div',{style:{background:'color-mix(in srgb,#4785ed 10%,transparent)',borderRadius:10,padding:12,lineHeight:1.55}},
     h('strong',null,t===labels.ru?'Пример задачи':'Example task'),
     h('div',null,t===labels.ru?'Покажи причину остановки в журнале. После повторного открытия причина должна быть видна.':'Show why the task stopped in the log. The reason must remain visible after reopening it.')),
    ...[[t.guardLabel,t.guardHint],[t.objectiveResearch,t.objectiveResearchHint],[t.simpleReplies,t.simpleRepliesHint]].map(([label,hint])=>
     h('div',{key:label},h('strong',null,label),h('div',{style:{opacity:.84,marginTop:3}},hint)))),true),
   section(t.progress,t.helpProgress,h('div',null,
    h('p',{style:{lineHeight:1.55}},t.filterHint),
    h('div',{style:{display:'flex',gap:5,marginTop:10}},...['accepted','in_progress','planned'].map((status,i)=>
     h('div',{key:status,style:{flex:1,textAlign:'center',fontSize:12}},
      h('div',{style:{background:stagePaint(status),color:i===2?'#243145':'white',padding:4,borderRadius:6}},['100%','≈42%','0%'][i]),t[status]))),
    h('p',null,t===labels.ru?'Пример. Блик показывает работу ведущего или субагента. При доработке принятого этапа появится пометка «Ранее принят».':'Example. A highlight shows lead or subagent activity. A reopened stage is marked “Previously accepted”.'),legend)),
   section(t===labels.ru?'Объяснить отчёт':'Explain report',t===labels.ru?'«Объяснить отчёт» покажет завершённые ответы текущего чата. Выберите нужный текст и нажмите «Объяснить выбранный». Запрос получит исходная модель. Он расходует токены. Для более раннего ответа откройте «Отчёты» в текущем чате. Выберите варианты, отредактируйте черновик и вставьте в пустое поле чата. Отправка вручную.':'Explain report lets you select a finished reply and send it to the original model. This consumes tokens. Use Reports for an earlier reply in this chat. Review the draft, insert into an empty chat input and send manually.'),
   section(t.reports,t===labels.ru?'В меню ☰ откройте «Отчёты». Выберите чат и дату или найдите слова из запроса и ответа.':'Open Reports in ☰. Pick a chat and date or search requests and replies.'),
   section(t.autonomy,t.autonomyHint,h('p',null,t===labels.ru?'В режиме «Выполнить» включите эту настройку вместе с глобальным планом, чтобы агент продолжал по всем его пунктам. Например, пока вы проверяете схему, агент может закончить независимые доработки. Настройка добавляет инструкцию к запросу, сохраняет ограничения и не возобновляет остановленные цели.':'Enable this together with the whole plan to continue across all agreed stages. For example, the agent can work on independent changes while you review a diagram. This adds instructions to your request, respects limits and does not resume stopped goals.')),
   section(t.wholePlan,t.wholeHint,h('p',null,t===labels.ru?
    'Например, из девяти этапов принят один, а все задачи первого раунда выполнены. Глобальная цель остаётся открытой. Для проверки агент указывает в цели [EasyTask:global] и список ID. Проверка действует для команды модели update_goal, когда цель помечена. Ручная остановка доступна.':
    'One of nine stages is accepted and the first round is finished. The global goal stays open. The guard checks update_goal for goals marked [EasyTask:global] with required IDs. Manual stop remains available.')),
   section(t.guardLabel,t.guardHint,h('p',null,t===labels.ru?
    'Пример. Чтобы проверить повторную отправку, достаточно одного тестового сообщения и имитации ответа. Полная копия внешней системы не нужна. «Попросить не расширять стенд» готовит сообщение для чата. Отправляете его вы. В «Этапах» видны отдельные счётчики для пометок [Функция] и [Стенд]. Подсказка появляется после трёх изменений описания одного активного этапа [Стенд] без продвижения функций и новых результатов проверки. Она учитывает открытый чат и не останавливает работу.':
    'A log test can use a sample file. A new VM needs a separate request. Stages counts [Feature] and [Test setup] separately. After three description changes on the same active [Test setup] stage without new evidence or feature progress, “Ask to limit test setup” drafts a message for you to send. Work continues.')),
   section(t.agents,t.helpAgents,h('p',null,t===labels.ru?'DeepSeek (API) использует ключ, DeepSeek (Аккаунт) — вход в аккаунт. У двух подключений может быть общий баланс. Между запросами можно переключаться между одной моделью и цепочкой. История и этапы сохраняются. «Вставить в сообщение» тоже применяет выбранный режим сразу. «Текущая настройка» показывает ведущего и состав цепочки.':'DeepSeek (API) uses an API key. DeepSeek (Account) uses a signed-in account. Both may share a balance. Switch between one model and a chain between turns. History and stages are preserved. Inserting a draft also applies the selection immediately. Current configuration shows the lead and roles.')),
   section(t.notifications,t.helpAlerts,h('p',{style:{lineHeight:1.55}},t.stageNoticeDetail,' ',t.deskHint,t.inAppTest?' '+t.helpInApp:'')),
   section(t.limitsMenu,t.helpLimits),
   h('div',{style:{display:'flex',justifyContent:'flex-end',marginTop:10}},h('button',{type:'button',style:button,onClick:onClose},t.closeNotifications)));
 }
 const stageNoticeKey='task-panel.stage-notices';
 Object.assign(labels.ru,{deskHint:'Уведомления на рабочем столе имеют приоритет. Если браузер их не разрешает, включённые сообщения в Harness останутся доступны. Чтобы получать уведомления, оставьте вкладку открытой. Центр уведомлений Windows открывается сочетанием Win + N. Для баннеров и истории разрешите уведомления сайта и браузера. Оставьте вкладку Harness открытой.',bellSound:'Звук «Колокол»',deskGoalTest:'Проверить уведомление о цели',deskStageTest:'Проверить уведомление об этапе',deskQuestionTest:'Проверить вопрос',desktopExample:'Проверка уведомлений EasyTask. Задача не изменена.'});
 Object.assign(labels.en,{deskHint:'Desktop notifications take priority. Enabled in-app notices act as a fallback. Press Win + N to open Windows Notification Center. Allow notifications for both the site and the browser. Keep the Harness tab open.',bellSound:'Bell sound',deskGoalTest:'Test goal notification',deskStageTest:'Test stage notification',deskQuestionTest:'Test question',desktopExample:'EasyTask notification test. Your task was not changed.'});
 const eventPreference=(id,fallback)=>{try{return (window.localStorage.getItem('task-panel.'+id)??(fallback?'on':'off'))==='on';}catch{return fallback;}};
 const desktopReady=()=>window.isSecureContext!==false&&typeof Notification!=='undefined'&&Notification.permission==='granted';
 function desktopAlert(title,body,tag,workspace){
  if(!desktopReady())return false;
  try{
   const notice=new Notification((workspace||'EasyTask')+' · '+title,{body,tag,silent:true});
   notice.onclick=()=>{window.focus?.();notice.close?.();};
   return true;
  }catch{return false;}
 }
 const networkEnabled=()=>eventPreference('network-desktop',window.__dshTaskReminder?.notificationEvents?.()?.error?.desktop!==false);
  function watchNetwork(source,delay=setTimeout,cancel=clearTimeout){
   if(typeof source?.subscribe!=='function'||typeof source?.getSnapshot!=='function')return ()=>{};
   let connected=false,notified=false,timer=null,disposed=false,offline=false;
   const check=()=>{
    if(disposed)return;
    const state=source.getSnapshot();
    if(state==='connected'&&!offline){
     connected=true;notified=false;
     if(timer!==null)cancel(timer);
     timer=null;
    }else if(connected&&!notified&&timer===null&&(offline||state==='disconnected'||state==='connecting')){
     timer=delay(()=>{
      timer=null;
      if(disposed||(!offline&&source.getSnapshot()==='connected')||notified)return;
      notified=true;
      if(!networkEnabled()||!desktopReady())return;
      const ru=language(window.__easyTaskLanguage)==='ru';
      const path=typeof location==='undefined'?'':location.pathname;
      const key='task-panel.network.last:'+path;
      try{
       const last=Number(window.localStorage.getItem(key));
       if(last>0&&Date.now()-last>=0&&Date.now()-last<15000)return;
      }catch{}
      const sent=desktopAlert(ru?'Потеряна связь с Harness':'Harness connection lost',
       ru?'Нет связи с сервером более 10 секунд. Задача может продолжать работу.':'Server unreachable for 10 seconds. Work may still be running.',
       'easytask-network:'+path,'EasyTask');
      if(sent)try{window.localStorage.setItem(key,String(Date.now()));}catch{}
     },10000);
    }
   };
   const lost=()=>{offline=true;check();},back=()=>{offline=false;check();};
   const stop=source.subscribe(check);
   window.addEventListener?.('offline',lost);
   window.addEventListener?.('online',back);
   check();
   return ()=>{disposed=true;if(timer!==null)cancel(timer);stop?.();window.removeEventListener?.('offline',lost);window.removeEventListener?.('online',back);};
  }
  const goalNoticeKey='task-panel.goal-stop-notices';
 Object.assign(labels.ru,{goalNoticeSetting:'Уведомлять об остановке цели',goalNoticeDetail:'Срабатывает при паузе, блокировке или отключении автопродолжения.',goalNoticeTitle:'Цель остановилась',goalPaused:'Цель поставлена на паузу.',goalBlocked:'Продолжение цели заблокировано.',goalInactive:'Автоматическое продолжение цели отключилось.',testBell:'Проверить колокол',bellUnavailable:'Браузер не воспроизвёл звук.'});
 Object.assign(labels.en,{goalNoticeSetting:'Notify when the goal stops',goalNoticeDetail:'Notify when the goal pauses, is blocked or loses automatic continuation.',goalNoticeTitle:'Goal stopped',goalPaused:'The goal was paused.',goalBlocked:'The goal was blocked.',goalInactive:'Automatic continuation was disarmed.',testBell:'Test bell',bellUnavailable:'The browser did not play the sound.'});
 const readGoalNotices=()=>{try{return window.localStorage.getItem(goalNoticeKey)==='on';}catch{return false;}};
 function observeGoalStop(onNotice){
  let previous=null;
  return goal=>{
   if(goal===undefined)return;
   const before=previous;
   previous=goal;
   if(!before||!goal||before.id!==goal.id||before.phase!=='active'||before.activation!=='armed')return;
   if(goal.phase==='paused')onNotice('goalPaused',goal);
   if(goal.phase==='blocked')onNotice('goalBlocked',goal);
   if(goal.phase==='active'&&goal.activation==='disarmed')onNotice('goalInactive',goal);
  };
 }
 let bellAudio;
 async function goalBell(play){
  try{
   const Audio=window.AudioContext??window.webkitAudioContext;
   if(!Audio)return false;
   bellAudio??=new Audio();
   if(!play&&bellAudio.state==='suspended')await bellAudio.resume();
   if(bellAudio.state!=='running')return false;
   if(!play)return true;
   const start=bellAudio.currentTime;
   for(const [hz,volume,length] of [[523,.13,1.1],[1076,.035,.8],[1484,.018,.5]]){
    const oscillator=bellAudio.createOscillator(),gain=bellAudio.createGain();
    oscillator.frequency.value=hz;
    gain.gain.setValueAtTime(.001,start);
    gain.gain.exponentialRampToValueAtTime(volume,start+.012);
    gain.gain.exponentialRampToValueAtTime(.001,start+length);
    oscillator.connect(gain);gain.connect(bellAudio.destination);
    oscillator.start(start);oscillator.stop(start+length);
   }
   return true;
  }catch{return false;}
 }
 function notifyGoalStop(t,key,goal,workspace){
  const tag='easytask-goal-'+goal.id+'-'+goal.revision+'-'+key;
  try{
   const storage=window.localStorage, seen=JSON.parse(storage.getItem(goalNoticeKey+'.seen')??'[]');
   if(Array.isArray(seen)&&seen.includes(tag))return true;
   storage.setItem(goalNoticeKey+'.seen',JSON.stringify([...(Array.isArray(seen)?seen:[]).slice(-31),tag]));
  }catch{/* Notifications can work without local storage. */}
  if(eventPreference('goal-bell',true))void goalBell(true);
  return eventPreference('goal-desktop',true)&&desktopAlert(t.goalNoticeTitle,t[key],tag,workspace);
 }
 function readStageNotices(fallback=false){
  try{return window.localStorage.getItem(stageNoticeKey)==='on';}catch{return fallback;}
 }
 function watchStageNoticePreference(onChange){
  const sync=event=>{
   if(event.type==='storage'&&event.key!==null&&event.key!==stageNoticeKey)return;
   onChange(readStageNotices());
  };
  window.addEventListener('storage',sync);
  window.addEventListener(stageNoticeKey,sync);
  sync({type:stageNoticeKey});
  return()=>{window.removeEventListener('storage',sync);window.removeEventListener(stageNoticeKey,sync);};
 }
 function observeStageTransitions(onNotice){
  let previous=null,scope;
  const pending=new Map(),announced=new Set();
  return report=>{
   if(!report?.available||report.basis!=='current'||!Array.isArray(report.stages)){
    previous=null;
    pending.clear();
    return;
   }
   const before=previous?.scopeSource===report.scopeSource?previous:null;
   if(scope!==report.scopeSource){pending.clear();announced.clear();scope=report.scopeSource;}
   previous=report;
   if(!before)return;
   const oldStages=new Map(before.stages.map(stage=>[stage.id,stage]));
   for(let index=0;index<report.stages.length-1;index++){
    const stage=report.stages[index],next=report.stages[index+1];
    if(stage.status!=='accepted'||stage.needsReview||next.needsReview||announced.has(stage.id)){
     pending.delete(stage.id);
     continue;
    }
    if(pending.has(stage.id)&&pending.get(stage.id)!==next.id)pending.delete(stage.id);
    if(oldStages.has(stage.id)&&oldStages.get(stage.id).status!=='accepted'&&oldStages.get(next.id)?.status!=='in_progress'){
     pending.set(stage.id,next.id);
    }
    if(pending.get(stage.id)===next.id&&next.status==='in_progress'&&oldStages.get(next.id)?.status!=='in_progress'){
     pending.delete(stage.id);
     announced.add(stage.id);
     onNotice(stage,next);
    }
   }
  };
 }
 function StageNotice({t,notice,onClose}){
  return h('div',{role:'status','data-task-stage-notice':true,style:{display:'flex',gap:10,alignItems:'center',padding:'8px 10px',marginTop:8,border:'1px solid #15803d',borderRadius:8}},
   h('div',{style:{flex:1}},h('strong',null,t.stageNoticeTitle+' · '+notice.from),h('div',null,t.stageNoticeNext+' · '+notice.to)),
   h('button',{type:'button',style:button,onClick:onClose},t.closeNotifications));
 }
 function StageNoticeSetting({t,enabled,onChange}){
  return h('div',{style:{margin:'8px 0 12px'}},
   h('label',null,h('input',{type:'checkbox',checked:enabled,onChange:e=>onChange(e.target.checked)}),' '+t.stageNoticeSetting),
   h('p',{style:{margin:'4px 0 0',opacity:.8}},t.stageNoticeDetail));
 }
 function SettingsPages({t,page,onSelect}){
  return h('nav',{'aria-label':t.settings,style:{display:'flex',gap:6,flexWrap:'wrap',marginBottom:14}},[
   ['settings',t.panelPage],['agents',t.agents],['alerts',t.notifications],
  ].map(([id,label])=>h('button',{key:id,type:'button','aria-current':page===id?'page':undefined,
   style:page===id?{...button,fontWeight:700,borderColor:'currentColor'}:button,onClick:()=>page===id?undefined:onSelect(id)},label)));
 }
 function Settings({data,t,navigation,onClose,onSave}){
  const {budgetAdapterId: _hostOnly,...displayPreferences}=data.preferences;
  const [values,setValues]=useState(displayPreferences),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const set=(k,v)=>setValues({...values,[k]:v});
  const mode=appearance(values.appearance);
  return h(Modal,{title:t.settings,onClose},navigation,h('p',null,t.settingsHint),['showProgress','showPercent','showFoldedAgents','showBudget','showTiming'].map(k=>h('label',{key:k,style:{display:'block',margin:'10px 0'}},h('input',{type:'checkbox',checked:values[k]!==false,onChange:e=>set(k,e.target.checked)}),' '+t[k])),
   h('label',{style:{display:'block',marginTop:10}},t.language,h('select',{style:input,value:values.language??'auto',onChange:e=>set('language',e.target.value)},h('option',{value:'auto'},t.auto),h('option',{value:'ru'},'Русский'),h('option',{value:'en'},'English'))),
   h('label',{style:{display:'block',marginTop:10}},t.appearance,h('select',{style:input,value:mode,onChange:e=>set('appearance',e.target.value)},['balanced','compact','detailed'].map(mode=>h('option',{key:mode,value:mode},t[mode])))),
   h('p',{'data-task-appearance-hint':mode,style:{fontSize:12,margin:'5px 0',opacity:.78}},t.appearanceHints[mode]),
   error?h('p',{role:'alert'},error):null,h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8,marginTop:16}},h('button',{style:button,onClick:onClose,disabled:busy},t.cancel),h('button',{style:button,disabled:busy,onClick:async()=>{setBusy(true);try{const saved=await onSave(values,data.settingsRevision);if(saved!==false)onClose();}catch{setError(t.stateChanged);}finally{setBusy(false);}}},busy?t.pending:t.save)));
 }
 function Limits({budget,t,onClose,onApply}){
  const [hours,setHours]=useState(String((budget.budgetSeconds??0)/3600)),[cycles,setCycles]=useState(String(budget.maxCycles??1));
  const seconds=Math.round(Number(hours)*3600),maxCycles=Number(cycles),valid=Number.isSafeInteger(seconds)&&seconds>0&&Number.isSafeInteger(maxCycles)&&maxCycles>0;
  return h(Modal,{title:t.adjust,onClose},h('p',null,t.adjustHint),h('label',null,t.hours,h('input',{type:'number',min:0.01,step:0.25,style:input,value:hours,onChange:e=>setHours(e.target.value)})),h('label',{style:{display:'block',marginTop:10}},t.limitCycles,h('input',{type:'number',min:1,step:1,style:input,value:cycles,onChange:e=>setCycles(e.target.value)})),h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8,marginTop:16}},h('button',{style:button,onClick:onClose},t.cancel),h('button',{style:button,disabled:!valid,onClick:()=>onApply({budgetSeconds:seconds,maxCycles})},t.save)));
 }
 function DeferredBudget({defaults,canResumeAfter,t,onClose,onApply}){
  const [hours,setHours]=useState(String((defaults?.seconds??0)/3600)),[cycles,setCycles]=useState(String(defaults?.cycles??0)),[resumeAfter,setResumeAfter]=useState(false);
  const seconds=Math.round(Number(hours)*3600),extraCycles=Number(cycles),valid=Number.isSafeInteger(seconds)&&seconds>=0&&Number.isSafeInteger(extraCycles)&&extraCycles>=0&&(seconds>0||extraCycles>0);
  return h(Modal,{title:t.defer,onClose},h('label',null,t.extraHours,h('input',{type:'number',min:0,step:0.25,style:input,value:hours,onChange:e=>setHours(e.target.value)})),h('label',{style:{display:'block',marginTop:10}},t.extraCycles,h('input',{type:'number',min:0,step:1,style:input,value:cycles,onChange:e=>setCycles(e.target.value)})),canResumeAfter?h('label',{style:{display:'block',marginTop:10}},h('input',{type:'checkbox',checked:resumeAfter,onChange:e=>setResumeAfter(e.target.checked)}),' '+t.resumeAfter):null,h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8,marginTop:16}},h('button',{style:button,onClick:onClose},t.cancel),h('button',{style:button,disabled:!valid,onClick:()=>onApply({seconds,cycles:extraCycles,resumeAfter:canResumeAfter&&resumeAfter})},t.save)));
 }
 function LimitsMenu({budget,t,onClose,onAdd,onAdjust,onReset,onCancelDeferred}){
  return h(Modal,{title:t.limitsMenu,onClose},h('div',{style:{display:'grid',gap:8}},budget?.actions?.defer?h('button',{style:button,onClick:onAdd,disabled:!budget.canDefer},t.add):null,budget?.actions?.adjust?h('button',{style:button,onClick:onAdjust,disabled:!budget.canAdjust},t.adjust):null,budget?.actions?.reset?h('button',{style:button,onClick:onReset,disabled:!(budget.canReset??budget.canGrant)},t.newPeriod):null,budget?.deferred&&budget?.actions?.cancelDeferred?h('button',{style:button,onClick:onCancelDeferred,disabled:!budget.canCancelDeferred},local(budget.actions.cancelDeferred.label,'en',t.cancel)):null));
 }
 const routeKeys=['lead','plan','implement','test','review','check'];
 const roleKeys=['plan','implement','test','review','check'];
 const routeLabels={lead:'lead',plan:'plannerRole',implement:'implementerRole',test:'testerRole',review:'reviewerRole',check:'check'};
 Object.assign(labels.ru,{suggestedRoutes:'Рекомендуем',fillRoles:'Заполнить пустые роли'});
 Object.assign(labels.en,{suggestedRoutes:'Suggested',fillRoles:'Fill empty roles'});
 const modelFamilies={luna:/\bgpt\b[^\n]*\bluna\b/i,sol:/\bgpt\b[^\n]*\bsol\b/i,terra:/\bgpt\b[^\n]*\bterra\b/i,
  deepseekFlash:/\bdeepseek\b[^\n]*\bflash\b/i,glmFlash:/\bglm[- ]?5(?:[.\-]\d+)?[^\n]*\bflash\b/i,deepseekPro:/\bdeepseek\b[^\n]*\bpro\b/i};
 const fastEffort=['high','max','xhigh'];
 const lunaFast=['max','xhigh','high'];
 const highEffort=['high','xhigh','max','medium'];
 const mediumEffort=['medium','high','xhigh','max'];
 const rolePreferences={
  lead:[['luna',lunaFast],['deepseekFlash',fastEffort],['glmFlash',fastEffort]],
  implement:[['deepseekFlash',fastEffort],['glmFlash',fastEffort],['luna',lunaFast]],
  plan:[['sol',highEffort],['terra',highEffort],['deepseekPro',highEffort]],
  test:[['terra',mediumEffort],['sol',mediumEffort],['deepseekPro',mediumEffort]],
  review:[['terra',highEffort],['sol',highEffort],['deepseekPro',highEffort]],
  check:[['terra',highEffort],['sol',highEffort],['deepseekPro',highEffort]],
 };
 function chainRecommendations(models){
  const findChoice=([family,levels])=>{
   const matches=models.filter(model=>modelFamilies[family].test(`${model.id} ${model.name}`));
   for(const level of levels){
    for(const model of matches){
     const effort=model.reasoning?.efforts.find(item=>item.id===level);
     if(effort)return {route:{provider:model.provider,model:model.id,reasoningEffort:effort.id},label:model.displayName??model.name,effort:effort.name??effort.id,provider:model.providerLabel};
    }
   }
   const model=matches[0];
   return model&&{route:{provider:model.provider,model:model.id},label:model.displayName??model.name,provider:model.providerLabel};
  };
  return Object.fromEntries(routeKeys.map(key=>[key,rolePreferences[key].map(findChoice).filter(Boolean)]));
 }
 function connectionKind(provider,ru){
  if(provider==='deepseek-official')return 'API';
  if(provider==='deepseek-account')return ru?'Аккаунт':'Account';
  return '';
 }
 function routeName(route,t){
  const suffix=connectionKind(route.provider,t===labels.ru);
  return route.model+(suffix?' · '+suffix:'');
 }
 function catalogModels(catalog,t=labels[language('auto')]){
  const groups=Array.isArray(catalog)?catalog:catalog?.groups??catalog?.providers??catalog?.native?.groups??[];
  const result=[],sources=new Map(),names=new Map();
  for(const group of groups){
   const provider=group.id??group.provider;
   if(typeof provider!=='string')continue;
   const kind=connectionKind(provider,t===labels.ru);
   const providerLabel=kind?'DeepSeek ('+kind+')':local(group.name??group.label,t===labels.ru?'ru':'en',provider);
   if(!sources.has(providerLabel))sources.set(providerLabel,new Set());
   sources.get(providerLabel).add(provider);
   for(const model of group.models??[]){
    if(typeof model.id!=='string')continue;
    const name=local(model.name??model.label,t===labels.ru?'ru':'en',model.id);
    const reasoning=model.reasoning?{...model.reasoning,efforts:(model.reasoning.efforts??[]).map(effort=>typeof effort==='string'?{id:effort,name:effort}:effort)}:undefined;
    result.push({...model,provider,providerLabel,name,reasoning});
    const key=name.trim().toLowerCase();
    if(!names.has(key))names.set(key,new Set());
    names.get(key).add(provider);
   }
  }
  for(const item of result){
   if(sources.get(item.providerLabel).size>1)item.providerLabel+=' · '+item.provider;
   const multiple=names.get(item.name.trim().toLowerCase()).size>1;
   const suffix=connectionKind(item.provider,t===labels.ru)||(multiple?item.providerLabel:'');
   item.displayName=item.name+(suffix?' · '+suffix:'');
  }
  return result;
 }
 function initialSelection(state){return (state.current?.editable===true?state.current?.selection:null)??state.defaults??state.current?.selection??{mode:'single',single:{provider:'',model:''},lead:{provider:'',model:''},roles:{}};}
 function serializeSelection(selection){if(selection?.mode==='single')return {mode:'single',single:selection.single};const roles={};for(const key of roleKeys)roles[key]=selection?.roles?.[key];return {mode:'chain',lead:selection?.lead,roles};}
 function RouteEditor({route,models,t,onChange,disabled}){
  const selected=models.find(model=>model.provider===route?.provider&&model.id===route?.model);
  const value=selected?selected.provider+'\u0000'+selected.id:'';
  const efforts=selected?.reasoning?.efforts??[];
  return h('div',{style:{display:'grid',gridTemplateColumns:'minmax(0,2fr) minmax(92px,1fr)',gap:6,alignItems:'center'}},h('select',{style:input,value,onChange:e=>{const [provider,model]=e.target.value.split('\u0000');onChange({provider,model});},disabled},h('option',{value:''},selected?t.model:route?.model?(t===labels.ru?'Недоступна · ':'Unavailable · ')+route.provider+'/'+route.model:'—'),...Array.from(new Set(models.map(model=>model.provider))).map(provider=>h('optgroup',{key:provider,label:models.find(model=>model.provider===provider)?.providerLabel??provider},models.filter(model=>model.provider===provider).map(model=>h('option',{key:model.provider+'\u0000'+model.id,value:model.provider+'\u0000'+model.id},model.displayName??model.name))))),h('select',{style:input,value:route?.reasoningEffort??'',disabled:disabled||!selected||!efforts.length,onChange:e=>onChange({...route,reasoningEffort:e.target.value||undefined})},h('option',{value:''},t.defaultEffort),route?.reasoningEffort&&!efforts.some(x=>x.id===route.reasoningEffort)?h('option',{disabled:true,value:route.reasoningEffort},(t===labels.ru?'Недоступно · ':'Unavailable · ')+route.reasoningEffort):null,...efforts.map(effort=>h('option',{key:effort.id,value:effort.id},effort.name??effort.id))));
 }
 function RoleRoute({role,t,route,models,suggestions,onChange,disabled,inherited}){
  return h('fieldset',{key:role,style:{border:'1px solid #8885',borderRadius:8,minWidth:0,padding:'6px 8px 8px'}},
   h('legend',null,t[routeLabels[role]],inherited?h('span',{style:{fontSize:12,opacity:.75}},' · '+t.briefInherited):null),h(RouteEditor,{route,models,t,onChange,disabled}),
   suggestions?.length?h('div',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',gap:6,marginTop:6}},
    h('span',{style:{fontSize:12}},t.suggestedRoutes),...suggestions.map(({route:choice,label,effort,provider})=>
     h('button',{key:`${choice.provider}/${choice.model}`,type:'button',style:{...button,fontSize:12},title:provider,
      'aria-pressed':route?.provider===choice.provider&&route?.model===choice.model&&route?.reasoningEffort===choice.reasoningEffort,
      disabled,onClick:()=>onChange(choice)},`${label} · ${effort??t.defaultEffort}`))):null);
 }
 function ChainEditor({state,t,navigation,onClose,onSave}){
  const [selection,setSelection]=useState(initialSelection(state)),[saveDefault,setSaveDefault]=useState(!state.configured||state.unavailableDefault===true&&!state.current?.managed),[applyCurrent,setApplyCurrent]=useState(state.current?.editable===true),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const models=catalogModels(state.catalog,t),locked=state.current?.locked===true||state.current?.editable===false;
  const mode=selection.mode==='chain'?'chain':'single';
  const suggestions=mode==='chain'?chainRecommendations(models):{};
  const update=(key,route)=>setSelection(previous=>key==='single'?{...previous,single:route}:key==='lead'?{...previous,lead:route}:{...previous,roles:{...(previous.roles??{}),[key]:route}});
  const routeFor=key=>key==='single'?selection.single:key==='lead'?selection.lead:selection.roles?.[key];
  const canFill=mode==='chain'&&routeKeys.some(key=>!routeFor(key)?.model&&suggestions[key].length);
  const fill=()=>setSelection(previous=>{
   const roles={...previous.roles};
   for(const key of roleKeys)if(!roles[key]?.model&&suggestions[key][0])roles[key]=suggestions[key][0].route;
   return {...previous,roles,lead:previous.lead?.model?previous.lead:suggestions.lead[0]?.route??previous.lead};
  });
  const required=mode==='single'?['single']:routeKeys;
  const valid=required.every(key=>briefRouteMatches(models,routeFor(key)));
  const save=async()=>{if(!valid){setError(t.invalidAgentChoice);return;}setBusy(true);setError('');try{await onSave({expectedRevision:state.revision,selection:serializeSelection({...selection,mode}),saveDefault,applyCurrent:locked?false:applyCurrent});onClose();}catch{setError(t.agentLoadFailed);}finally{setBusy(false);}};
  return h(Modal,{title:t.agentSetup,onClose},navigation,locked?h('p',{role:'status'},t.lockedCurrent):null,
   !valid&&state.unavailableDefault?h('p',{role:'status'},t===labels.ru?'Выберите доступную модель и усилие для отмеченных ролей. Чтобы исправить запуск новых чатов, сохраните выбор для будущих задач.':'Choose an available model and effort and save the defaults for new chats.'):null,
   h('label',{style:{display:'block',marginBottom:10}},t.mode,h('select',{style:input,value:mode,onChange:e=>setSelection({...selection,mode:e.target.value})},h('option',{value:'single'},t.single),h('option',{value:'chain'},t.chain))),
   mode==='single'?h('div',null,h('strong',null,t.single),h(RouteEditor,{route:routeFor('single'),models,t,disabled:busy,onChange:route=>update('single',route)})):
    h('div',{style:{display:'grid',gap:8}},canFill?h('div',null,h('button',{type:'button',style:button,onClick:fill,disabled:busy},t.fillRoles)):null,
     ...routeKeys.map(key=>RoleRoute({role:key,t,route:routeFor(key),models,suggestions:suggestions[key],disabled:busy,onChange:route=>update(key,route)}))),
   h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:saveDefault,onChange:e=>setSaveDefault(e.target.checked)}),' '+t.saveDefault),
   !locked?h('label',{style:{display:'block',marginTop:8}},h('input',{type:'checkbox',checked:applyCurrent,onChange:e=>setApplyCurrent(e.target.checked)}),' '+t.applyCurrent):null,
   error?h('p',{role:'alert'},error):null,h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8,marginTop:16}},h('button',{style:button,onClick:onClose,disabled:busy},t.cancel),h('button',{style:button,onClick:save,disabled:busy},busy?t.pending:t.save)));
 }
 const notificationKinds=['completed','waiting','error'];
 const notificationTones=['two-tone','three-tone','arpeggio','triangle','low-alert'];
 const questionPopupKey='task-panel.question-popup';
 const questionDesktopKey='task-panel.question-desktop';
 const unreadTabKey='task-panel.unread-tab';
 const unreadPrefix=/^● \d+ · /;
 const unreadOnTab=new Set();
 let titleObserver;
 Object.assign(labels.ru,{questionPopup:'Карточка вопроса в Harness, если нет уведомления на рабочем столе',questionTitle:'Вопрос агента',openQuestion:'Открыть вопрос',questionUnavailable:'Вопрос уже закрыт или сейчас недоступен.'});
 Object.assign(labels.en,{questionPopup:'Show a fallback question card when desktop notifications are unavailable',questionTitle:'Question from the agent',openQuestion:'Open question',questionUnavailable:'The question has closed or is currently unavailable.'});
 Object.assign(labels.ru,{questionDesktop:'Вопросы агента на рабочем столе',tabUnread:'Отмечать непрочитанные уведомления на вкладке'});
 Object.assign(labels.en,{questionDesktop:'Desktop notifications for questions',tabUnread:'Mark unread notifications in the tab'});
 function enabledPreference(key){
  try{return window.localStorage.getItem(key)!=='off';}catch{return true;}
 }
 const readQuestionPopup=()=>enabledPreference(questionPopupKey);
 const readQuestionDesktop=()=>enabledPreference(questionDesktopKey);
 const readUnreadTab=()=>enabledPreference(unreadTabKey);
 const backgroundTab=()=>typeof document!=='undefined'&&(document.hidden||document.hasFocus?.()===false);
 function renderUnreadTitle(){
  if(typeof document==='undefined'||typeof document.title!=='string')return;
  const plain=document.title.replace(unreadPrefix,'');
  const marked=readUnreadTab()&&unreadOnTab.size>0;
  const title=marked?'● '+unreadOnTab.size+' · '+plain:plain;
  if(document.title!==title)document.title=title;
  if(!marked){titleObserver?.disconnect();titleObserver=undefined;}
  else if(!titleObserver&&typeof MutationObserver==='function'&&document.head){
   titleObserver=new MutationObserver(renderUnreadTitle);
   titleObserver.observe(document.head,{childList:true,subtree:true,characterData:true});
  }
 }
 function markUnread(key){
  if(!backgroundTab())return;
  if(!unreadOnTab.has(key)&&unreadOnTab.size>=100)unreadOnTab.delete(unreadOnTab.values().next().value);
  unreadOnTab.add(key);renderUnreadTitle();
 }
 function clearUnread(key){unreadOnTab.delete(key);renderUnreadTitle();}
 function markNoticeUnread(key){markUnread('notice:'+key);}
 function clearStageUnread(){
  for(const key of unreadOnTab)if(key.startsWith('notice:stage:'))unreadOnTab.delete(key);
  renderUnreadTitle();
 }
 function pendingQuestions(statusStore){
  return [...(statusStore?.getSnapshot()??[])].flatMap(([id,state])=>{
   const pending=state?.pendingInteraction;
   const q=pending?.questions?.[0];
   return pending?.kind==='question'&&pending.review===undefined&&typeof pending.key==='string'&&typeof q?.question==='string'
    ?[{id,pending,q,key:'question:'+id+':'+pending.key}]:[];
  });
 }
 function excerpt(value,limit){
  if(typeof value!=='string')return '';
  const characters=Array.from(value.trim());
  return characters.length>limit?characters.slice(0,limit-1).join('')+'…':characters.join('');
 }
 function desktopDedupe(key,mark=false){
  try{
   const storage=window.localStorage;
   const path=typeof location==='undefined'?'':location.pathname;
   const entry='task-panel.question-desktop.sent:'+path;
   const saved=JSON.parse(storage.getItem(entry)??'[]');
   const items=Array.isArray(saved)?saved:[];
   if(items.includes(key))return true;
   if(mark)storage.setItem(entry,JSON.stringify([...items.slice(-63),key]));
  }catch{/* The tab also keeps its own delivery state. */}
  return false;
 }
 function watchQuestionAlerts({statusStore,titleOf,openQuestion,t,onDeliveryChange}){
  const failedDesktop=new Set();
  const notices=new Map(),unreadKeys=new Set(),shown=new Set(),seen=new Set();
  const close=key=>{notices.get(key)?.close?.();notices.delete(key);};
  const seenQuestion=key=>{seen.add(key);unreadKeys.delete(key);clearUnread(key);close(key);};
  const refresh=()=>{
   const questions=pendingQuestions(statusStore),keys=new Set(questions.map(item=>item.key));
   for(const key of new Set([...unreadKeys,...notices.keys(),...shown,...seen])){
    if(keys.has(key))continue;
    unreadKeys.delete(key);shown.delete(key);seen.delete(key);failedDesktop.delete(key);clearUnread(key);close(key);
   }
   if(!backgroundTab()){
    for(const key of [...unreadOnTab])if(key.startsWith('notice:'))unreadOnTab.delete(key);
    renderUnreadTitle();
   }
   for(const {id,q,key} of questions){
    if(seen.has(key))continue;
    unreadKeys.add(key);markUnread(key);
    if(!readQuestionDesktop()||shown.has(key)||!desktopReady())continue;
    try{
     // The full reminder already delivers waiting banners when enabled.
     if(window.__dshTaskReminder?.handlesQuestionDesktop===true||desktopDedupe(key))continue;
     const title=titleOf(id);
     const notice=new Notification(title?t.questionTitle+' · '+title:t.questionTitle,
      {body:excerpt(q.question,180),tag:'easytask-'+key,silent:true});
     notice.onclick=()=>{
      window.focus?.();
      seenQuestion(key);
      void Promise.resolve().then(()=>openQuestion(id)).catch(()=>{});
     };
     shown.add(key);notices.set(key,notice);desktopDedupe(key,true);
     if(failedDesktop.delete(key))onDeliveryChange?.();
    }catch{
     if(!failedDesktop.has(key)){failedDesktop.add(key);onDeliveryChange?.();}
    }
   }
  };
  const unsubscribe=statusStore?.subscribe?.(refresh);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('focus',refresh);
  window.addEventListener('blur',refresh);
  window.addEventListener(questionDesktopKey,refresh);
  window.addEventListener(unreadTabKey,renderUnreadTitle);
  window.addEventListener('storage',refresh);
  refresh();
  return {seen:seenQuestion,failedDesktop,dispose(){
   unsubscribe?.();document.removeEventListener('visibilitychange',refresh);
   window.removeEventListener('focus',refresh);window.removeEventListener('blur',refresh);
   window.removeEventListener(questionDesktopKey,refresh);window.removeEventListener(unreadTabKey,renderUnreadTitle);
   window.removeEventListener('storage',refresh);
   for(const key of unreadKeys)clearUnread(key);
   for(const key of notices.keys())close(key);
  }};
 }
 function selectableQuestion(pending){
  if(pending?.kind!=='question'||pending.review!==undefined||typeof pending.answer!=='function'||pending.questions?.length!==1)return null;
  const [q]=pending.questions,options=q?.options;
  if(typeof q?.id!=='string'||q.multiSelect===true||!Array.isArray(options)||options.length<2||options.length>8||options.some(option=>typeof option?.label!=='string'||!option.label.trim())||new Set(options.map(option=>option.label)).size!==options.length)return null;
  return q;
 }
 async function answerQuickQuestion(statusStore,sessionId,key,questionId,choice){
  const pending=statusStore?.getSnapshot()?.get(sessionId)?.pendingInteraction;
  const q=selectableQuestion(pending);
  if(!q||pending.key!==key||q.id!==questionId||!q.options.some(option=>option.label===choice))return false;
  await pending.answer({answers:[{id:q.id,selected:[choice]}]});
  return true;
 }
 function QuickQuestionNotice({statusStore,titleOf,openQuestion,t}){
  const [enabled,setEnabled]=useState(readQuestionPopup),[,refresh]=useState(0),[hidden,setHidden]=useState([]),[sending,setSending]=useState(false),[failed,setFailed]=useState('');
  useEffect(()=>{
   const sync=()=>refresh(value=>value+1);
   window.addEventListener('easytask-language',sync);
   return()=>window.removeEventListener('easytask-language',sync);
  },[]);
  t=labels[window.__easyTaskLanguage]??t;
  const sendingRef=useRef(false);
  const desktop=useRef(null);
  useEffect(()=>{
   if(typeof document==='undefined'||!document.addEventListener)return;
   const alerts=watchQuestionAlerts({statusStore,titleOf,openQuestion,t,onDeliveryChange:()=>refresh(x=>x+1)});
   desktop.current=alerts;
   return()=>{alerts.dispose();desktop.current=null;};
  },[statusStore,openQuestion,titleOf,t]);
  useEffect(()=>{
   const stop=statusStore?.subscribe(()=>refresh(x=>x+1));
   const sync=()=>{setEnabled(readQuestionPopup());refresh(x=>x+1);};
   const events=[questionPopupKey,questionDesktopKey,'storage','focus'];
   for(const event of events)window.addEventListener(event,sync);
   return()=>{stop?.();for(const event of events)window.removeEventListener(event,sync);};
  },[statusStore]);
  if(!enabled)return null;
  const preferDesktop=readQuestionDesktop()&&desktopReady();
  const item=pendingQuestions(statusStore).find(row=>!hidden.includes(row.key)&&
   (!preferDesktop||desktop.current?.failedDesktop.has(row.key)));
  if(!item)return null;
  const {id,pending,q,key}=item;
  const choices=selectableQuestion(pending)?.options??[];
  const close=()=>{desktop.current?.seen(key);setHidden(previous=>[...previous.slice(-63),key]);};
  const run=async choice=>{
   if(sendingRef.current)return;
   sendingRef.current=true;setSending(true);setFailed('');
   try{
    if(choice===undefined)await openQuestion(id);
    else if(!await answerQuickQuestion(statusStore,id,pending.key,q.id,choice))throw Error();
    close();
   }catch{setFailed(pending.key);}
   finally{sendingRef.current=false;setSending(false);}
  };
  return h('aside',{'data-task-question-popup':true,'aria-label':t.questionTitle,style:{position:'fixed',zIndex:1100,inset:'auto 16px 16px auto',width:'min(420px,calc(100vw - 32px))',boxSizing:'border-box',maxHeight:'min(520px,calc(100vh - 32px))',overflow:'auto',fontSize:13,padding:14,border:'1px solid #6c96fa',borderRadius:12,background:'light-dark(#fff,#20232a)',color:'light-dark(#151821,#f4f6fb)',boxShadow:'0 8px 30px #0003',pointerEvents:'auto'}},
   h('div',{role:'status'},h('strong',null,t.questionTitle),h('div',{style:{opacity:.72,marginTop:4}},titleOf(id)),h('p',{style:{fontSize:15,lineHeight:1.45,fontWeight:500,margin:'10px 0',overflowWrap:'anywhere'}},q.question)),
   q.detail?h('p',{style:{margin:'6px 0',overflowWrap:'anywhere'}},q.detail):null,
   choices.length?h('div',{style:{display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:8,marginTop:12}},...choices.map(option=>h('div',{key:option.label},
    h('button',{type:'button',style:{...button,width:'100%',minHeight:38,padding:'9px 12px',fontSize:14,textAlign:'left',whiteSpace:'normal',overflowWrap:'anywhere',lineHeight:1.4},disabled:sending,onClick:()=>run(option.label)},option.label),
    option.description?h('div',{style:{fontSize:12,margin:'3px 4px',overflowWrap:'anywhere'}},option.description):null))):null,
   h('div',{style:{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:8,marginTop:14}},
    h('button',{type:'button',style:button,disabled:sending,onClick:()=>run()},t.openQuestion),
    h('button',{type:'button',style:button,disabled:sending,onClick:close},t.closeNotifications)),
   failed===pending.key?h('p',{role:'alert'},t.questionUnavailable):null);
 }
 function Alerts({t,navigation,sessionId,stageNotices,onStageNoticesChange,goalNotices,onGoalNoticesChange,workspace,onClose}){
  const secure=window.isSecureContext!==false;
  const browserPermission=()=>secure&&typeof Notification!=='undefined'&&typeof Notification.permission==='string'?Notification.permission:null;
  const reminder=()=>window.__dshTaskReminder;
  const [permission,setPermission]=useState(browserPermission),[status,setStatus]=useState(''),[channels,setChannels]=useState(()=>reminder()?.completionChannels?.()??null);
  const [events,setEvents]=useState(()=>reminder()?.notificationEvents?.()??null);
  const [questionPopups,setQuestionPopups]=useState(readQuestionPopup);
  const [desktopQuestions,setDesktopQuestions]=useState(readQuestionDesktop),[unreadTab,setUnreadTab]=useState(readUnreadTab);
  const toggleQuestionPopups=checked=>{
   try{window.localStorage.setItem(questionPopupKey,checked?'on':'off');window.dispatchEvent(new Event(questionPopupKey));}
   catch{/* Keep the current preference when storage is unavailable. */return;}
   setQuestionPopups(checked);
  };
  const [notifyMode,setNotifyMode]=useState(()=>reminder()?.state?.()?.notifyMode);
   const [delivery,setDelivery]=useState(()=>({'network-desktop':networkEnabled(),'stage-desktop':eventPreference('stage-desktop',false),'goal-desktop':eventPreference('goal-desktop',true),'goal-bell':eventPreference('goal-bell',true)}));
  const deliveryOption=(id,label,enabled)=>h('label',{style:{display:'inline-flex',alignItems:'center',gap:4,margin:'4px 12px 6px 0'}},
   h('input',{type:'checkbox',checked:delivery[id],disabled:!enabled,onChange:e=>{
    const checked=e.target.checked;
    try{window.localStorage.setItem('task-panel.'+id,checked?'on':'off');}catch{setStatus(t.diagnosticFailed);return;}
    setDelivery(previous=>({...previous,[id]:checked}));
    if(checked&&id.endsWith('-desktop'))void runDesktop(false);
    if(checked&&id==='goal-bell')void goalBell(false);
   }}),label);
  const desktopBusy=useRef(false);
  useEffect(()=>{
   const refreshPermission=()=>setPermission(browserPermission());
   window.addEventListener('focus',refreshPermission);
   return()=>window.removeEventListener('focus',refreshPermission);
  },[]);
  const browserMessage=value=>value===null?(secure?t.notificationUnsupported:t.notificationInsecure):value==='granted'?t.notificationReady:value==='denied'?t.notificationDenied:t.notificationPending;
  const runDesktop=async (sendTest,kind='completed')=>{
   if(desktopBusy.current)return;
   desktopBusy.current=true;
   try{
    let value=browserPermission();
    if(value==='default'&&typeof Notification.requestPermission==='function'){
     value=await Notification.requestPermission();
    }
    setPermission(value);
    if(value!=='granted'||!sendTest){setStatus(value==='granted'?'':browserMessage(value));return;}
    const hook=reminder();
    const title={network:t===labels.ru?'Проверка уведомления о потере связи':'Connection alert test',stage:t.stageNoticeTitle,goal:t.goalNoticeTitle,question:t.questionTitle}[kind];
    const sent=title?desktopAlert(title,t.desktopExample,'easytask-test-'+kind,workspace):typeof hook?.testDesktop==='function'?await hook.testDesktop(kind,sessionId):Boolean(new Notification('Harness',{body:t.eventNames[kind],silent:true}));
    setStatus(sent?t.notificationSent:t.notificationSendFailed);
   }catch{setStatus(t.notificationSendFailed);}
   finally{desktopBusy.current=false;}
  };
  const setQuestionPreference=(key,checked,store)=>{
   try{window.localStorage.setItem(key,checked?'on':'off');window.dispatchEvent(new Event(key));}
   catch{setStatus(t.diagnosticFailed);return;}
   store(checked);
   if(key===questionDesktopKey&&checked)void runDesktop(false,'waiting');
  };
  const runSound=async kind=>{
   const hook=reminder();
   if(typeof hook?.previewNotificationSound!=='function'&&typeof hook?.sound!=='function'){setStatus(t.reminderMissing);return;}
   try{const result=typeof hook.previewNotificationSound==='function'?await hook.previewNotificationSound(kind):await hook.sound();setStatus(result===false||result?.scheduled===false?t.diagnosticFailed:'');}
   catch{setStatus(t.diagnosticFailed);}
  };
  const setChannel=async (key,enabled)=>{const hook=reminder();try{await hook.setCompletionChannel(key,enabled);setChannels(hook.completionChannels());setPermission(browserPermission());setStatus('');}catch{setStatus(t.diagnosticFailed);}};
  const setEvent=async (kind,field,value)=>{
   const hook=reminder();
   try{await hook.setNotificationEvent(kind,field,value);setEvents(hook.notificationEvents());setPermission(browserPermission());setStatus('');}
   catch{setStatus(t.diagnosticFailed);}
  };
  const eventSettings=kind=>{
   const row=events[kind];
   return h('fieldset',{key:kind,style:{margin:'0 0 10px',padding:'8px 10px 10px',border:'1px solid #8885',borderRadius:8,minWidth:0}},
    h('legend',{style:{fontWeight:600}},
     h('span',{'aria-hidden':true,style:{display:'inline-grid',placeItems:'center',height:18,width:18,marginRight:6,borderRadius:'50%',color:'#fff',background:{completed:'#237544',waiting:'#285daf',error:'#b43038'}[kind]}},{completed:'✓',waiting:'?',error:'!'}[kind]),t.eventNames[kind]),
    h('div',{style:{display:'flex',gap:12,flexWrap:'wrap',marginBottom:8}},...['desktop','sound'].map(field=>
     h('label',{key:field},h('input',{type:'checkbox',checked:row[field],onChange:e=>setEvent(kind,field,e.target.checked)}),' '+t.eventChannels[field]))),
    h('div',{style:{display:'flex',gap:6,flexWrap:'wrap',alignItems:'center'}},
     h('select',{style:{...input,flex:'1 1 152px',width:'auto',minWidth:0},'aria-label':t.eventNames[kind]+' — '+t.eventChannels.sound,value:row.tone??'',onChange:e=>setEvent(kind,'tone',e.target.value)},
      row.tone==null?h('option',{value:'',disabled:true},t.previousCustomTone):null,
      ...notificationTones.map(tone=>h('option',{key:tone,value:tone},t.toneNames[tone]))),
     h('button',{type:'button',style:button,onClick:()=>runSound(kind)},t.previewTone),
     h('button',{type:'button',style:button,onClick:()=>runDesktop(true,kind)},t.testNotification)));
  };
  return h(Modal,{title:t.notifications,onClose},navigation,
   h('p',{style:{fontSize:12,lineHeight:1.5}},t.deskHint),
    h('div',{style:{marginBottom:12,display:'grid',gap:6}},
     typeof reminder()?.setNotifyMode==='function'?h('label',null,
      h('input',{type:'checkbox',checked:notifyMode==='always',onChange:e=>{
       const value=e.target.checked?'always':'unfocused';
       reminder()?.setNotifyMode?.(value);setNotifyMode(value);
      }}),' ',t===labels.ru?'Показывать завершение и ошибки даже в активном окне':'Show completion and errors even when focused'):null,
     notifyMode==='unfocused'?h('small',{role:'status'},t===labels.ru?'В активном окне системные уведомления о завершении и ошибках задачи скрыты.':'Completion and task errors are hidden while this window is focused.'):null,
     h('div',null,deliveryOption('network-desktop',t===labels.ru?'Уведомлять о потере связи с Harness':'Notify when the Harness connection drops',true),
      h('button',{type:'button',style:button,onClick:()=>runDesktop(true,'network')},t===labels.ru?'Проверить оповещение':'Test outage alert')),
     h('small',null,t===labels.ru?'Если связь пропадёт на 10 секунд, появится одно уведомление даже в активном окне. Ошибки ответа модели настраиваются отдельно ниже.':'One alert after 10 seconds offline, even when focused. Model errors are separate.')),
   onStageNoticesChange?h('fieldset',{style:{margin:'0 0 10px',padding:'8px 10px 10px',border:'1px solid #8885',borderRadius:8}},
    h('legend',null,t.stageNoticeTitle),
    h(StageNoticeSetting,{t,enabled:stageNotices,onChange:enabled=>{onStageNoticesChange(enabled);if(enabled&&delivery['stage-desktop'])void runDesktop(false);}}),
    deliveryOption('stage-desktop',t.eventChannels.desktop,stageNotices),
    h('button',{type:'button',style:button,onClick:()=>runDesktop(true,'stage')},t.deskStageTest)):null,
   onGoalNoticesChange?h('fieldset',{style:{margin:'0 0 10px',padding:'8px 10px 10px',border:'1px solid #8885',borderRadius:8}},
    h('legend',{style:{fontWeight:600}},t.goalNoticeTitle),
    h('label',null,h('input',{type:'checkbox',checked:goalNotices,onChange:e=>{onGoalNoticesChange(e.target.checked);if(e.target.checked&&delivery['goal-desktop'])void runDesktop(false);}}),' '+t.goalNoticeSetting),
    h('p',{style:{margin:'4px 0 8px',opacity:.8}},t.goalNoticeDetail),
    deliveryOption('goal-desktop',t.eventChannels.desktop,goalNotices),
    deliveryOption('goal-bell',t.bellSound,goalNotices),
    h('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},
     h('button',{type:'button',style:button,onClick:()=>runDesktop(true,'goal')},t.deskGoalTest),
     h('button',{type:'button',style:button,onClick:async()=>{await goalBell(false);setStatus(await goalBell(true)?'':t.bellUnavailable);}},t.testBell))):null,
   h('label',{style:{display:'block',margin:'8px 0'}},h('input',{type:'checkbox',checked:questionPopups,onChange:e=>toggleQuestionPopups(e.target.checked)}),' '+t.questionPopup),
   h('div',{style:{margin:'8px 0'}},
    h('label',null,h('input',{type:'checkbox',checked:desktopQuestions,onChange:e=>setQuestionPreference(questionDesktopKey,e.target.checked,setDesktopQuestions)}),' '+t.questionDesktop),
    h('button',{type:'button',style:{...button,marginInlineStart:8},onClick:()=>runDesktop(true,'question')},t.deskQuestionTest)),
   h('label',{style:{display:'block',margin:'8px 0'}},h('input',{type:'checkbox',checked:unreadTab,onChange:e=>setQuestionPreference(unreadTabKey,e.target.checked,setUnreadTab)}),' '+t.tabUnread),
   events?notificationKinds.map(eventSettings):channels?h('div',{style:{display:'grid',gap:8}},...['desktop','sound'].map(key=>h('label',{key},h('input',{type:'checkbox',checked:channels[key],onChange:e=>setChannel(key,e.target.checked)}),' '+t[key==='desktop'?'desktopOnCompletion':'soundOnCompletion']))):null,
   h('p',{role:'status'},t.notificationPermission+': '+browserMessage(permission)),
   reminder()?null:h('p',{role:'status'},t.reminderMissing),
   h('div',{style:{display:'flex',gap:8,flexWrap:'wrap'}},!events?h('button',{type:'button',style:button,onClick:()=>runSound('completed')},t.testSound):null,!events?h('button',{type:'button',style:button,onClick:()=>runDesktop(true)},t.testNotification):null,permission==='default'?h('button',{type:'button',style:button,onClick:()=>runDesktop(false)},t.allowNotifications):null),
   status?h('p',{role:'status'},status):null,
   h('div',{style:{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',marginTop:16}},
    channels||events?h('span',{style:{fontSize:12,opacity:.75}},t.notificationAutosave):null,
    h('button',{type:'button',style:{...button,marginLeft:'auto'},onClick:onClose},t.closeNotifications)));
 }
 const briefPlan = {
  ru:{
   label:'Составить план и показать этапы',
   hint:'Агент составит план или продолжит существующий. После сохранения плана и сводки на панели появится шкала этапов.',
   request:'Составь этапы до реализации или используй согласованный план. Новый сохрани в Markdown в проекте. Из корневого чата вызови get_task_progress и report_task_progress со всеми этапами. scopeSource — относительный путь, expectedRevision — прочитанная ревизия (впервые null). Сохрани статусы и основания, для новых без работы — planned и evidence: []. Укажи известные role. При отказе покажи план и причину в чате.',
  },
  en:{
   label:'Create a plan and show stages',
   hint:'The agent creates or resumes a plan. The stage bar appears after the plan and progress report are saved.',
   request:'At the start, before implementation, draft a short plan of stages. When continuing a task, reuse the agreed plan. Save a new plan as Markdown in the task workspace and use its relative path for scopeSource. In the root chat, read the current report with get_task_progress and record the stages through report_task_progress. Use expectedRevision: null for the first report or the revision you read for an update. Use planned and an empty evidence list for work that has not started. Preserve verified statuses and evidence. Include role for a stage when its role in the current chain is known. If saving is unavailable, show the plan in chat and state the reason.',
  },
 };
 const briefReplyStyle={
  ru:'Во всех отчётах и вопросах по задаче пиши простым языком. Сначала итог, затем коротко по пунктам — что сделано, что проверено, что осталось. При остановке укажи фактическую причину, отдельно лимит и нужное решение. Номера пунктов расшифруй. В начале вопроса простыми словами назови функцию, чего ей не хватает и что будет, если её отложить. Если нужен мой выбор, назови задачу, объясни ситуацию и зачем нужен ответ. Задай конкретный вопрос, предложи 2–3 реальных варианта с последствиями, отметь рекомендуемый и объясни почему. Не объединяй разные решения в одно согласие без возможности выбрать по отдельности. Если все рекомендации совместимы и в пределах уже выданных прав, кратко перечисли действия и добавь вариант «Сделай всё как рекомендуешь» в форму выбора или текст. Он относится только к перечисленным действиям. Новые разрешения, рискованные и необратимые операции согласуй отдельно. Используй форму выбора, если доступна. Сначала спроси о том, что мешает сейчас. Остальное отложи и продолжай независимую работу. Не придумывай варианты, если нужен конкретный факт. Сохрани важные риски и границы разрешений.',
  en:'Use plain language in all reports and questions. Lead with the outcome, then list work done, checks and remaining work. If stopped, explain the actual cause, distinguishing limits from decisions. Explain numbered items. For each decision, give context and why you need the answer. Ask a specific question with 2–3 realistic options, consequences and a reasoned recommendation. Use the choice form if available. Allow individual choices. If all recommendations are compatible and already authorized, briefly list the actions and offer “Apply all recommendations” in the choice form or text for those actions only. Seek separate approval for new permissions, risky or irreversible actions. Ask about the immediate blocker first, defer later choices and continue independent work. Ask directly for missing facts. Preserve material risks and permission boundaries.',
 };
 Object.assign(labels.ru,{guardLabel:'Использовать готовую тестовую среду',guardHint:'Сначала проверяем саму функцию. Ведущий и субагенты ограничат подготовку стенда, скриптов и имитаторов тем, что нужно для этой проверки. Обязательные тесты остаются.'});
 Object.assign(labels.en,{guardLabel:'Use the existing test environment',guardHint:'Check the feature first. The lead and subagents keep fixtures, scripts and simulators to the minimum needed. Required checks stay in place.'});
 const guardText={
  ru:'Границы проверки. Передай их всем субагентам. Сначала назови проверяемый результат и самый простой способ его проверить. Используй готовую среду. Только по поручению создавай новые ВМ, службы или универсальные имитаторы. Скрипт или заглушку ограничь нужным сценарием. Как только проверка возможна, прекрати подготовку. Если она сложнее исправления или повтор не дал новых данных, упрости проверку либо укажи, что мешает, и продолжай независимые пункты. Обязательные проверки сохрани. Соблюдай допуски и режим задачи.',
  en:'Test boundaries. Pass these to every subagent. Define the result and simplest check first. Use existing tools. Only build new VMs, services or general simulators on request. Limit fixtures to this case. Stop setup once the check is possible. If setup exceeds the fix or repeats yield no new evidence, simplify or report the blocker and continue independent work. Keep required checks, permissions and task mode.',
 };
 Object.assign(labels.ru,{
  objectiveResearch:'Объективное исследование',objectiveResearchHint:'Включите, если ищете причину сбоя, проверяете спорное утверждение или сравниваете цены. Агент сопоставит независимые источники, проверит альтернативные версии и покажет расчёты. Для поиска одного факта обычно не нужно.',
  briefExecution:'Режим исполнения',briefInherit:'Текущая настройка',briefSingle:'Одна модель',briefChain:'Цепочка агентов',
  briefExtra:'Дополнительные условия',briefFilled:'Заполнено',briefChatModel:'Модель чата',briefRoleModels:'Модели по ролям',
  briefInherited:'Подставлено',briefModelUnknown:'Модель не определена',
  briefSingleHint:'Один агент выполнит задачу с выбранной моделью и усилием.',
  briefLocked:'Смена режима недоступна. Дождитесь окончания работы ведущего и субагентов и снова откройте форму в основном чате.',
  briefStageDisplayFailed:'Не удалось сохранить показ этапов для этого чата.',
 });
 Object.assign(labels.en,{
  objectiveResearch:'Objective research',objectiveResearchHint:'Use this to investigate a failure, verify a disputed claim or compare prices. The agent checks independent sources and alternative explanations and shows the calculations. Skip it for a simple lookup.',
  briefExecution:'Execution mode',briefInherit:'Current configuration',briefSingle:'One model',briefChain:'Agent chain',
  briefExtra:'Additional details',briefFilled:'Filled in',briefChatModel:'Chat model',briefRoleModels:'Models by role',
  briefInherited:'Suggested default',briefModelUnknown:'Model unavailable',
  briefSingleHint:'One agent completes the task using the selected model and reasoning effort.',
  briefLocked:'Wait for the lead and subagents to finish, then reopen the form in the main chat.',
  briefStageDisplayFailed:'Could not save stage visibility for this chat.',
 });
 Object.assign(labels.ru,{wholePlan:'Выполнять до завершения глобального плана',wholeHint:'Включает шкалу этапов. Агент сверяет весь план перед закрытием цели. Если часть работ недоступна, он объяснит причину по каждому пункту.'});
 Object.assign(labels.en,{wholePlan:'Work through the entire plan',wholeHint:'Enables stage tracking. The agent checks the whole plan before closing the goal and explains each blocked item.'});
 Object.assign(labels.ru,{autonomy:'Максимальная самостоятельность',autonomyHint:'Агент сам выбирает следующий доступный шаг. То, что требует вашего участия, откладывает и собирает вопросы в один отчёт. Действует только для этой задачи.'});
 Object.assign(labels.en,{autonomy:'Maximum autonomy',autonomyHint:'The agent chooses the next available step, sets aside items that need you and groups questions in one report. Applies to this task only.'});
 const autonomyInstruction={
  ru:'Решай обычные технические вопросы самостоятельно. Выполняй и проверяй доступные пункты в согласованных границах. После каждого этапа сверяй исходные требования и продолжай без ожидания ответа. Отложи только зависимые пункты, требующие моего участия. Не расширяй задачу и права. Соблюдай обязательную приёмку, проверки, паузы и лимиты. Когда доступные шаги исчерпаны, собери оставшиеся вопросы в один отчёт с причинами, вариантами и рекомендациями. Не расходуй ходы на ожидание.',
  en:'Make routine technical decisions independently. Complete and verify available work within the agreed scope. After each stage check the original requirements and continue without waiting. Defer only items dependent on my input. Do not expand scope or permissions. Respect mandatory acceptance, checks, pauses and limits. When no permitted steps remain, group outstanding questions into one report with reasons, options and recommendations. Do not spend turns waiting.'
 };
 const globalInstruction={
  ru:'Используй весь согласованный план. Проверь get_goal и get_task_progress. Перед реализацией прочитай исходный глобальный план. Если get_task_progress.globalPlan ещё не записан, сохрани отдельную сводку через report_task_progress с planLevel=global, expectedRevision=null и исходным файлом плана. Отмечай подтверждённое по имеющимся результатам и доказательствам. Если запись недоступна, укажи причину и продолжай разрешённую работу. Для новой цели вызови create_goal, для активной обнови цель по моему запросу. Начни objective с [EasyTask:global], затем перечисли обязательные ID в [stages:id1,id2] по фактическому плану. Завершение раунда не завершает цель. Сохраняй все этапы и основания. Перед complete сверь исходный план и get_task_progress. Пока доступны разрешённые шаги, выполняй их. По каждому препятствию укажи пункт, причину и минимальное решение. Если доступные шаги исчерпаны, используй blocked по правилам Harness. Соблюдай паузу, лимиты и границы доступа.',
  en:'Use the entire agreed plan. Read get_goal and get_task_progress. Before implementation, open the original global plan. If get_task_progress.globalPlan is missing, save a separate report with report_task_progress, planLevel=global, expectedRevision=null and the original plan file. Use existing results and evidence. If the report cannot be saved, explain why and continue authorized work. Create a new goal via create_goal or update the active one as requested. Start the objective with [EasyTask:global] and list required IDs in [stages:id1,id2] from the actual plan. Keep all stages and evidence. Before complete reconcile the original plan with get_task_progress. Continue permitted steps across rounds. For each blocker state the item, cause and minimum decision. When blocked use the native blocked action if allowed. Respect pauses, limits and access boundaries.',
 };
 const emptyBrief={goal:'',context:'',done:'',limits:'',minutes:'',rounds:'',mode:'execute',publishPlan:false,autonomy:false,objectiveResearch:false};
 const objectiveResearch={
  ru:[
   'Заранее зафиксируй критерии отбора, период и границы выборки. Сначала собери исходные данные. Оставь выводы до завершения сбора. При поиске статистики используй нейтральные формулировки, без предполагаемых цен, значений и выводов.',
   'Используй репрезентативные выборки и независимые источники. Применяй одинаковые критерии ко всем данным. Ищи факты, которые могут опровергнуть гипотезы. Учитывай расхождения между источниками и объясняй, как они влияют на вывод.',
   'Приведи все поисковые запросы, исходные данные, ссылки на источники, методику и расчёты. Отдели факты от предположений. Избегай обобщений по нерепрезентативной выборке. Если проверенных данных недостаточно, прямо укажи это.',
  ],
  en:[
   'Set the selection criteria, time frame and population before collecting data. Gather the source data before drawing conclusions. Use neutral statistical search queries without inserting expected prices, values or conclusions.',
   'Use representative samples and independent sources. Apply the same selection criteria throughout. Look for evidence that could disprove the hypotheses, and explain how conflicting sources affect the result.',
   'Show all search queries, source data, source links, methodology and calculations. Separate established facts from assumptions. Avoid generalizing from unrepresentative samples. Say explicitly when reliable data is insufficient.',
  ],
 };
 const briefSections={
  goal:/^(?:что нужно сделать\??|задача|цель|task|goal|what needs to be done\??)/iu,
  context:/^(?:где и с чем работать\??|контекст|рабочая область|проект|репозиторий|context|workspace|project|repository)/iu,
  done:/^(?:готово,? когда|критерии при[её]мки|ожидаемый результат|done when|acceptance criteria|expected result)/iu,
  limits:/^(?:разрешения и ограничения|ограничения|permissions and constraints|constraints)/iu,
 };
 function prefillBrief(text,workspace,lang){
  const sections={goal:[],context:[],done:[],limits:[]};
  let field='goal',fence;
  const lines=text.includes('\n')?text.split(/\r?\n/):text.split(/(?<=[.!?])[ \t]+(?=контекст:|готово,? когда|ограничения:|не (?:меняй|изменяй|удаляй|запускай|публикуй|трогай)|context:|done when|constraints:|don't (?:change|delete|run|publish|touch))/iu);
  for(const line of lines){
   const marker=/^\s*(`{3,}|~{3,})/.exec(line)?.[1];
   if(marker){
    if(!fence)fence=marker;
    else if(marker[0]===fence[0]&&marker.length>=fence.length)fence=null;
    sections[field].push(line);
    continue;
   }
   if(fence){sections[field].push(line);continue;}
   const candidate=line.trimStart().replace(/^(?:#{1,6}\s+|[-*]\s+)?(?:\*\*)?/,'');
   const heading=Object.entries(briefSections).find(([,pattern])=>{
    const match=pattern.exec(candidate);
    const tail=match&&candidate.slice(match[0].length);
    return match&&(/^(?:\*\*)?\s*(?::|[?]|…|\.{2,}|$)/u.test(tail)||
     /^(?:готово,? когда|done when)$/iu.test(match[0])&&/^\s+/u.test(tail));
   });
   if(heading){
    const [key,pattern]=heading;
    const value=candidate.replace(pattern,'').replace(/^(?:\*\*)?\s*(?::|[?]|…|\.{2,})?\s*(?:\*\*)?\s*/u,'');
    if(sections[key].length)sections[key].push('');
    if(value)sections[key].push(value);
    field=key;
   }else if(/^(?:не (?:меняй|изменяй|удаляй|запускай|публикуй|используй|трогай)|don't (?:change|delete|run|publish|use|touch))(?=$|[\s,.!?])/iu.test(candidate)){
    sections.limits.push(line);
   }else{
    sections[field].push(line);
   }
  }
  const fields=Object.fromEntries(Object.entries(sections).map(([key,lines])=>[key,lines.join('\n').trim()]));
  if(!fields.goal) return {...emptyBrief,goal:text.trim()};
  if(!fields.context&&workspace)fields.context=(lang==='ru'?'Рабочая область: ':'Workspace: ')+workspace;
  return {...emptyBrief,...fields};
 }
 function formatBrief(v,lang){
  const fields=v.goal||'';
  const wholePlan=v.wholePlan===true&&v.mode!=='plan';
  const planRequest=wholePlan||v.publishPlan===true?briefPlan[lang==='ru'?'ru':'en'].request+
   (lang==='ru'?' Для функций и тестовой среды начинай note с [Функция] или [Стенд] соответственно.':'Prefix relevant stage notes with [Feature] or [Test setup].')
   :lang==='ru'?'Этапы на панели — по просьбе. Соблюдай правила проекта.'
    :'Track stages only on request. Follow project rules.';
  const researchRequest=v.objectiveResearch===true?[
   lang==='ru'?(v.mode==='plan'?'Включи в план требования к будущему исследованию.':'Проведи объективное исследование.')
    :(v.mode==='plan'?'Include these research requirements in the plan.':'Conduct objective research.'),
   ...objectiveResearch[lang==='ru'?'ru':'en'].map((step,index)=>String(index+1)+'. '+step),
  ].join('\n'):'';
  if(lang==='ru')return [
   fields?(v.mode==='plan'?'Подготовь план: ':'Выполни задачу: ')+fields:'Используй задачу из черновика или текущего диалога.',
   v.context?'Контекст: '+v.context:'',v.done?'Готово, когда: '+v.done:'',v.limits?'Разрешения и ограничения: '+v.limits:'',
   v.minutes?`Лимит активной работы для этого поручения — ${v.minutes} мин. Отслеживай расход, сохрани результат к границе лимита и остановись по её достижении.`:'',
   v.rounds?`Разрешаю штатную цель с максимумом ${v.rounds} автоматических ходов. Для настройки цели используй max_goal_rounds=${v.rounds}. Если действует контроллер прежней задачи, соблюдай также его ограничения.`:'',
   planRequest,
   wholePlan?globalInstruction[lang==='ru'?'ru':'en']:'',
   researchRequest,
   v.guardEnvironment!==false?guardText[lang==='ru'?'ru':'en']:'',
   v.mode==='plan'?'Заверши готовым планом; реализацию пока не начинай.':v.autonomy===true?autonomyInstruction.ru:'Самостоятельно выполни и проверь в пределах полномочий. При блокировке укажи нужное действие владельца.',
   'Уточни детали по черновику, чату и проекту. Не выдумывай права, проверки и лимиты. Сохрани задачу, историю и учёт.',
   v.simpleReplies===true?briefReplyStyle.ru:'',
  ].filter(Boolean).join('\n\n');
  return [
   fields?(v.mode==='plan'?'Prepare a plan: ':'Complete this task: ')+fields:'Use the task from the draft or current conversation.',
   v.context?'Context: '+v.context:'',v.done?'Done when: '+v.done:'',v.limits?'Permissions and constraints: '+v.limits:'',
   v.minutes?`Active work limit: ${v.minutes} minutes. Track your work, save the result and stop when the limit is reached.`:'',
   v.rounds?`I authorize a native goal with up to ${v.rounds} automatic rounds. Set max_goal_rounds=${v.rounds}; keep existing task controller constraints.`:'',
   planRequest,
   wholePlan?globalInstruction[lang==='ru'?'ru':'en']:'',
   researchRequest,
   v.guardEnvironment!==false?guardText[lang==='ru'?'ru':'en']:'',
   v.mode==='plan'?'Finish with the plan; do not begin implementation.':v.autonomy===true?autonomyInstruction.en:'Complete the necessary actions and checks within the authorized scope. If blocked, identify the specific action needed from the owner.',
   'Infer omitted details from the draft, conversation and project evidence. Do not invent permissions, verification or unrequested limits. When continuing, preserve the current task, history and accounting.',
   v.simpleReplies===true?briefReplyStyle.en:'',
  ].filter(Boolean).join('\n\n');
 }
 const issueLabels={
  ru:{title:'Заголовок issue',body:'Описание',technical:'Технические детали',brief:'Задача',public:'Issue будет публичным. Проверьте заголовок и описание перед переходом в GitHub.',open:'Открыть в GitHub',copy:'Скопировать описание',long:'Описание длинное. Скопируйте его, откройте GitHub и вставьте в поле описания.',copied:'Описание скопировано.',copyFailed:'Выделите и скопируйте описание вручную.',estimateOn:'Включены',estimateOff:'Выключены'},
  en:{title:'Issue title',body:'Description',technical:'Technical details',brief:'Task',public:'The issue will be public. Review the title and description before opening GitHub.',open:'Open in GitHub',copy:'Copy description',long:'Copy the description, open GitHub and paste it into the description field.',copied:'Description copied.',copyFailed:'Select and copy the description manually.',estimateOn:'On',estimateOff:'Off'},
 };
 function issueDraft(task,lang,t,{mode,showPercent,progress}){
  const i=issueLabels[lang];
  const goal=task?.goal?.trim()??'';
  const firstLine=goal.split(/\r?\n/,1)[0].replace(/^\s*(?:#{1,6}\s+|[-*]\s+)/,'').trim();
  const chars=Array.from(firstLine);
  const title=chars.length>180?chars.slice(0,179).join('').trimEnd()+'…':firstLine;
  const section=(name,value)=>value?.trim()?`## ${name}\n\n${value.trim()}`:'';
  const modeName={balanced:t.balanced,compact:t.compact,detailed:t.detailed}[mode];
  const technical=[
   `- ${t.panelVersion}: v${panelVersion}`,
   modeName?`- ${t.appearance}: ${modeName}`:'',
   `- ${t.showPercent}: ${showPercent?i.estimateOn:i.estimateOff}`,
   progress?.available?`- ${t.planStageTotal}: ${progress.total}. ${t.accepted}: ${progress.accepted}.`:'',
   task?.minutes?`- ${t.briefMinutes}: ${task.minutes}`:'',
   task?.rounds?`- ${t.briefRounds}: ${task.rounds}`:'',
   task?`- ${t.mode}: ${task.mode==='plan'?t.plan:t.execute}`:'',
  ].filter(Boolean).join('\n');
  return {title,body:[
   section(i.brief,goal),section(t.context,task?.context),section(t.done,task?.done),section(t.limits,task?.limits),section(i.technical,technical),
  ].filter(Boolean).join('\n\n')};
 }
 function IssueProposal({initial,t,lang,onClose}){
  const [title,setTitle]=useState(initial.title),[body,setBody]=useState(initial.body),[copyState,setCopyState]=useState('');
  const i=issueLabels[lang];
  const url=new URL(suggestionUrl);
  url.searchParams.set('title',title.trim());
  url.searchParams.set('body',body.trim());
  const long=url.href.length>8000;
  if(long)url.searchParams.delete('body');
  const copy=async()=>{try{await navigator.clipboard.writeText(body);setCopyState(i.copied);}catch{setCopyState(i.copyFailed);}};
  return h(Modal,{title:t.suggestion,onClose,maxWidth:760},
   h('p',null,i.public),
   h('label',{style:{display:'block',marginBottom:10}},i.title,h('input',{style:input,value:title,maxLength:256,onChange:e=>setTitle(e.target.value)})),
   h('label',{style:{display:'block'}},i.body,h('textarea',{style:input,rows:12,value:body,onChange:e=>{setBody(e.target.value);setCopyState('');}})),
   long?h('p',null,i.long):null,
   copyState?h('p',{role:'status'},copyState):null,
   h('div',{style:{display:'flex',justifyContent:'flex-end',gap:8,flexWrap:'wrap',marginTop:14}},
    h('button',{type:'button',style:button,onClick:onClose},t.closeNotifications),
    long?h('button',{type:'button',style:button,onClick:copy},i.copy):null,
    title.trim()&&body.trim()?h('a',{href:url.href,target:'_blank',rel:'noopener noreferrer',style:{...button,textDecoration:'none'}},i.open):h('button',{type:'button',style:button,disabled:true},i.open)));
 }
 function briefRouteMatches(models,route){
  return models.some(model=>model.provider===route?.provider&&model.id===route?.model
   &&(route.reasoningEffort===undefined||model.reasoning?.efforts?.some(effort=>effort.id===route.reasoningEffort)));
 }
 function briefSingleRoute(state,models,currentModel){
  const current=state.current?.selection??state.defaults;
  const first=models[0];
  return [currentModel,current?.single??current?.lead,state.catalog.default,first&&{provider:first.provider,model:first.id}]
   .find(route=>briefRouteMatches(models,route));
 }
 function briefChainRoutes(state,routes,models){
  const native=state.catalog.default;
  const first=models[0];
  const fallback=[state.current?.selection?.single,state.defaults?.single,native,first&&{provider:first.provider,model:first.id}].find(route=>briefRouteMatches(models,route));
  const routeOf=(selection,key)=>key==='lead'?selection?.lead:selection?.roles?.[key];
  return Object.fromEntries(routeKeys.map(key=>[key,routes[key]?.model?routes[key]:
   state.unavailableDefault?(routeOf(state.current?.selection,key)??routeOf(state.defaults,key)??fallback):
   [routeOf(state.current?.selection,key),routeOf(state.defaults,key),fallback].find(route=>briefRouteMatches(models,route))]));
 }
 function briefSelection(state,routes){
  const models=catalogModels(state.catalog);
  const picked=briefChainRoutes(state,routes,models);
  if(!routeKeys.every(key=>briefRouteMatches(models,picked[key])))throw Error('missing-route');
  return serializeSelection({mode:'chain',lead:picked.lead,roles:picked});
 }
 function briefRouteText(route,models,t){
  if(!route?.model)return t.briefModelUnknown;
  const model=models.find(item=>item.provider===route.provider&&item.id===route.model);
  const effort=model?.reasoning?.efforts.find(item=>item.id===route.reasoningEffort)?.name??route.reasoningEffort??t.defaultEffort;
  return (model?.displayName??routeName(route,t))+' · '+effort;
 }
 function BriefCurrent({state,currentModel,models,t}){
  const selection=state?.current?.selection??(state?.current==null?state?.defaults:null);
  const chain=selection?.mode==='chain';
  const kind=chain?t.briefChain:selection?.mode==='single'?t.briefSingle:t.briefChatModel;
  const root=currentModel??(chain?selection.lead:selection?.single)??state?.catalog?.default;
  if(!selection&&!root)return null;
  return h('div',{style:{marginTop:8,overflowWrap:'anywhere'}},
   h('p',{style:{margin:'0 0 4px'}},h('strong',null,kind),' · ',chain?t.lead+' — ':'',briefRouteText(root,models,t)),
   chain?h('details',null,h('summary',null,t.briefRoleModels),
    h('dl',{style:{display:'grid',gridTemplateColumns:'minmax(96px,1fr) minmax(0,2fr)',gap:'4px 10px',margin:'8px 0 0'}},
     ...roleKeys.map(key=>h(React.Fragment,{key},h('dt',null,t[routeLabels[key]]),
      h('dd',{style:{margin:0}},briefRouteText(selection.roles?.[key],models,t)))))):null);
 }
 function Brief({t,lang,state,currentModel,chainError,hasContext,canSubmit,onClose,onInsert,initial,api}){
  const [v,setV]=useState(initial??emptyBrief),[routes,setRoutes]=useState({}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const [execution,setExecution]=useState('inherit'),[single,setSingle]=useState(null);
  const [style,setStyle]=useState(null),[styleFailed,setStyleFailed]=useState(false),[savingStyle,setSavingStyle]=useState(false);
  const plan=briefPlan[lang==='ru'?'ru':'en'];
  const inFlight=useRef(false);
  const styleWrite=useRef(false);
  useEffect(()=>{
   if(typeof api!=='function')return;
   const controller=new AbortController();
   void (async()=>{
    try{
     const r=await api('preferences',{},controller.signal);
     if(!r?.ok)throw Error();
     if(!controller.signal.aborted)setStyle(r.value);
    }catch{if(!controller.signal.aborted)setStyleFailed(true);}
   })();
   return()=>controller.abort();
  },[api]);
  const saveStyle=async checked=>{
   if(!style||styleWrite.current)return;
   styleWrite.current=true;setSavingStyle(true);setStyleFailed(false);
   try{
    const r=await api('settings',{expectedRevision:style.revision,changes:{simpleReplies:checked}});
    if(!r?.ok){
     if(r?.error?.code==='stale-settings'){
      const current=await api('preferences',{});
      if(current?.ok)setStyle(current.value);
     }
     throw Error();
    }
    setStyle(r.value);
   }catch{setStyleFailed(true);}
   finally{styleWrite.current=false;setSavingStyle(false);}
  };
  const number=input=>input===''||/^\d+$/.test(input)&&Number.isSafeInteger(Number(input))&&Number(input)>0;
  const models=catalogModels(state?.catalog,t);
  const editable=state?.current?.editable===true&&models.length>0;
  const singleRoute=editable&&execution==='single'?(single??briefSingleRoute(state,models,currentModel)):null;
  const chainRoutes=editable&&execution==='chain'?briefChainRoutes(state,routes,models):null;
  const suggestions=chainRoutes?chainRecommendations(models):{};
  const executionReady=execution==='inherit'||editable&&(execution==='chain'?routeKeys.every(key=>briefRouteMatches(models,chainRoutes[key])):briefRouteMatches(models,singleRoute));
  const enabled=(v.goal.trim()||hasContext)&&number(v.minutes)&&number(v.rounds)&&!(v.mode==='plan'&&v.rounds)&&executionReady&&(typeof api!=='function'||style||styleFailed);
  const insert=async submit=>{if(inFlight.current||styleWrite.current||!enabled||(submit&&!canSubmit))return;inFlight.current=true;setBusy(true);setError('');try{
   const selection=execution==='single'?serializeSelection({mode:'single',single:singleRoute})
    :execution==='chain'?briefSelection(state,routes):null;
   await onInsert(formatBrief({...v,simpleReplies:style?.preferences?.simpleReplies===true},lang),selection,submit,v);
   onClose();
  }catch(cause){setError(['current-locked','stale-revision'].includes(cause?.code)?(lang==='ru'?'Чат изменился или занят. После завершения работы откройте форму заново.':'Chat changed or busy. Reopen after work finishes.'):cause?.code==='draft-changed'?t.draftChanged:cause?.code==='submit-unavailable'?t.briefSubmitUnavailable:cause?.code==='stage-display-failed'?t.briefStageDisplayFailed:t.agentLoadFailed);}finally{inFlight.current=false;setBusy(false);}};
  const extraFields=['context','done','limits'];
  const filled=extraFields.filter(key=>v[key]?.trim()).length;
  const field=(key,rows)=>h('label',{key,style:{display:'block',marginTop:9}},t[key],
   h('textarea',{style:input,rows,maxLength:6000,value:v[key],onChange:e=>setV({...v,[key]:e.target.value})}));
  return h(Modal,{title:t.brief,onClose:()=>{if(!inFlight.current)onClose();}},h('p',null,t.briefDeliveryHint),
   field('goal',3),
   h('details',{style:{marginTop:12}},h('summary',null,t.briefExtra,filled?' · '+t.briefFilled+' '+filled+'/3':''),
    h('p',null,t.inferBrief),...extraFields.map(key=>field(key,2))),
   h('label',{style:{display:'block',marginTop:9}},t.mode,h('select',{style:input,value:v.mode,onChange:e=>setV({...v,mode:e.target.value,autonomy:e.target.value==='plan'?false:v.autonomy,wholePlan:e.target.value==='plan'?false:v.wholePlan,rounds:e.target.value==='plan'?'':v.rounds})},h('option',{value:'execute'},t.execute),h('option',{value:'plan'},t.plan))),
   h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:v.publishPlan,disabled:v.wholePlan===true,onChange:e=>setV({...v,publishPlan:e.target.checked})}),' ',plan.label),
   h('p',{style:{fontSize:12,opacity:.75,margin:'4px 0 0 23px'}},plan.hint),
   v.mode==='plan'?null:h(React.Fragment,null,
    h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:v.wholePlan===true,
     onChange:e=>setV({...v,wholePlan:e.target.checked,publishPlan:e.target.checked||v.publishPlan})}),' ',t.wholePlan),
    h('p',{style:{fontSize:12,opacity:.75,margin:'4px 0 0 23px'}},t.wholeHint),
    h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:v.autonomy===true,onChange:e=>setV({...v,autonomy:e.target.checked})}),' ',t.autonomy),
    h('p',{style:{fontSize:12,opacity:.75,margin:'4px 0 0 23px'}},t.autonomyHint)),
   h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:v.objectiveResearch===true,onChange:e=>setV({...v,objectiveResearch:e.target.checked})}),' ',t.objectiveResearch),
   h('p',{style:{fontSize:12,opacity:.75,margin:'4px 0 0 23px'}},t.objectiveResearchHint),
   h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:style?.preferences?.simpleReplies===true,disabled:!style||busy||savingStyle,onChange:e=>void saveStyle(e.target.checked)}),' ',t.simpleReplies),
   h('p',{style:{fontSize:12,opacity:.75,margin:'4px 0 0 23px'}},t.simpleRepliesHint),
   styleFailed?h('p',{role:'status'},t.simpleRepliesFailed):null,
   h('label',{style:{display:'block',marginTop:12}},h('input',{type:'checkbox',checked:v.guardEnvironment!==false,onChange:e=>setV({...v,guardEnvironment:e.target.checked})}),' ',t.guardLabel),
   h('p',{style:{fontSize:12,opacity:.75,margin:'4px 0 0 23px'}},t.guardHint),
   h('details',{style:{marginTop:12}},h('summary',null,t.briefLimits),
    ...['minutes','rounds'].map(key=>h('label',{key,style:{display:'block',marginTop:8}},t[key==='minutes'?'briefMinutes':'briefRounds'],h('input',{type:'number',min:1,step:1,style:input,value:v[key],disabled:key==='rounds'&&v.mode==='plan',onChange:e=>setV({...v,[key]:e.target.value})}))),
    v.minutes&&!number(v.minutes)||v.rounds&&!number(v.rounds)?h('p',{role:'alert'},t.positiveLimit):null),
   h('label',{style:{display:'block',marginTop:12}},t.briefExecution,
    h('select',{style:input,value:execution,disabled:busy||!editable,onChange:e=>{setExecution(e.target.value);setError('');}},
     h('option',{value:'inherit'},t.briefInherit),h('option',{value:'single'},t.briefSingle),h('option',{value:'chain'},t.briefChain))),
   execution==='inherit'?BriefCurrent({state,currentModel,models,t}):null,
   editable&&state.current.routeRevision?h('p',{style:{fontSize:12}},lang==='ru'?'Режим можно изменить для этого чата. Выбор применится при вставке или отправке задачи. История и этапы сохранятся.':'Switch modes for this chat when inserting or sending. History and stages are preserved.'):null,
   !editable?h('p',{role:'status'},state?.current?.locked?t.briefLocked:chainError||(state?t.capabilityMissing:t.loading)):null,
   editable&&execution==='single'?h('div',null,h('p',null,t.briefSingleHint),h(RouteEditor,{route:singleRoute,models,t,disabled:busy,onChange:setSingle})):null,
   chainRoutes?h('div',{style:{display:'grid',gap:8}},h('p',null,t.inferRoles),
    ...routeKeys.map(key=>RoleRoute({role:key,t,route:chainRoutes[key],inherited:!routes[key]?.model,models,suggestions:suggestions[key],disabled:busy,onChange:route=>setRoutes(previous=>({...previous,[key]:route}))}))):null,
   error?h('p',{role:'alert'},error):!canSubmit?h('p',{style:{fontSize:12,opacity:.75}},t.briefSubmitUnavailable):null,
   h('div',{style:{display:'flex',justifyContent:'flex-end',flexWrap:'wrap',gap:8,marginTop:16}},
    h('button',{type:'button',style:button,onClick:onClose,disabled:busy},t.cancel),
    h('button',{type:'button',style:button,disabled:!enabled||busy||savingStyle,onClick:()=>insert(false)},t.insert),
    h('button',{type:'button',style:button,disabled:!enabled||!canSubmit||busy||savingStyle,onClick:()=>insert(true)},busy?t.pending:v.mode==='plan'?t.briefSendPlan:t.execute)));
 }
 const foldedCss=`
  .easytask-folded{display:flex;flex-direction:column;align-items:stretch;gap:1px;box-sizing:border-box;width:calc(100% - 2 * var(--dsh-composer-side-clearance,16px));max-width:var(--dsh-composer-card-max-width,952px);margin:2px auto}
  .easytask-folded button{display:flex;align-items:center;gap:10px;flex:1;min-width:0;padding:4px 6px;border:0;border-radius:8px;color:inherit;background:transparent;cursor:pointer;font:inherit}
  .easytask-folded{container-type:inline-size}
  @container (max-width:510px){.easytask-folded .task-clock-label{display:none}}
  @container (max-width:360px){.easytask-folded [data-folded-running]{font-size:0!important;gap:0!important}}
  .easytask-folded button:hover,.easytask-folded button:focus-visible{background:color-mix(in srgb,currentColor 6%,transparent)}
  .easytask-folded [role=progressbar]{flex:1;min-width:0;height:8px;background:color-mix(in srgb,currentColor 13%,transparent);border-radius:8px;overflow:hidden}
  .easytask-folded [role=progressbar]>span{display:block;height:100%;border-radius:inherit;transition:width .35s ease}
  .easytask-folded [data-moving]{width:32%;background:linear-gradient(90deg,transparent,#447ee8,transparent);animation:easytask-sweep 1.65s ease-in-out infinite alternate}
  .easytask-folded [data-busy-dot]{width:8px;height:8px;background:#158353;border-radius:50%;animation:easytask-pulse 1.8s ease-out infinite}
  @keyframes easytask-pulse{0%{box-shadow:0 0 0 0 #16a56677}85%,100%{box-shadow:0 0 0 5px #16a56600}}
  @keyframes easytask-sweep{from{transform:translateX(-20%)}to{transform:translateX(233%)}}
  @media(prefers-reduced-motion:reduce){
   .easytask-folded [data-busy-dot]{animation:none}
   .easytask-folded [data-moving]{animation:none;width:100%;background:repeating-linear-gradient(120deg,#5284dc 0 6px,transparent 6px 12px)}
   .easytask-folded [role=progressbar]>span{transition:none}
  }`;
 function foldArrow(expand){
  return h('svg',{'aria-hidden':true,width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',style:{flexShrink:0}},
   h('path',{d:expand?'M5 15l7-7 7 7':'M5 9l7 7 7-7'}));
 }
 function overallAcceptance(props){
  const p=props.value;
  if(!p?.available||p.basis==='historical'||!p.stages?.length||p.total!==p.stages.length)return null;
  const progress=progressRows(props);
  const {mixed,globalRows}=planGroups(progress);
  const rows=mixed?globalRows:progress.rows;
  if(rows.every(row=>row.status==='unknown')||rows.some(row=>row.stage.needsReview&&row.stage.reportedStatus==='accepted'))return null;
  const accepted=rows.filter(row=>row.status==='accepted'&&!row.stage.needsReview).length;
  const total=rows.length;
   // Acceptance covers the saved plan. A live turn can still be doing other work.
   const percent=accepted===total?null:Math.min(99,Math.round(100*accepted/total));
   return {accepted,total,percent};
 }
 const agentNames={
  ru:'Ирис Маяк Пиксель Кедр Луна Рысь Вега Сокол Риф Блиц Искра Туман Орион Мята Кварц Лис Сова Марс Киви Волна Ветер Сапфир Байкал Зенит'.split(' '),
  en:'Iris Beacon Pixel Cedar Luna Lynx Vega Falcon Reef Blitz Spark Mist Orion Mint Quartz Fox Owl Mars Kiwi Wave Breeze Sapphire Baikal Zenith'.split(' ')
 };
 const agentSymbols=Array.from('🦉🦊🐼🐨🦝🐯🐧🦁🐸🐬🦋🐳🐱🐻🐝🐢🦜🐺🐙🦩🐿🐞🐲🐰');
 function foldedAgents({t,agentBadges=[],runningSubagents,showFoldedAgents=true}){
  if(!showFoldedAgents||!runningSubagents)return null;
  const ru=t===labels.ru;
  return h('div',{'data-folded-agents':true,style:{display:'flex',flexWrap:'wrap',gap:'4px 10px',alignItems:'center',padding:'0 6px 4px',fontSize:12,lineHeight:1.45}},
   h('span',null,ru?'Работают агенты:':'Active agents:'),
   agentBadges.length?agentBadges.map(({number,alias,icon})=>h('span',{key:number,style:{display:'inline-flex',gap:4,alignItems:'center',whiteSpace:'nowrap'}},
    agentBadgesView([number],t),h('span',{'aria-hidden':true,style:{fontSize:15}},agentSymbols[icon]??'🤖'),
    agentNames[ru?'ru':'en'][alias]??(ru?'Агент':'Agent'))):String(runningSubagents));
 }
 function goalInfo(goal,t,compact=false){
   if(!goal||goal.phase==='complete')return '';
   const ru=t===labels.ru,cap=goal.maxGoalRounds,used=goal.roundsStarted;
   const left=Number.isSafeInteger(cap)&&cap>0&&Number.isSafeInteger(used)&&used>=0?Math.max(0,cap-used):null;
   const blocked=goal.phase==='blocked';
   const state=blocked?(left===0?(ru?'Лимит раундов исчерпан':'Round limit reached'):t.goalStopped):
     goal.phase==='paused'?t.goalPaused:goal.activation==='disarmed'?t.goalInactive:'';
   const reason=blocked&&!compact&&left!==0?goal.reason:null;
   return [compact?'':state,reason,left!==null?(ru?'Осталось раундов ':'Rounds left ')+left+' / '+cap:null].filter(Boolean).join(' · ');
  }
 function singleAgentInfo(chain,sessionId,t){
   const selection=chain?.current?.selection;
   if(!sessionId||selection?.mode!=='single')return null;
   // Stable within this chat, including page reloads. No personal data in the label.
   let seed=2166136261;
   for(const char of sessionId)seed=Math.imul(seed^char.charCodeAt(0),16777619)>>>0;
   const ru=t===labels.ru,names=(ru?'Ирис Маяк Пиксель Кедр Вега Искра Туман Орион Мята Кварц Луна Марс Киви Волна Ветер Сапфир Байкал Зенит':'Iris Beacon Pixel Cedar Vega Spark Mist Orion Mint Quartz Luna Mars Kiwi Wave Breeze Sapphire Baikal Zenith').split(' ');
   const name=names[seed%names.length],icon=agentSymbols[(seed>>>8)%agentSymbols.length];
   const model=selection.single?.model?briefRouteText(selection.single,catalogModels(chain.catalog,t),t):'';
   return {name,icon,model,label:(ru?'Работает 1 агент':'1 agent working')+' · '+icon+' '+name};
  }
  function singleAgentLabel(info){
   return h('span',{'data-single-agent':true,style:{display:'inline-flex',gap:7,alignItems:'center',flexWrap:'wrap',fontSize:12,minWidth:0}},
    h('span',{'aria-hidden':true,style:{width:8,height:8,background:'#158353',borderRadius:'50%',flexShrink:0}}),
    h('span',{style:{fontWeight:600,whiteSpace:'nowrap'}},info.label),
    info.model?h('span',{style:{opacity:.8,overflowWrap:'anywhere'}},info.model):null);
  }
 function formatTaskTime(seconds,ru){
  let remaining=Math.max(0,Math.floor(seconds));
  const sizes=[604800,86400,3600,60,1];
  const labels=ru?['нед.','д','ч','мин','с']:['wk','d','h','min','s'];
  const values=sizes.map(size=>{
   const value=Math.floor(remaining/size);
   remaining%=size;
   return value;
  });
  const start=values.findIndex(value=>value>0);
  if(start<0)return '0 '+labels[4];
  return values.slice(start,start+(start<2?3:2))
   .map((value,index)=>value?value+' '+labels[start+index]:null).filter(Boolean).join(' ');
 }
 function taskClock(totalTime,ru,{compact=false,style}={}){
  if(totalTime==null)return null;
  const label=ru?'С начала задачи':'Since task start';
  const exact=duration(totalTime);
  const scope=ru?'С первого запроса в чате, включая паузы между ходами':'From the first request in this chat, including pauses between turns';
  const title=scope+' · '+exact;
  return h('span',{'data-task-total-time':true,'data-task-time-exact':exact,title,style:{fontSize:12,whiteSpace:'nowrap',fontVariantNumeric:'tabular-nums',...style}},
   h('span',{className:compact?'task-clock-label':undefined},label+' · '),formatTaskTime(totalTime,ru));
 }
 function foldedClockLine(totalTime,ru){
  return totalTime==null?null:h('div',{style:{padding:'3px 6px'}},taskClock(totalTime,ru));
 }
 function foldedPanel(props,expand){
  const {t}=props,ru=t===labels.ru;
  const info=overallAcceptance(props);
  const busy=props.running||props.runningSubagents>0;
  const activity=info?.percent===null?(ru?'Работа продолжается':'Work continues'):
    props.running&&props.chain?.current?.selection?.mode==='chain'?(ru?'Ведущий работает':'Lead working'):(ru?'В работе':'Working');
  const action=ru?'Развернуть EasyTask':'Expand EasyTask';
  const goal=goalInfo(props.goal,t);
  const focused=props.value?.stages?.filter(s=>props.activeStageIds?.includes(s.id)||props.backgroundStages?.[s.id]>0)??[];
  const sub=focused.length===1?stageSubstepLine(focused[0],props.value.stages,t):null;
  const expanded=props.delta?.added>0?(ru?'Добавлено ':'Added ')+props.delta.added+(ru?' · принято новых ':' · newly accepted ')+props.delta.accepted:null;
  const detailLine=[sub,expanded].filter(Boolean).join(' · ');
  const milestone=detailLine?h('div',{'data-task-milestone':true,style:{fontSize:12,padding:'2px 6px',overflowWrap:'anywhere'}},detailLine):null;
   const idle=props.offline?(ru?'Нет связи с панелью':'Panel offline'):goal;
    if(!busy)return h(React.Fragment,null,
     idle?h('div',{role:'status',style:{fontSize:12,padding:'3px 6px',overflowWrap:'anywhere'}},idle):null,
     foldedClockLine(props.totalTime,ru));
  if(props.modePending&&props.running&&!props.runningSubagents)return h(React.Fragment,null,
   h('div',{style:{fontSize:12,padding:'3px 6px'}},activity),foldedClockLine(props.totalTime,ru));
   if(props.solo&&props.running&&!props.runningSubagents){
    const person=props.solo;
    return h('section',{className:'easytask-folded','aria-label':t.panel,'data-task-folded':true},
     h('style',null,foldedCss),
     h('button',{type:'button',title:action,'aria-expanded':false,onClick:expand,
      'aria-label':[action,person.label,person.model,props.totalTime==null?null:formatTaskTime(props.totalTime,ru),goal].filter(Boolean).join(' · '),
      style:{flexWrap:'wrap',rowGap:4,textAlign:'left'}},
      singleAgentLabel(person),
      goal?h('span',{style:{fontSize:12}},goal):null,
      taskClock(props.totalTime,ru,{compact:true,style:{marginInlineStart:'auto'}})),milestone);
   }
   const detail=info?(props.goal?.global?(ru?'Текущая сводка · принято ':'Current report · accepted '):(ru?'План · принято ':'Plan · accepted '))+info.accepted+' / '+info.total:
   (ru?'Готовность пока неизвестна':'Progress currently unknown');
  return h('section',{className:'easytask-folded','aria-label':t.panel,'data-task-folded':true},
   h('style',null,foldedCss),
   h('button',{type:'button',title:[action,detail,goal].filter(Boolean).join(' · '),'aria-label':action+' · '+detail+(busy?' · '+activity:''),'aria-expanded':false,onClick:expand},
    busy?h('span',{'data-folded-running':true,style:{display:'inline-flex',alignItems:'center',gap:7,whiteSpace:'nowrap',fontSize:12,fontWeight:500}},
     h('span',{'data-busy-dot':true,'aria-hidden':true}),activity):null,
    goal?h('span',{className:'task-clock-label',style:{fontSize:12,maxWidth:'24%',overflow:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis'}},goal):null,
    taskClock(props.totalTime,ru,{compact:true}),
    h('span',{role:'progressbar','aria-label':detail,'aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':info?.percent??undefined},
     info?.percent!=null?h('span',{style:{width:info.percent+'%',background:'#3978dc'}}):h('span',{'data-moving':true})),
    info?.percent!=null?h('span',{style:{fontSize:12,fontWeight:600,fontVariantNumeric:'tabular-nums'}},info.percent+'%'):null),milestone,foldedAgents(props));
 }
 function safeChatStatus(read,id){
    try{return read?.(id);}catch{return undefined;}
   }
   function initialLoader(t){
   const caption=t===labels.ru?'Идет загрузка панели':'Loading panel';
   return h('section',{'data-easytask-loading':true,role:'status','aria-live':'polite','aria-busy':true,
    style:{boxSizing:'border-box',width:'calc(100% - 2 * var(--dsh-composer-side-clearance,16px))',maxWidth:'var(--dsh-composer-card-max-width,952px)',margin:'6px auto',padding:'12px 16px',border:'1px solid #8884',borderRadius:12,background:'color-mix(in srgb,currentColor 3%,transparent)',color:'inherit',textAlign:'center'}},
    h('style',null,'@keyframes easytask-load{from{transform:translateX(-100%)}to{transform:translateX(310%)}}[data-easytask-loading] i{display:block;width:33%;height:100%;border-radius:8px;background:linear-gradient(90deg,transparent,#3978f5,transparent);animation:easytask-load 1.45s ease-in-out infinite}@media(prefers-reduced-motion:reduce){[data-easytask-loading] i{animation:none;margin:auto}}'),
    h('div',{style:{fontSize:18,fontWeight:600,lineHeight:1.35,marginBottom:9}},caption),
    h('div',{'aria-hidden':true,style:{height:6,overflow:'hidden',borderRadius:8,background:'color-mix(in srgb,currentColor 12%,transparent)'}},h('i',null)));
  }
  function TaskPanel({sessionId,api,chainApi,getChatStatus,inputActions,input:zoneInput,getWorkspaceTitle,getReportChats,getCurrentModel}){
  const [data,setData]=useState(null),[error,setError]=useState(false),[busy,setBusy]=useState(false),[dialog,setDialog]=useState(''),[notice,setNotice]=useState(''),[chainState,setChainState]=useState(null),[chainError,setChainError]=useState(''),[,tick]=useState(0);
  const [stageChain,setStageChain]=useState(null);
  const [stageNotices,setStageNotices]=useState(readStageNotices),[stageNotice,setStageNotice]=useState(null);
  const [goalNotices,setGoalNotices]=useState(readGoalNotices),[goalNotice,setGoalNotice]=useState(null);
  const [proposal,setProposal]=useState(null);
  const lastBrief=useRef(null);
  const briefDraft=useRef(null);
  const stageNoticeEnabled=useRef(stageNotices);
  const goalNoticeEnabled=useRef(goalNotices);
  goalNoticeEnabled.current=goalNotices;
  const updateStageNotices=enabled=>{
   stageNoticeEnabled.current=enabled;
   setStageNotices(enabled);
   if(!enabled){setStageNotice(null);clearStageUnread();}
  };
  const saveStageNotices=enabled=>{
   updateStageNotices(enabled);
   try{window.localStorage.setItem(stageNoticeKey,enabled?'on':'off');window.dispatchEvent(new Event(stageNoticeKey));}
   catch{/* Keep the current tab's preference if storage is unavailable. */}
  };
  useEffect(()=>watchStageNoticePreference(updateStageNotices),[]);
  const saveGoalNotices=enabled=>{
   goalNoticeEnabled.current=enabled;
   setGoalNotices(enabled);
   if(enabled)void goalBell(false);
   else setGoalNotice(null);
   try{window.localStorage.setItem(goalNoticeKey,enabled?'on':'off');}catch{/* Storage may be disabled. */}
  };
  const generation=useRef(0),sequence=useRef(0),anchor=useRef(0),refresh=useRef(null),inFlight=useRef(false),retry=useRef(null),draft=useRef(null);
  useEffect(()=>{
   const gen=++generation.current;let closed=false,timer;const controllers=new Set();setData(null);setError(false);setDialog('');setExplanation(null);setOpenGlobalSession(null);setBusy(false);inFlight.current=false;retry.current=null;setNotice('');setStageNotice(null);setGoalNotice(null);
   const observeSetup=observeSetupWork(),planDelta=observePlanDelta(),remember=activityLog(sessionId);
   const observeStages=observeStageTransitions((from,to)=>{
    const key='notice:stage:'+sessionId+':'+from.id;
    const accepted=stageText(from,from.title),next=stageText(to,to.title);
    markUnread(key);
    const sent=eventPreference('stage-desktop',false)&&desktopAlert(t.stageNoticeTitle,accepted+' · '+t.stageNoticeNext+' · '+next,key,getWorkspaceTitle?.(sessionId));
    setStageNotice(sent?null:{sessionId,key,from:accepted,to:next});
   });
   const observeGoal=observeGoalStop((key,goal)=>{
    if(!goalNoticeEnabled.current)return;
    markNoticeUnread('goal:'+goal.id);
    const sent=notifyGoalStop(labels[window.__easyTaskLanguage]??t,key,goal,getWorkspaceTitle?.(sessionId));
    setGoalNotice(sent?null:{sessionId,key,goal});
   });
   const load=async()=>{if(!sessionId)return;const seq=++sequence.current,ac=new AbortController();controllers.add(ac);
     let deadline;
     try{
      const timeout=new Promise((_,reject)=>{deadline=setTimeout(()=>{ac.abort();reject(Error('snapshot timeout'));},20000);});
      const r=await Promise.race([api('snapshot',{sessionId},ac.signal),timeout]);if(closed||gen!==generation.current||seq!==sequence.current)return;if(!r.ok||r.value?.sessionId!==sessionId)throw Error();anchor.current=performance.now();setData({...r.value,activityHistory:remember({...r.value,waiting:!!safeChatStatus(getChatStatus,sessionId)?.pendingInteraction}),delta:planDelta(r.value.stagesVisible===false?null:r.value.progress),setupWarning:observeSetup(r.value.stagesVisible===false?null:r.value.progress,r.value)});setError(false);
    const stageAlerts=readStageNotices(stageNoticeEnabled.current);
    if(stageAlerts!==stageNoticeEnabled.current)updateStageNotices(stageAlerts);
    observeStages(stageAlerts&&r.value?.stagesVisible!==false?r.value?.progress:null);
    observeGoal(r.value?.goal);
   }catch{if(!closed&&gen===generation.current&&seq===sequence.current)setError(true);}finally{clearTimeout(deadline);controllers.delete(ac);}};
   const poll=async()=>{await load();if(!closed)timer=setTimeout(poll,5000);};refresh.current=load;void poll();const clock=setInterval(()=>tick(x=>x+1),1000);
   return()=>{closed=true;++generation.current;clearTimeout(timer);clearInterval(clock);for(const c of controllers)c.abort();refresh.current=null;};
  },[sessionId]);
  useEffect(()=>{setProposal(null);lastBrief.current=null;},[sessionId]);
  const age=performance.now()-anchor.current,fresh=!!sessionId&&data?.sessionId===sessionId&&!error&&age<=15000;
   const firstSnapshot=!!sessionId&&data?.sessionId!==sessionId;
   const [delayed,setDelayed]=useState(null);
   useEffect(()=>{
    setDelayed(null);
    if(!firstSnapshot)return;
    const timeout=setTimeout(()=>setDelayed(sessionId),5000);
    return ()=>clearTimeout(timeout);
   },[sessionId,firstSnapshot]);
   let liveStatus;
   if(sessionId)liveStatus=safeChatStatus(getChatStatus,sessionId);
   const working=liveStatus?.running===true,waiting=!!liveStatus?.pendingInteraction;
  const lang=language(fresh?data.preferences?.language:'auto'),t=labels[lang],prefs=fresh?data.preferences:{showProgress:true,showBudget:true,showTiming:true,appearance:'balanced'},mode=appearance(prefs.appearance);
  useEffect(()=>{
   if(!goalNotices)return;
   const unlock=()=>{void goalBell(false);};
   window.addEventListener('pointerdown',unlock,{once:true,capture:true});
   window.addEventListener('keydown',unlock,{once:true,capture:true});
   return()=>{window.removeEventListener('pointerdown',unlock,true);window.removeEventListener('keydown',unlock,true);};
  },[goalNotices]);
  useEffect(()=>{
   if(!fresh)return;
   window.__easyTaskLanguage=lang;
   window.dispatchEvent(new Event('easytask-language'));
  },[fresh,lang]);
  const b=fresh?data.budget:null;
  const remaining=b?.remainingSeconds==null?null:Math.max(0,b.remainingSeconds-(b.paused?0:age/1000));
  const reserve=timeReserve(remaining,b?.paused===true,t);
  const budgetAction=async(action,details)=>{
   const permitted=action==='reset'?(b?.canReset??b?.canGrant):action==='adjust'?b?.canAdjust:action==='defer'?b?.canDefer:action==='cancelDeferred'?b?.canCancelDeferred:false;
   if(!fresh||!permitted||!b?.actions?.[action]||inFlight.current)return;
   const gen=generation.current,adapterId=prefs.budgetAdapterId;
   const detailText=action==='adjust'?'\n'+t.hours+': '+details.budgetSeconds/3600+'\n'+t.limitCycles+': '+details.maxCycles:action==='defer'?'\n'+t.extraHours+': '+details.seconds/3600+'\n'+t.extraCycles+': '+details.cycles:'';
   if(!window.confirm(local(b.actions[action].confirmation,lang,t.confirm)+detailText))return;
   if(gen!==generation.current)return;
   const fingerprint=JSON.stringify([sessionId,adapterId,action,details]);
   const prior=retry.current;
   let payload;try{payload=prior?.fingerprint===fingerprint?prior.payload:{sessionId,adapterId,action,confirmed:true,requestId:uuid(),revision:b.revision,...action==='adjust'?{limits:details}:action==='defer'?{additions:{seconds:details.seconds,cycles:details.cycles},resumeAfter:details.resumeAfter}:action==='cancelDeferred'?{pendingId:details.pendingId}:{}};}catch{setNotice(t.failed);return;}
   inFlight.current=true;setBusy(true);setNotice('');setDialog('');retry.current={fingerprint,payload};
   try{const r=await api('budget',payload);if(gen!==generation.current)return;if(!r.ok){if(!(r.error?.details?.outcome==='unknown'&&r.error?.details?.preserveRequestId===true))retry.current=null;throw Error();}retry.current=null;}
   catch{if(gen===generation.current)setNotice(t.failed);}
   finally{if(gen===generation.current){inFlight.current=false;setBusy(false);await refresh.current?.();}}
  };
  const insert=(text,span=draft.current)=>{if(!span||!inputActions?.insertText(text,span))return false;inputActions.persistDraft();return true;};
  const isSlashDraft=text=>/^\s*\/(?:\s*$|[A-Za-z0-9_-]+(?=\s|$))/u.test(text);
  const briefCanSubmit=typeof inputActions?.submit==='function'&&zoneInput?.phase==='plain'&&!isSlashDraft(zoneInput?.draft??'');
  const explain=async id=>{
   const request={sessionId,id,span:inputActions?.captureInsertion()};
   setExplanation(request);setDialog('explain');
   let response;
   const ac=new AbortController(),timeout=setTimeout(()=>ac.abort(),70000);
   try{response=await api('explain',{sessionId,id,lang},ac.signal);}catch{if(ac.signal.aborted)response={error:{code:'timeout'}};}finally{clearTimeout(timeout);}
   setExplanation(old=>old!==request?old:{...request,...(response?.ok?{value:response.value}:{error:response?.error?.code||'failed'})});
  };
  const prepareBrief=()=>{
   const original=zoneInput?.draft??'';
   const captured=inputActions?.captureInsertion();
   const span=zoneInput?.draftRev===undefined||zoneInput.draftRev===captured?.draftRev?captured:null;
   const quotes=/(^|\n)>[ \t]/u.test(original);
   const replace=zoneInput?.phase==='plain'&&!isSlashDraft(original)&&!zoneInput?.occurrences?.length&&!quotes;
   const saved=lastBrief.current;
   const initial=replace&&original.trim()
    ?saved?.sessionId===sessionId&&saved?.text===original?saved.task:prefillBrief(original,getWorkspaceTitle?.(sessionId),lang)
    :undefined;
   briefDraft.current={span:span&&(replace?{...span,start:0,end:original.length}:{...span,start:span.end}),replace,original,initial};
   return openAgentSettings('brief');
  };
  const onReview=()=>{draft.current=inputActions?.captureInsertion();const message=!hasProgress?(lang==='ru'
   ?'Прочитай get_task_progress в корневом чате. Сверь исходную задачу и план. Запиши все подтверждённые этапы через report_task_progress. Для первой записи expectedRevision: null, иначе используй точную ревизию. В scopeSource и evidence укажи относительные пути к существующим файлам проекта (.md, .txt, .json, .log), без ссылок и номеров строк. Если оснований нет, evidence: []. Отметь текущий этап через mark_task_stage, если он известен. Не меняй цель и бюджет.'
   :'Read get_task_progress in the root chat. Reconcile the task and plan and save all confirmed stages via report_task_progress. Use expectedRevision: null for the first report, otherwise the exact revision. Use existing project-relative files (.md, .txt, .json, .log) for scopeSource and evidence, without links or line numbers. Use evidence: [] if none. Call mark_task_stage for known current work. Keep the goal and budget unchanged.')
   :lang==='ru'?'В каждом рабочем запросе по согласованному плану сначала прочитай get_task_progress и сверь следующий шаг с планом. До начала работы вызови mark_task_stage с подтверждёнными ID текущих этапов. При смене этапа обнови отметку. Поле stageEstimates необязательно: передай [{stageId, percent}] (целое 0–99) только если можешь объяснить оценку по выполненным проверяемым подпунктам. Иначе оставь только ID. В ходе работы и перед ответом при изменении статусов или оснований вызови report_task_progress с точной ревизией и полным списком этапов; сохрани остальные статусы и укажи evidence для каждого этапа ([] при отсутствии). После записи отметь этап заново, если работа продолжается. Приёмку подтверждай по её критериям. Для обычного вопроса без работы по плану пропусти эти действия. Не меняй план без согласования, не меняй бюджет и не запускай проверки только ради панели.':'Read get_task_progress and the agreed plan. Use mark_task_stage with confirmed IDs before work and when the active stages change. Include stageEstimates as [{stageId, percent}] (integer 0–99) only when supported by completed verifiable substeps. If stage status or evidence changed, submit every stage with the exact revision to report_task_progress. Include evidence for every stage, using [] when there is none. Refresh the active stage mark after a successful report if work is continuing. Do not change the budget or run checks solely for the panel. Then continue the main task.';
   const globalReview=fresh&&data.goal?.global?(lang==='ru'
    ?'Сначала сверь исходный глобальный план и get_task_progress.globalPlan. При отсутствии отдельной записи сохрани её через report_task_progress с planLevel=global, expectedRevision=null и исходным файлом плана. Используй имеющиеся подтверждения. Сохрани текущую рабочую сводку.'
    :'First check the original global plan and get_task_progress.globalPlan. If no separate report exists, save it using report_task_progress with planLevel=global, expectedRevision=null and the original plan file. Use existing evidence and keep the current task report.'):null;
   setNotice(insert([globalReview,message].filter(Boolean).join('\n\n'))?t.draftReady:t.draftChanged);
  };
  const timeBlock=prefs.showBudget&&b&&b.disabledReason!=='unbound'?h('div',{className:'task-panel-time-block'},h('div',{className:'task-panel-resources'},h('strong',{className:'task-panel-time-value',style:{color:'var(--task-panel-time-color)'}},b.available?duration(remaining):t.budgetUnknown),b.available?h('strong',{className:'task-panel-time-value'},t.cycles+': '+(b.cyclesUsed??'—')+' / '+(b.maxCycles??'—')):null),b.available&&b.budgetSeconds>0&&remaining!==null?h('div',{style:{marginTop:8}},h('div',{style:{fontSize:11,color:'var(--task-panel-time-color)'}},Math.round(Math.max(0,Math.min(100,100*remaining/b.budgetSeconds)))+'%'),h('div',{'aria-label':reserve.label,className:'task-panel-meter'},h('div',{style:{height:'100%',borderRadius:4,background:'var(--task-panel-time-color)',width:Math.max(0,Math.min(100,100*remaining/b.budgetSeconds))+'%'}}))):null):null;
  const timing=fresh&&!waiting?data.requestTiming:null;
  const waitClock=useRef(null);
  const pending=liveStatus?.pendingInteraction;
  const waitKey=waiting?stageFilterKey(sessionId,pending.key??pending.kind??'pending'):null;
  if(waitClock.current?.key!==waitKey){
   let since=Date.now();
   if(waitKey)try{
    const saved=JSON.parse(window.sessionStorage.getItem('easytask.wait')??'null');
    if(saved?.key===waitKey&&Number.isFinite(saved.since)&&saved.since<=since)since=saved.since;
   }catch{}
   waitClock.current={key:waitKey,since};
  }
  useEffect(()=>{
   try{
    if(waitKey)window.sessionStorage.setItem('easytask.wait',JSON.stringify(waitClock.current));
   }catch{}
  },[waitKey]);
  const waitNotice=waiting?h('div',{role:'status','data-task-waiting':true,style:{display:'flex',alignItems:'center',flexWrap:'wrap',gap:7,padding:'4px 6px',fontSize:13}},
   h('span',{'aria-hidden':true,style:{background:'#d97706',width:9,height:9,borderRadius:'50%'}}),
   h('strong',null,lang==='ru'?'Нужен ваш ответ':'Waiting for your input'),
   prefs.showTiming?h('span',{style:{fontVariantNumeric:'tabular-nums'},title:lang==='ru'?'С момента обнаружения вопроса в этой вкладке':'Since first observed in this tab'},duration((Date.now()-waitClock.current.since)/1000)):null,
   h('span',{style:{fontSize:12,opacity:.8}},lang==='ru'?'Ответьте в чате':'Reply in chat')):null;
  const offline=!!sessionId&&data?.sessionId===sessionId&&!fresh;
   const lastPlan=offline&&data.stagesVisible!==false&&data.preferences?.showProgress!==false&&data.progress?.available;
   const taskStarted=fresh&&(data.taskStarted??Boolean(data.progress?.available||b?.available||timing?.running||timing?.state==='finished'||timing?.state==='interrupted'));
  const canReview=lastPlan||prefs.showProgress&&taskStarted&&data.stagesVisible!==false;
  const hasProgress=canReview&&data.progress?.available===true;
  const globalReport=fresh&&prefs.showProgress&&data.stagesVisible!==false&&data.globalPlan?.available?data.globalPlan:null;
  useEffect(()=>{
   if(!sessionId||typeof chainApi!=='function')return;
   const controller=new AbortController();
   void (async()=>{
    try{
     const reply=await chainApi('state',{sessionId},controller.signal);
     if(!controller.signal.aborted)setStageChain({sessionId,value:reply?.ok?reply.value:null});
    }catch{if(!controller.signal.aborted)setStageChain({sessionId,value:null});}
   })();
   return()=>controller.abort();
  },[sessionId,hasProgress,timing?.turnStartSeq]);
  const runningSubagents=fresh?data.runningSubagents:0;
  const [filterChoice,setFilterChoice]=useState(null);
  const scope=fresh?data?.progress?.scopeSource:undefined;
  const filterKey=stageFilterKey(sessionId,scope);
  const pendingKey=stageFilterKey(sessionId,null);
  const pendingFilter=!!scope&&filterChoice?.key===pendingKey;
  const selectedFilter=filterChoice?.key===filterKey||pendingFilter?filterChoice:
   readStageFilter(filterKey)??(scope?readStageFilter(pendingKey):null);
  const stageFilter=selectedFilter?.value??'all',stageLevel=selectedFilter?.level??'all';
  const saveFilter=(level,value)=>{
   storeStageFilter(filterKey,level,value);
   setFilterChoice({key:filterKey,level,value});
  };
  useEffect(()=>{
   if(!scope||!filterKey)return;
   const pending=readStageFilter(pendingKey);
   if(pendingFilter||pending&&!readStageFilter(filterKey))saveFilter(stageLevel,stageFilter);
   if(pending)storeStageFilter(pendingKey,'all','all');
  },[filterKey,pendingKey,pendingFilter]);
  const onLevel=level=>saveFilter(level,stageFilter);
  const onStageFilter=value=>saveFilter(stageLevel,value);
  const onResetFilters=()=>saveFilter('all','all');
  const onRefocus=()=>{
    const prompt=lang==='ru'?'Вернись к проверке исходной задачи. Назови результат, который надо проверить. Если уже можно проверить, прекрати расширять стенд и тестовые скрипты. Иначе выбери минимальный безопасный вариант. Сохрани обязательные тесты, согласованные границы и режим задачи. Передай это субагентам. Если проверка недоступна, укажи причину и продолжай независимые пункты.':'Return to testing the requested outcome. Stop extending fixtures once testing is possible. Otherwise use the simplest safe check. Preserve mandatory tests, permissions and task mode. Apply this to subagents. If blocked, explain why and continue independent work.';
    const span=inputActions?.captureInsertion();
    const original=zoneInput?.draft??'';
    if(original.includes(prompt))return setNotice(t.draftReady);
    if(!span||isSlashDraft(original)||zoneInput?.draftRev!==undefined&&zoneInput.draftRev!==span.draftRev)return setNotice(t.draftChanged);
    const end=original.length;
    setNotice(insert((original.trim()?'\n\n':'')+prompt,{...span,start:end,end})?t.draftReady:t.draftChanged);
   };
  const executionState=stageChain?.sessionId===sessionId?stageChain?.value:null;
   const solo=timing?.running&&!runningSubagents?singleAgentInfo(executionState,sessionId,t):null;
   const progressProps={value:data?.progress,t,solo,separateGlobal:!!(globalReport||fresh&&data.goal?.global),modePending:typeof chainApi==='function'&&stageChain?.sessionId!==sessionId,offline,activityHistory:data?.sessionId===sessionId?data?.activityHistory:null,idle:!timing?.running&&!runningSubagents,onRefocus:inputActions?onRefocus:null,assignmentHint:fresh&&!waiting?data.assignmentHint:null,goal:fresh?data.goal:null,delta:data?.delta,stageLevel,onLevel,stageFilter,onStageFilter,onResetFilters,setupWarning:data?.setupWarning,showPercent:prefs.showPercent!==false,running:timing?.running===true,activeStageIds:fresh&&!waiting?data.activeStages:undefined,activeStageEstimates:fresh?data.activeStageEstimates:undefined,backgroundStages:fresh?data.backgroundStages:undefined,agentBadges:fresh?data.agentBadges:undefined,backgroundAssignments:fresh?data.backgroundAssignments:undefined,branchStages:fresh?data.branchStages:undefined,runningSubagents,unmarkedSubagents:fresh?data.unmarkedSubagents:undefined,chain:executionState};
  const readinessView=hasProgress?(mode==='compact'?h('details',{className:'task-panel-readiness'},h('summary',{style:{cursor:'pointer'}},t.progress),h(Progress,progressProps)):h('div',{className:'task-panel-readiness'},h(Progress,{...progressProps,expandedDetails:mode==='detailed'}))):null;
  const requestTime=timing?.elapsedSeconds==null?null:timing.elapsedSeconds+(timing.running?age/1000:0);
  const taskBusy=timing?.running||runningSubagents>0;
  const totalTime=prefs.showTiming&&fresh&&Number.isFinite(data.taskSeconds)?data.taskSeconds+(taskBusy?age/1000:0):null;
  const agentsOnly=runningSubagents>0&&!timing?.running;
  const agentTime=Number.isFinite(data?.agentSeconds)?duration(data.agentSeconds+age/1000):null;
  const elapsed=prefs.showTiming&&agentsOnly&&agentTime?h('span',{style:{fontVariantNumeric:'tabular-nums'}},
   t.backgroundWork+' · '+agentTime):
   prefs.showTiming&&b?.disabledReason==='unbound'&&requestTime!==null?h('span',null,(timing.running?t.request:t.lastRequest)+' · '+duration(requestTime)):null;
  const updatedAt=hasProgress?data.progress.updatedAt:null;
  const updatedDate=typeof updatedAt==='string'||typeof updatedAt==='number'?new Date(updatedAt):null;
  const timestamp=updatedDate&&Number.isFinite(updatedDate.getTime())?h('time',{dateTime:updatedDate.toISOString(),style:{fontSize:12,opacity:.75,textAlign:'right',overflowWrap:'anywhere'}},(data.progress.basis==='historical'?t.historical:t.updated)+' · '+updatedDate.toLocaleString()):null;
  const brand=h('span',{style:{fontSize:13,fontWeight:500,whiteSpace:'nowrap'},title:t.panel},'EasyTask',
   lang==='ru'?h('span',{className:'task-subtitle'},' — Лёгкая задача'):null);
  const releaseMeta=h('div',{className:'task-panel-release-meta',style:{marginInlineStart:'auto',display:'flex',alignItems:'baseline',justifyContent:'flex-end',flexWrap:'wrap',gap:'4px 10px',minWidth:0}},timestamp,!hasProgress?brand:null,
   h('span',{'data-task-panel-version':true,title:t.panelVersion,style:{fontSize:11,opacity:.72,whiteSpace:'nowrap',fontVariantNumeric:'tabular-nums'}},'v'+panelVersion));
  const backgroundCount=runningSubagents&&!hasProgress?h('span',null,t.backgroundWork+' · '+runningSubagents):null;
  const goalLine=fresh?goalInfo(data.goal,t,hasProgress&&mode!=='compact'):'';
   const header=h('div',{className:'task-panel-header',style:{display:'flex',alignItems:'baseline',flexWrap:'wrap',gap:'4px 12px'}},solo?singleAgentLabel(solo):null,elapsed,backgroundCount,goalLine?h('span',{style:{fontSize:12,overflowWrap:'anywhere'}},goalLine):null,releaseMeta);
  const scopeSummary=planScopeSummary({
   globalReport,working:hasProgress?data.progress:null,
   globalGoal:fresh&&data.goal?.global, savedOnly:fresh&&data.savedOnly,t,
  });
  const externalAction=fresh&&!waiting&&!working&&!taskBusy?data.nextExternalAction:null;
  const taskTimeLine=totalTime==null?null:h('div',{style:{opacity:.82}},taskClock(totalTime,lang==='ru'));
  const main=solo||goalLine||elapsed||taskTimeLine||backgroundCount||timeBlock||readinessView||scopeSummary
   ?h('div',{className:'task-panel-stack'},taskTimeLine?h('div',{style:{display:'grid',gap:4}},header,taskTimeLine):header,timeBlock,scopeSummary,readinessView)
   :null;
  const openAgentSettings=async dialog=>{const gen=generation.current,openedSession=sessionId;setChainError('');setChainState(null);setDialog(dialog);if(typeof chainApi!=='function'){setChainError(t.capabilityMissing);return;}try{const r=await chainApi('state',{sessionId:sessionId??undefined});if(gen!==generation.current||openedSession!==sessionId)return;if(!r?.ok)throw Error();setChainState(r.value);}catch{if(gen===generation.current&&openedSession===sessionId)setChainError(t.agentLoadFailed);}};
  const settingsNavigation=h(SettingsPages,{t,page:dialog,onSelect:page=>page==='agents'?openAgentSettings(page):setDialog(page)});
  const moreRef=useRef(null);
  const moreLabel=lang==='ru'?'Меню задачи':'Task menu';
  const foldLabel=lang==='ru'?'Свернуть EasyTask':'Collapse EasyTask';
  const foldKey=sessionId?'easytask.folded.'+stageFilterKey(sessionId,null):null;
  const [foldChoice,setFoldChoice]=useState(null);
  const [explanation,setExplanation]=useState(null);
  const [openGlobalSession,setOpenGlobalSession]=useState(null);
  const globalTrigger=useRef(null);
  const globalOpen=openGlobalSession===sessionId&&!!globalReport;
  const globalDock=globalPlanDock({report:globalReport,t,regionId:stageFilterKey(sessionId,'global-drawer'),
   open:globalOpen,trigger:globalTrigger,onToggle:()=>setOpenGlobalSession(globalOpen?null:sessionId),
   onClose:()=>setOpenGlobalSession(null),onDetails:()=>setDialog('global-plan')});
  const defaultFoldKey='easytask.folded.default';
   const fallbackFold=eventPreference(defaultFoldKey,foldChoice?.folded??false);
   const folded=foldChoice?.key===foldKey?foldChoice.folded:
    foldKey?eventPreference(foldKey,fallbackFold):fallbackFold;
   useEffect(()=>{
    if(!foldKey)return;
    try{
     const storage=window.localStorage,key='task-panel.'+foldKey,base='task-panel.'+defaultFoldKey;
     // Keep an existing chat independent of later changes to the default.
     const saved=storage.getItem(key);
     if(saved==null)storage.setItem(key,folded?'on':'off');
     else if(saved==='on'&&storage.getItem(base)==null)storage.setItem(base,'on');
    }catch{/* Browser storage is optional. */}
   },[foldKey]);
   const changeFold=value=>{
    setFoldChoice({key:foldKey,folded:value});
    try{
     window.localStorage.setItem('task-panel.'+defaultFoldKey,value?'on':'off');
     if(foldKey)window.localStorage.setItem('task-panel.'+foldKey,value?'on':'off');
    }catch{/* Keep the in-memory choice when storage is disabled. */}
   };
   const toggleMenu=event=>{
   const popup=moreRef.current;
   if(popup.matches(':popover-open')){popup.hidePopover();return;}
   const anchor=event.currentTarget.getBoundingClientRect();
   popup.showPopover({source:event.currentTarget});
   const above=anchor.top-8,below=window.innerHeight-anchor.bottom-8;
   popup.style.maxHeight=Math.max(48,Math.max(above,below)-8)+'px';
   popup.style.left=Math.max(8,Math.min(anchor.right-popup.offsetWidth,window.innerWidth-popup.offsetWidth-8))+'px';
   popup.style.top=(above>=below?Math.max(8,above-popup.offsetHeight):anchor.bottom+8)+'px';
   popup.querySelector('button:enabled')?.focus();
  };
  const helpButton=actionButton('help',t.help,t.help,{'aria-haspopup':'dialog',onClick:()=>setDialog('help')});
  const openIssue=task=>{
   setProposal(issueDraft(task,lang,t,{mode,showPercent:prefs.showPercent!==false,progress:fresh?data.progress:null}));
   setDialog('issue');
  };
  if(firstSnapshot&&!working&&!waiting&&!error&&delayed!==sessionId)return initialLoader(t);
   const earlyStatus=firstSnapshot&&!waiting&&(working||!error)?h('div',{role:'status',style:{fontSize:13,padding:'3px 4px 7px',display:'flex',alignItems:'center',gap:7}},
    working&&!waiting?h('span',{'aria-hidden':true,style:{width:8,height:8,background:'#158353',borderRadius:'50%'}}):null,
    working?
     (lang==='ru'?'Задача выполняется':'Task in progress'):(lang==='ru'?'Сводка пока недоступна. Повторим запрос автоматически.':'Summary unavailable. Retrying automatically.')):null;
   const compactSummary=folded?foldedPanel({...progressProps,totalTime,showFoldedAgents:prefs.showFoldedAgents!==false,value:hasProgress?data.progress:null},()=>changeFold(false)):null;
   const toggleLabel=folded?(lang==='ru'?'Развернуть EasyTask':'Expand EasyTask'):foldLabel;
   const showStageButtons=prefs.showProgress&&(!fresh||data.stagesVisible!==false);
   const taskActions=h('div',{className:'task-panel-actions',style:main&&!folded?undefined:{marginTop:0}},
   actionGroup('work',t.actionGroups.work,
    actionButton('brief',t.brief,t.brief,{'data-short':lang==='ru'?'Задача':'Task',onClick:prepareBrief}),
    showStageButtons?actionButton('sync',t.syncButton,t.sync,{disabled:!canReview,onClick:onReview}):null,
    showStageButtons?actionButton('stages',t.detailsButton,t.details,{disabled:!canReview,'aria-haspopup':'dialog',onClick:()=>setDialog('details')}):null,
    sessionId?actionButton('explain',lang==='ru'?'Объяснить отчёт':'Explain report',lang==='ru'?'Выбрать отчёт для пояснения':'Choose a report to explain',{'aria-haspopup':'dialog',onClick:()=>setDialog('choose-report')}):null),
   main&&!folded?null:h('div',{className:'task-empty-brand',style:{display:'flex',alignItems:'baseline',gap:6,marginInlineStart:'auto',flexShrink:0}},
    folded?h('span',{style:{fontSize:12,opacity:.8}},'EasyTask · v'+panelVersion):releaseMeta),
    h('button',{type:'button',title:toggleLabel,'aria-label':toggleLabel,'aria-expanded':!folded,'data-task-fold':true,
     onClick:()=>changeFold(!folded)},foldArrow(folded)),
    h('button',{type:'button',className:'task-more','aria-haspopup':'true',title:moreLabel,'aria-label':moreLabel,onClick:toggleMenu},toolbarIcon('menu')),
    h('div',{ref:moreRef,popover:'auto',className:'task-more-list',role:'group','aria-label':moreLabel,
    onClick:event=>{if(event.target.closest('button'))event.currentTarget.hidePopover();}},
   prefs.showBudget&&(b?.actions?.reset||b?.actions?.adjust||b?.actions?.defer)
    ?actionGroup('budget',t.limitsMenu,actionButton('limits',t.limitsMenu,t.limitsMenu,{disabled:!fresh||busy,onClick:()=>setDialog('budget-menu')})):null,
   (hasProgress||sessionId)?actionGroup('progress',t.actionGroups.progress,
    hasProgress?actionButton('legend',t.legendButton,t.stageLegend,{'aria-haspopup':'dialog',onClick:()=>setDialog('legend')}):null,
    sessionId?actionButton('reports',t.reports,t.reports,{'aria-haspopup':'dialog',onClick:()=>setDialog('reports')}):null):null,
   actionGroup('tools',t.actionGroups.tools,
    actionButton('settings',t.settings,t.settings,{disabled:busy,onClick:()=>setDialog('settings')}),
    helpButton,actionButton('suggestion',t.suggestion,t.suggestion,{'aria-haspopup':'dialog',onClick:()=>openIssue(lastBrief.current?.sessionId===sessionId?lastBrief.current?.task:null)}))));
  const panel=h('section',{'data-task-panel':true,'data-task-folded':folded||undefined,'data-appearance':mode,'data-time-tone':reserve.kind,'aria-label':t.panel,style:{boxSizing:'border-box',width:'calc(100% - 2 * var(--dsh-composer-side-clearance,16px))',maxWidth:'var(--dsh-composer-card-max-width,952px)',margin:globalDock?'0 auto 6px':'6px auto',border:'1px solid #8884',borderRadius:12,background:'color-mix(in srgb,currentColor 3%,transparent)',font:'inherit',color:'inherit'}},
   h('style',null,'[data-task-panel]{--task-panel-time-color:light-dark(#475569,#cbd5e1);padding:10px 12px;font-size:13px}[data-task-panel][data-time-tone="healthy"]{--task-panel-time-color:light-dark(#15803d,#86efac)}[data-task-panel][data-time-tone="warning"]{--task-panel-time-color:light-dark(#a16207,#fde68a)}[data-task-panel][data-time-tone="critical"],[data-task-panel][data-time-tone="exhausted"]{--task-panel-time-color:light-dark(#b91c1c,#fca5a5)}[data-task-panel] .task-panel-stack{display:grid;gap:10px}[data-task-panel] .task-panel-time-block{min-width:0}[data-task-panel] .task-panel-resources{display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}[data-task-panel] .task-panel-time-value{font-size:18px;font-variant-numeric:tabular-nums}[data-task-panel] .task-panel-actions{display:flex;gap:8px;margin-top:10px;align-items:center;flex-wrap:wrap}[data-task-panel] .task-panel-readiness{min-width:0}[data-task-panel] .task-panel-meter{height:8px;border-radius:4px;margin-top:3px;background:#8883}[data-task-panel][data-appearance="compact"]{padding:6px 8px;font-size:12px}[data-task-panel][data-appearance="compact"] .task-panel-resources{gap:7px}[data-task-panel][data-appearance="compact"] .task-panel-meter{height:6px}@media(max-width:320px){[data-task-panel]{width:calc(100% - 12px);padding:6px}[data-task-panel] .task-panel-resources{display:grid;grid-template-columns:1fr}[data-task-panel] .task-panel-time-value{font-size:17px}}'),
   h('style',null,stageShineCss),
   h('style',null,taskActionsCss),
   waitNotice,waiting?(folded?(runningSubagents?compactSummary:foldedClockLine(totalTime,lang==='ru')):main):earlyStatus??(folded?compactSummary:main),
   folded?scopeSummary:null,
   folded&&hasProgress&&data.progress.scopeNeedsReview?h('div',{style:{fontSize:12,padding:'2px 6px'}},
    lang==='ru'?'Файл плана требует сверки':'Plan file needs review'):null,
   externalAction?h('div',{'data-task-external-action':true,style:{fontSize:12,display:'flex',flexWrap:'wrap',gap:'4px 10px',alignItems:'baseline',padding:'5px 6px',overflowWrap:'anywhere'}},
    h('span',null,h('strong',null,lang==='ru'?'Следующее внешнее действие':'Next external action'),' · ',externalAction.text),
    h('button',{type:'button',style:button,onClick:()=>setDialog('external-report')},lang==='ru'?'Открыть отчёт':'Open report')):null,
   h('div',{className:'task-panel-action-strip'},taskActions),
   stageChain?.sessionId===sessionId&&stageChain?.value?.unavailableDefault&&!stageChain.value.current?.managed?
    h('div',{role:'status',style:{marginTop:8}},lang==='ru'?'Модель или усилие из настроек недоступны. Для нового чата используется обычный режим Harness. ':'Saved model or effort unavailable. New chats use the native Harness mode. ',
     h('button',{type:'button',style:button,onClick:()=>openAgentSettings('agents')},t.agents)):null,
   stageNotices&&data?.stagesVisible!==false&&stageNotice?.sessionId===sessionId?h(StageNotice,{t,notice:stageNotice,onClose:()=>{clearUnread(stageNotice.key);setStageNotice(null);}}):null,
   goalNotices&&goalNotice&&goalNotice.sessionId===sessionId?h('div',{role:'status',style:{display:'flex',gap:10,alignItems:'center',padding:'8px 10px',marginTop:8,border:'1px solid #985400',borderRadius:8}},
    h('div',{style:{flex:1}},h('strong',null,t.goalNoticeTitle),h('div',null,t[goalNotice.key])),
    h('button',{type:'button',style:button,onClick:()=>setGoalNotice(null)},t.closeNotifications)):null,
   prefs.showBudget&&b?.deferred?h('div',{role:'status',style:{fontSize:12,marginTop:8,paddingTop:8,borderTop:'1px solid #8883',overflowWrap:'anywhere'}},h('strong',null,t.deferred+': '),t.deferredStatus+': '+deferredStatus(b.deferred.status,t)+' · '+deferredAdditions(b.deferred.additions,t)+(b.deferred.resumeAfter?' · '+t.resumeAfter:'')+(b.deferred.message?' · '+b.deferred.message:'')):null,
   error&&(!lastPlan||mode==='compact')?h('div',{role:'status',style:{fontSize:12,marginTop:6}},t.connection):null,notice?h('div',{role:'status',style:{fontSize:12,marginTop:6}},notice):null,
   dialog==='help'?h(PanelHelp,{t,onClose:()=>setDialog('')}):null,
   dialog==='explain'&&sessionId&&explanation?.sessionId===sessionId?h(Explanation,{t,result:explanation,onRetry:()=>explain(explanation.id),onClose:()=>{setDialog('');setExplanation(null);},
    onDraft:inputActions&&!(zoneInput?.draft??'').trim()?text=>!isSlashDraft(text)&&!!explanation.span&&explanation.span.draftRev===inputActions.captureInsertion()?.draftRev&&insert(text,explanation.span):null}):null,
   dialog==='choose-report'&&sessionId?h(Reports,{key:'choose-'+sessionId,picker:true,onExplain:explain,sessionId,chats:[],api,t,lang,onClose:()=>setDialog('')}):null,
   dialog==='external-report'&&sessionId&&externalAction?h(Reports,{key:'external-'+externalAction.reportId,
    reportId:externalAction.reportId,sessionId,chats:[],api,t,lang,onClose:()=>setDialog('')}):null,
   dialog==='global-plan'&&globalReport?h(ProgressDialog,{value:globalReport,t,kind:'details',
    stageLevel:'all',stageFilter:'all',showPercent:prefs.showPercent!==false,onClose:()=>setDialog('')}):null,
   dialog==='reports'&&sessionId?h(Reports,{key:sessionId,onExplain:explain,sessionId,chats:getReportChats?.(sessionId)??[],api,t,lang,onClose:()=>setDialog('')}):null,
   dialog==='issue'&&proposal?h(IssueProposal,{initial:proposal,t,lang,onClose:()=>{setProposal(null);setDialog('');}}):null,
   ((hasProgress&&dialog==='legend')||(canReview&&dialog==='details'))?h(ProgressDialog,{...progressProps,onRequest:onReview,kind:dialog,onClose:()=>setDialog('')}):null,
   dialog==='settings'?(fresh?h(Settings,{data,t,navigation:settingsNavigation,onClose:()=>setDialog(''),onSave:async(changes,expectedRevision)=>{const gen=generation.current;const r=await api('settings',{changes,expectedRevision});if(gen!==generation.current)return false;if(!r.ok)throw Error();await refresh.current?.();return true;}}):h(Modal,{title:t.settings,onClose:()=>setDialog('')},settingsNavigation,h('p',{role:'status'},error?t.connection:t.loading))):null,
   dialog==='budget-menu'&&fresh?h(LimitsMenu,{budget:b,t,onClose:()=>setDialog(''),onAdd:()=>setDialog('defer'),onAdjust:()=>setDialog('limits'),onReset:()=>budgetAction('reset'),onCancelDeferred:()=>budgetAction('cancelDeferred',{pendingId:b?.deferred?.pendingId})}):null,
   dialog==='limits'&&fresh?h(Limits,{budget:b,t,onClose:()=>setDialog(''),onApply:limits=>budgetAction('adjust',limits)}):null,
   dialog==='defer'&&fresh?h(DeferredBudget,{defaults:b?.actions?.defer?.defaults,canResumeAfter:b?.canResumeAfter===true,t,onClose:()=>setDialog(''),onApply:additions=>budgetAction('defer',additions)}):null,
   dialog==='brief'?h(Brief,{t,lang,api,state:chainState,currentModel:getCurrentModel?.(sessionId),chainError,initial:briefDraft.current?.initial,canSubmit:briefCanSubmit,hasContext:(!briefDraft.current?.replace&&!!briefDraft.current?.original.trim())||!!chainState?.current?.locked,onClose:()=>{briefDraft.current=null;setDialog('');},onInsert:async(text,selection,submit,task)=>{
    const changed=()=>Object.assign(Error('Draft changed'),{code:'draft-changed'});
    const start=briefDraft.current,gen=generation.current;
    if(submit&&!briefCanSubmit)throw Object.assign(Error('Submission unavailable'),{code:'submit-unavailable'});
    if(!start?.span||start.span.draftRev!==inputActions?.captureInsertion()?.draftRev)throw changed();
    if(selection){
     const r=await chainApi('save',{sessionId,expectedRevision:chainState.revision,...(chainState.current?.routeRevision?{routeRevision:chainState.current.routeRevision}:{}),selection,saveDefault:false,applyCurrent:true});
     if(!r?.ok)throw Object.assign(Error('Role selection could not be saved'),{code:r?.error?.code});
     if(gen===generation.current)setStageChain({sessionId,value:{...chainState,...r.value}});
    }
    if(sessionId&&typeof task?.publishPlan==='boolean'&&!(selection&&hasProgress&&!task.publishPlan)&&gen===generation.current&&briefDraft.current===start){
     const r=await api('stage-display',{sessionId,enabled:task.publishPlan});
     if(!r?.ok)throw Object.assign(Error('Stage visibility could not be saved'),{code:'stage-display-failed'});
     if(gen===generation.current)setData(current=>current?.sessionId===sessionId?{...current,stagesVisible:r.value.enabled}:current);
    }
    const message=start.replace||!start.original.trim()?text:'\n\n'+text;
    if(gen!==generation.current||briefDraft.current!==start||!insert(message,start.span))throw changed();
    lastBrief.current={sessionId,task,text:start.replace?text:undefined};
    if(submit)inputActions.submit();
   }}):null,
   dialog==='alerts'?h(Alerts,{t,sessionId,stageNotices,onStageNoticesChange:saveStageNotices,goalNotices,onGoalNoticesChange:saveGoalNotices,workspace:getWorkspaceTitle?.(sessionId),navigation:settingsNavigation,onClose:()=>setDialog('')}):null,
   dialog==='agents'?(chainState?h(ChainEditor,{state:chainState,t,navigation:settingsNavigation,onClose:()=>setDialog(''),onSave:async payload=>{if(typeof chainApi!=='function')throw Error();const r=await chainApi('save',{...payload,sessionId:sessionId??undefined,...(payload.applyCurrent&&chainState.current?.routeRevision?{routeRevision:chainState.current.routeRevision}:{})});if(!r?.ok)throw Error();setStageChain({sessionId,value:{...chainState,...r.value,current:r.value?.current??chainState.current,unavailableDefault:payload.saveDefault?false:chainState.unavailableDefault}});}}):h(Modal,{title:t.agentSetup,onClose:()=>setDialog('')},settingsNavigation,h('p',{role:'status'},chainError||t.loading))):null);
  return globalDock?h(React.Fragment,null,globalDock,panel):panel;
 }
 const subagentFooter='conversation.session.header.actions.subagent.footer';
 const subagentRouteLabels={
  ru:{title:'Модели и усилия',last:'Последний запрос',next:'Выбрано для запуска',missing:'Сведения о модели недоступны',fallback:'По умолчанию',agent:'Субагент'},
  en:{title:'Models and effort',last:'Last request',next:'Selected for next request',missing:'Model details unavailable',fallback:'Default',agent:'Subagent'},
 };
 function SubagentRoutes({sessionId,useSessions,lang}){
  const state=useSessions(value=>value);
  const items=state.projectionsBySession?.[sessionId]?.values?.subagentCatalog;
  if(!Array.isArray(items)||items.length===0)return null;
  const t=subagentRouteLabels[language(lang)];
  return h('section',{'aria-label':t.title,style:{padding:'8px 12px',borderTop:'1px solid #8884',fontSize:12}},
   h('strong',null,t.title),
   h('ul',{style:{listStyle:'none',padding:0,margin:'4px 0 0',maxHeight:180,overflowY:'auto'}},items.map((item,index)=>{
    const summary=state.byId?.[item.id];
    const projection=item.mode==='external'?null:state.projectionsBySession?.[item.id]?.values?.modelSelection??summary?.projectionValues?.modelSelection;
    const last=projection?.lastUsed;
    const route=last??projection?.next;
    const model=typeof route?.model==='string'&&route.model?route.model:null;
    const effort=typeof route?.reasoningEffort==='string'&&route.reasoningEffort?route.reasoningEffort:t.fallback;
    const description=model?(last?t.last:t.next)+': '+routeName(route,labels[language(lang)])+' · '+effort:t.missing;
    return h('li',{key:item.id,style:{padding:'4px 0',overflowWrap:'anywhere'}},
     h('div',{style:{fontWeight:600}},item.label||summary?.title||item.name||t.agent+' '+(index+1)),
     h('div',{title:model&&typeof route.provider==='string'?route.provider:undefined,style:{opacity:.86}},description));
   })));
 }
 function apply(ctx){
   ctx.effect?.(()=>watchNetwork(ctx.connection?.state),'EasyTask network alerts');
  let getWorkspaceTitle=()=>undefined;
  let getReportChats=()=>[];
  let getCurrentModel=()=>undefined;
   let readHostStatus=()=>undefined;
  ctx.slots.inject('conversation.input.dock',()=>ctx.slots.register({name:'conversation.input.dock',id:'portable-task-panel',order:20,inject:sessionId=>({sessionId,getChatStatus:id=>readHostStatus(id),getWorkspaceTitle:id=>getWorkspaceTitle(id),getReportChats:id=>getReportChats(id),getCurrentModel:id=>getCurrentModel(id),api:(endpoint,payload,signal)=>ctx.connection.rpc.call('/api','task-panel-v1/'+endpoint,payload,signal),chainApi:(endpoint,payload,signal)=>ctx.connection.rpc.call('/api','execution-chain-v1/'+endpoint,payload,signal)})},TaskPanel));
  ctx.slots.inject(subagentFooter,()=>ctx.slots.register({name:subagentFooter,id:'task-panel-subagent-routes',order:20},SubagentRoutes));
  ctx.inject?.(['uiSession.sessionStatus'],scope=>{
    const source=scope.uiSession?.sessionStatus;
    if(source?.getSnapshot)readHostStatus=id=>source.getSnapshot()?.get(id);
   });
   ctx.inject?.(['uiSession','uiWorkspace','sessions'],ready=>{
   if(!ready.uiSession?.sessionStatus||!ready.uiWorkspace||!ready.sessions?.list)return;
   readHostStatus=id=>ready.uiSession.sessionStatus.getSnapshot()?.get(id);
    const rows=()=>ready.sessions.list.getSnapshot().byId;
   getCurrentModel=id=>ready.sessions.list.getSnapshot().projectionsBySession?.[id]?.values?.modelSelection?.next
    ??rows()?.[id]?.projectionValues?.modelSelection?.next;
   const workspaceFor=id=>ready.uiWorkspace.workspaces?.list?.getSnapshot()?.items?.find(workspace=>workspace.sessionIds?.includes(id));
   getWorkspaceTitle=id=>workspaceFor(id)?.title;
   getReportChats=id=>{
    const known=rows();
    return [...new Set([id,...(workspaceFor(id)?.sessionIds??[])])].filter(sid=>sid===id||known?.[sid]).map(sid=>({id:sid,title:known?.[sid]?.title??known?.[sid]?.displayTitle}));
   };
   const openQuestion=async id=>{
    const active=ready.uiWorkspace.mainReference?.sessionId;
    const target=workspaceFor(id)?.workspaceId;
    if(target&&workspaceFor(active)?.workspaceId!==target)await ready.uiWorkspace.openWorkspace(target);
    ready.uiWorkspace.openSession(id);
   };
   const titleOf=id=>{
    const title=rows()?.[id]?.title??rows()?.[id]?.displayTitle;
    const generated=/^(?:выполни задачу|подготовь план|complete this task|prepare a plan)\s*:/iu.test(title??'');
    return [workspaceFor(id)?.title,generated?null:title].filter(Boolean).join(' · ');
   };
   ctx.slots.inject('shell.overlay',()=>ctx.slots.register({name:'shell.overlay',id:'task-panel-quick-question',order:20,
    inject:()=>({statusStore:ready.uiSession.sessionStatus,t:labels[language('auto')],titleOf,openQuestion})},QuickQuestionNotice));
  });
 }
 return {inject:['slots','connection'],apply,TaskPanel,Progress,ProgressDialog,Explanation,Reports,SubagentRoutes,Settings,SettingsPages,Limits,LimitsMenu,DeferredBudget,ChainEditor,Alerts,Brief,IssueProposal,PanelHelp,QuickQuestionNotice,watchQuestionAlerts,answerQuickQuestion,formatBrief,briefSelection,catalogModels,chainRecommendations,serializeSelection,duration,language,appearance,timeReserve,labels,stepNotes,watchNetwork,activityLog,observeSetupWork,observePlanDelta,observeStageTransitions,watchStageNoticePreference,observeGoalStop};
}});
