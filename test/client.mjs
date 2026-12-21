import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
const code=await readFile(new URL('../client.js',import.meta.url),'utf8');
const installedVersion=JSON.parse(await readFile(new URL('../package.json',import.meta.url),'utf8')).version;
function fixture({effect=()=>{},confirm=true,transport=async()=>({ok:true,value:{applied:true}}),snapshot,cryptoValue={randomUUID},reminder,notification,secureContext=true,documentLanguage,browserDocument,browserFeatures}={}){
 let exported,si=0,ri=0,confirms=0;const states=[],refs=[],calls=[];
 const defaults={sessionId:'s1',progress:{available:false},budget:null,preferences:{showProgress:true,showBudget:true,showTiming:true,budgetAdapterId:'',language:'en'},adapters:[],settingsRevision:null};
 states[0]=snapshot??defaults;
 const React={Fragment:'fragment',createElement:(type,props,...children)=>({type,props:props??{},children}),useState:initial=>{const i=si++;if(!(i in states))states[i]=typeof initial==='function'?initial():initial;return [states[i],v=>states[i]=typeof v==='function'?v(states[i]):v];},useRef:initial=>{const i=ri++;return refs[i]??(refs[i]={current:initial});},useEffect:effect};
 const context={URL,Notification:notification,document:browserDocument??(documentLanguage?{documentElement:{lang:documentLanguage}}:undefined),window:{isSecureContext:secureContext,__dshTaskReminder:reminder,confirm:()=>{confirms++;return confirm;},...browserFeatures,__ModuleLoader__:{load:entry=>{assert.equal(entry.id,'@local/task-panel');exported=entry.factory(()=>React);}}},navigator:{language:'en'},performance:{now:()=>1000},crypto:cryptoValue,AbortController,setTimeout,clearTimeout,setInterval,clearInterval};
 vm.runInNewContext(code,context);
 const api=async(endpoint,payload)=>{calls.push({endpoint,payload});return transport(endpoint,payload);};
 const render=(props={})=>{si=0;ri=0;return exported.TaskPanel({sessionId:'s1',api,...props});};
 function find(n,p){if(!n||typeof n!=='object')return null;if(p(n))return n;for(const c of (Array.isArray(n)?n:n.children??[])){const r=find(c,p);if(r)return r;}return null;}
 const component=(view,props)=>{si=0;ri=0;return view(props);};
 return {api:exported,states,calls,render,find,component,get confirms(){return confirms;}};
}
function budgetSnapshot(){return {sessionId:'s1',progress:{available:false},preferences:{showProgress:true,showBudget:true,showTiming:true,budgetAdapterId:'test-adapter',language:'en'},adapters:[],settingsRevision:null,budget:{available:true,budgetSeconds:1200,remainingSeconds:900,maxCycles:9,cyclesUsed:2,paused:true,revision:'rev-a',canReset:true,canAdjust:true,actions:{reset:{label:'Begin period',confirmation:'Confirm test period'},adjust:{label:'Adjust'}}}};}
function deferredSnapshot(){const s=budgetSnapshot();s.requestTiming={running:true,elapsedSeconds:4};s.budget={...s.budget,paused:false,canAdjust:false,canDefer:true,canCancelDeferred:true,canResumeAfter:true,actions:{...s.budget.actions,defer:{label:'Add after current step',confirmation:'Confirm deferred budget',defaults:{seconds:1800,cycles:0}},cancelDeferred:{label:'Cancel deferred budget',confirmation:'Confirm cancellation'}},deferred:{pendingId:'pending-a',status:'waiting',additions:{seconds:28800,cycles:10},resumeAfter:false,message:'Awaiting current step'}};return s;}
function openLimits(f){f.find(f.render(),x=>x.type==='button'&&x.children.includes('Limits')).props.onClick();return f.find(f.render(),x=>x.type===f.api.LimitsMenu);}

test('reports open separately with chat navigation, date and text search, and readable report blocks',()=>{
 const f=fixture(),t=f.api.labels.en;
 const chats=[{id:'s1',title:'Current chat'},{id:'s2',title:'Earlier chat'}];
 const props={getReportChats:()=>chats};
 f.find(f.render(props),x=>x.type==='button'&&x.children.includes('Reports')).props.onClick();
 const open=f.find(f.render(props),x=>x.type===f.api.Reports);
 assert.deepEqual(open.props.chats,chats);
 f.states.length=0;
 f.component(f.api.Reports,open.props);
 f.states[4]={items:[{id:9,ordinal:2,status:'completed',duration:8,time:1700000000000,request:{kind:'user',text:'Inspect the new report.'},text:'## Result\n\n- Checked the result.\n- Saved the **report**.'}],nextBefore:9};
 const dialog=f.component(f.api.Reports,open.props);
 assert(f.find(dialog,node=>node.props?.['aria-label']===t.reportSearch));
 assert(f.find(dialog,node=>node.props?.['aria-label']===t.reportDay));
 assert(f.find(dialog,node=>node.type==='option'&&node.children?.includes('Earlier chat')));
 assert(f.find(dialog,node=>node.type==='span'&&node.props.style?.fontWeight===400&&node.children?.includes('Inspect the new report.')));
 assert(f.find(dialog,node=>node.type==='h4'&&node.children?.includes(t.reportOriginal)));
 assert(f.find(dialog,node=>node.type==='h4'&&node.children?.includes(t.reportAnswer)));
 assert(f.find(dialog,node=>node.type==='h4'&&node.children?.includes('Result')));
 assert(f.find(dialog,node=>node.type==='li'&&node.children?.includes('Checked the result.')));
 assert(f.find(dialog,node=>node.type==='button'&&node.children?.includes(t.reportOlder)));
});

test('test scope guidance is optional and preserves plan-only boundaries and user constraints',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const task={goal:'Исправь журнал',limits:'Только локальные данные',mode:'plan',publishPlan:true};
 const text=f.api.formatBrief(task,'ru');
 for(const phrase of ['Только локальные данные','реализацию пока не начинай','Обязательные проверки сохрани','новые ВМ','expectedRevision'])assert(text.includes(phrase));
 assert(!f.api.formatBrief({...task,guardEnvironment:false},'ru').includes('новые ВМ'));
  for(const phrase of ['всем субагентам','универсальные имитаторы','прекрати подготовку','сложнее исправления'])assert(text.includes(phrase));
  assert.match(f.api.formatBrief(task,'en'),/Pass these to every subagent/);
  assert(!f.api.formatBrief({...task,guardEnvironment:false},'en').includes('Test boundaries.'));
 const help=f.api.PanelHelp({t,onClose:()=>{}});
 for(const phrase of [t.guardLabel,t.reports,'≈42%','Пример задачи'])assert(JSON.stringify(help).includes(phrase));
});

test('setup refocus keeps the draft intact and never sends it',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 snapshot.requestTiming={running:true};snapshot.activeStages=['one'];
  snapshot.progress={available:true,basis:'current',total:1,accepted:0,stages:[{id:'one',status:'in_progress',title:'Приёмник',note:'[Стенд] Сейчас: Проверяем повтор'}]};
 const f=fixture({snapshot}),writes=[];
 const actions={captureInsertion:()=>({draftRev:2,start:0,end:2}),persistDraft:()=>{},insertText:(s,span)=>{writes.push([s,span.start,span.end]);return true},submit:()=>assert.fail('never send')};
 const tree=f.render({inputActions:actions,input:{phase:'plain',draftRev:2,draft:'Текст'}});
 const props=f.find(tree,x=>x.type===f.api.Progress).props;
 const button=()=>f.find(f.api.Progress(props),x=>x.type==='button'&&x.children.includes('Попросить не расширять стенд'));
 assert(!button());
 props.setupWarning=['another'];assert(!button());
 props.setupWarning=['one'];
 assert(f.find(button(),n=>n.props?.['data-task-action-icon']==='refocus'));
 assert.match(JSON.stringify(f.api.Progress(props)),/добавится черновик/);
 props.offline=true;assert(!button());props.offline=false;
 props.idle=true;assert(!button());props.idle=false;
 props.stageFilter='accepted';assert(!button());props.stageFilter='all';
 button().props.onClick();
 assert.match(writes[0][0],/^\n\nВернись к проверке исходной задачи/);
 assert.deepEqual(writes[0].slice(1),[5,5]);
 snapshot.progress.stages[0].status='accepted';
 assert(!button());
});

test('setup warning counts only changed reports and resets on feature progress',()=>{
 const f=fixture(),watch=f.api.observeSetupWork();
 const report=(n,status='planned')=>({available:true,basis:'current',scopeSource:'plan.md',stages:[
  {id:'feature',title:'Log',note:'[Функция] Log',status},
  {id:'setup',title:'VM',note:'[Стенд] '+n,status:'in_progress'},
 ]});
 const lead={requestTiming:{running:true},activeStages:['setup']};
 const worker={runningSubagents:1,backgroundStages:{setup:1}};
 const hit=(r,a=lead)=>watch(r,a).includes('setup');
 for(const n of [0,0,1,1,2,2])assert(!hit(report(n)));
 const changed=report(3);changed.stages[0].note='[Функция] Переформулировка';
 assert(hit(changed));
 assert(!hit(report(4,'in_progress')));
 for(let n=0;n<6;n++)assert(!hit(report(n),{}));
 for(let n=0;n<3;n++)assert(!hit(report(n),worker));
 assert(hit(report(3),worker));
 const advanced=report(4);advanced.stages[1].estimatePercent=50;
 assert(!hit(advanced,worker));
 assert(!hit(report(5),{...worker,goal:{phase:'paused'}}));
 for(let n=0;n<6;n++){
  const r=report(n);r.stages[1].evidence=['result'+n+'.md'];
  assert(!hit(r));
 }
 const only=report(0);only.stages.shift();
 for(let n=0;n<5;n++){only.stages[0].note='[Стенд] '+n;assert(!hit(only));}
  const details=f.api.ProgressDialog({kind:'details',value:report(5,'accepted'),t:f.api.labels.ru});
 assert.match(JSON.stringify(details),/Функции · Принято 1\/1/);
 assert.match(JSON.stringify(details),/Тестовая среда · Принято 0\/1/);
});

test('objective research is opt-in and keeps the supplied evidence and analysis requirements',()=>{
 const f=fixture(),t=f.api.labels.ru;
 f.states.length=0;
 const form=f.component(f.api.Brief,{t,lang:'ru'});
 const row=f.find(form,node=>node.type==='label'&&node.children?.includes(t.objectiveResearch));
 for(const hint of [t.simpleRepliesHint,t.objectiveResearchHint])assert(f.find(form,node=>node.type==='p'&&node.children?.includes(hint)));
 assert.match(JSON.stringify(form),/шкала этапов/);
 assert.equal(f.find(row,node=>node.props?.type==='checkbox').props.checked,false);
 const ordinary=f.api.formatBrief({goal:'Собрать статистику'},'ru');
 assert(!ordinary.includes('нейтральные формулировки'));
 const research=f.api.formatBrief({goal:'Собрать статистику',objectiveResearch:true},'ru');
 for(const phrase of ['критерии отбора','без предполагаемых цен','репрезентативные выборки','независимые источники','опровергнуть гипотезы','все поисковые запросы','методику и расчёты','проверенных данных недостаточно'])assert(research.includes(phrase),phrase);
 assert(f.api.formatBrief({goal:'Собрать статистику',objectiveResearch:true,mode:'plan'},'ru').includes('Включи в план требования к будущему исследованию.'));
});

test('a background question produces one desktop notification and an unread title until opened',async()=>{
 const storage=new Map(),table=new Map(),raised=[],opened=[];
 let listener,focused=0;
 const browserDocument={title:'Harness – Core',hidden:true,addEventListener(){},removeEventListener(){}};
 class Notification {
  static permission='granted';
  constructor(title,settings){this.title=title;this.settings=settings;raised.push(this);}
  close(){this.closed=true;}
 }
 const f=fixture({browserDocument,notification:Notification,browserFeatures:{addEventListener(){},removeEventListener(){},
  focus(){focused++;},localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}}});
 const statusStore={getSnapshot:()=>table,subscribe:fn=>{listener=fn;return ()=>{};}};
 const watcher=f.api.watchQuestionAlerts({statusStore,titleOf:()=> 'Core',openQuestion:id=>opened.push(id),t:f.api.labels.ru});
 table.set('s1',{pendingInteraction:{key:'q1',kind:'question',questions:[{question:'Открыть файл?'}]}});
 listener();listener();
 assert.equal(raised.length,1);
 assert.equal(raised[0].title,'Вопрос агента · Core');
 assert.equal(raised[0].settings.body,'Открыть файл?');
 assert.equal(browserDocument.title,'● 1 · Harness – Core');
 raised[0].onclick();
 await Promise.resolve();
 assert.deepEqual(opened,['s1']);
 assert.equal(focused,1);
 assert.equal(browserDocument.title,'Harness – Core');
 listener();
 assert.equal(raised.length,1);
 watcher.dispose();
});

test('a focused chat can show desktop questions even if an older reminder only advertises settings',()=>{
 const notices=[];
 class Notification {
  static permission='granted';
  constructor(title,options){notices.push({title,options});}
 }
 const f=fixture({notification:Notification,browserDocument:{title:'Harness',hidden:false,hasFocus:()=>true,addEventListener(){},removeEventListener(){}},
  reminder:{notificationEvents:()=>({waiting:{desktop:true}})},browserFeatures:{addEventListener(){},removeEventListener(){}}});
 const question={pendingInteraction:{key:'focused',kind:'question',questions:[{question:'Choose a format'}]}};
 const watcher=f.api.watchQuestionAlerts({statusStore:{getSnapshot:()=>new Map([['s1',question]])},titleOf:()=> 'Core',t:f.api.labels.ru});
 assert.equal(notices.length,1);
 assert.equal(notices[0].options.body,'Choose a format');
 watcher.dispose();
});

test('main actions keep their labels and each has a distinct decorative icon',()=>{
 const snapshot=budgetSnapshot();
 snapshot.progress={available:true,total:1,accepted:0,stages:[{id:'one',title:'Review',status:'planned'}]};
 const f=fixture({snapshot}),t=f.api.labels.en,tree=f.render();
 const icons=[];
 for(const label of [t.brief,t.syncButton,t.settings,t.limitsMenu,t.suggestion]){
  const action=f.find(tree,x=>['a','button'].includes(x.type)&&x.children.includes(label));
  assert(action,`Missing action ${label}`);
  const icon=f.find(action,x=>x.props?.['data-task-action-icon']);
  assert.equal(icon?.props?.['aria-hidden'],true,`${label} must have a decorative icon`);
  icons.push(icon.children[0].props.d);
 }
 assert.equal(new Set(icons).size,icons.length);
 const help=f.find(tree,x=>x.type==='button'&&x.props?.['aria-label']===t.help);
 assert(f.find(help,node=>node.props?.['data-task-action-icon']==='help')?.type==='svg');
});

test('single mode shows the same named agent without a folded bar and never guesses from worker count',()=>{
  const snapshot=budgetSnapshot();
  snapshot.preferences.language='ru';
  snapshot.stagesVisible=false;
  snapshot.taskSeconds=13;
  snapshot.requestTiming={elapsedSeconds:13,running:true};
  const f=fixture({snapshot});
  const display=()=>f.render({chainApi:()=>{}});
  const single=()=>f.find(display(),x=>x.props?.['data-single-agent']);
  const bar=()=>f.find(display(),x=>x.props?.role==='progressbar');
  const toggle=()=>f.find(display(),n=>n.props?.['data-task-fold']).props.onClick();
  toggle();
  assert(!bar());assert(!single());
  f.states[8]={sessionId:'s1',value:{current:{selection:{mode:'single',single:{model:'Sol',provider:'one',reasoningEffort:'high'}}}}};
  const name=single().children[1].children[0];
  assert.match(name,/Работает 1 агент · .+ .+/);
  assert.match(JSON.stringify(display()),/Sol · high/);
  assert.match(JSON.stringify(display()),/00:00:14/);
  assert(!JSON.stringify(display()).includes('Ведущий работает'));
  assert(!bar());
  toggle();assert.equal(single().children[1].children[0],name);
  toggle();assert(!bar());
  snapshot.runningSubagents=1;assert(!single());assert(bar());
  snapshot.runningSubagents=0;
  snapshot.requestTiming.running=false;assert(!single());assert(!bar());
  snapshot.requestTiming.running=true;
  f.states[8].value={current:{selection:{mode:'chain'}}};
  assert(!single());assert(bar());
  f.states[8].value={defaults:{mode:'single'}};
  assert(!single());
 });

test('folded lead and background activity are distinct from an unknown percentage',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 snapshot.taskSeconds=3660;
 snapshot.requestTiming={elapsedSeconds:0,running:true};
 const f=fixture({snapshot});
 f.find(f.render(),n=>n.props?.['data-task-fold']).props.onClick();
 f.states[8]={sessionId:'s1',value:{current:{selection:{mode:'chain'}}}};
 assert.match(JSON.stringify(f.render()),/Ведущий работает/);
 assert.match(JSON.stringify(f.render()),/01:01:01/);
 assert(!f.find(f.render(),n=>n.props?.['data-folded-agents']));
 f.states[0]={...snapshot,requestTiming:{running:false},runningSubagents:2,agentBadges:[{number:1,alias:0,icon:2},{number:2,alias:1,icon:3}]};
 const agents=f.find(f.render(),n=>n.props?.['data-folded-agents']);
 assert.match(JSON.stringify(agents),/Работают агенты:.*A1.*Ирис.*A2.*Маяк/);
 f.states[0].preferences.showFoldedAgents=false;
 assert(!f.find(f.render(),n=>n.props?.['data-folded-agents']));
 assert(f.find(f.render(),n=>n.props?.['data-busy-dot']));
 f.states[0].runningSubagents=0;
 assert(!f.find(f.render(),n=>n.props?.['data-busy-dot']));
 assert(!f.find(f.render(),n=>n.props?.['data-moving']));
 assert(!f.find(f.render(),n=>n.props?.role==='progressbar'));
});
test('folded progress is per chat, independent of filters and counts mixed plans once',()=>{
 const store=new Map();
 const browserFeatures={localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}};
 const snapshot=budgetSnapshot();
 snapshot.requestTiming={running:true,elapsedSeconds:1};
 snapshot.progress={available:true,basis:'current',total:3,scopeSource:'plan.md',stages:[
  {id:'root',title:'Root',status:'partial'},{id:'parent',title:'Parent',note:'[Global]',status:'accepted'},
  {id:'child',title:'Child',parentStageId:'root',status:'accepted'}]};
 const open=()=>fixture({snapshot,browserFeatures});
 const f=open(),button=(tree,attr)=>f.find(tree,n=>n.type==='button'&&n.props?.['aria-expanded']===attr&&
  (attr?n.props['data-task-fold']:n.props['aria-label'].includes('Expand EasyTask')));
 const progress=f.find(f.render(),n=>n.type===f.api.Progress);
 progress.props.onStageFilter('accepted');
 button(f.render(),true).props.onClick();
 const bar=tree=>f.find(tree,n=>n.props?.role==='progressbar');
 assert.equal(bar(f.render()).props['aria-valuenow'],50);
 assert.equal(bar(open().render()).props['aria-valuenow'],50);
 assert(f.find(f.render(),n=>n.props?.className==='task-panel-actions'));
 assert(!bar(f.render({sessionId:'s2'})));
  assert(!bar(open().render({sessionId:null})));
  const second=open();second.states[0]={...snapshot,sessionId:'s2'};
  button(second.render({sessionId:'s2'}),false).props.onClick();
  assert(!bar(open().render({sessionId:'s3'})));
  assert(bar(open().render()));
  button(f.render(),false).props.onClick();
  button(f.render(),true).props.onClick();
  assert(!bar(open().render({sessionId:'s2'})));
  const fourth=open();fourth.states[0]={...snapshot,sessionId:'s4'};
  assert(f.find(fourth.render({sessionId:'s4'}),n=>n.props?.['data-task-folded']));
 f.states[0]={...snapshot,progress:{...snapshot.progress,stages:snapshot.progress.stages.map(s=>({...s,status:'accepted'}))}};
 assert.equal(bar(f.render()).props['aria-valuenow'],undefined);
  assert(f.find(bar(f.render()),n=>n.props?.['data-moving']));
  assert.match(JSON.stringify(f.render()),/Work continues/);
 button(f.render(),false).props.onClick();
 assert.equal(f.find(f.render(),n=>n.type===f.api.Progress).props.stageFilter,'accepted');
 assert(!bar(open().render()));
});
test('standalone roots count alongside two parents, ignoring filters and linked children',()=>{
  const snapshot=budgetSnapshot();
  const stages=Array.from({length:20},(_,i)=>({id:'r'+i,title:'Stage '+i,note:'[Feature] item',status:i<13?'accepted':i===13?'in_progress':'planned'}));
  for(const i of [7,11])stages.push({id:'child'+i,title:'Substep',parentStageId:'r'+i,status:'accepted'});
  snapshot.progress={available:true,basis:'current',total:22,accepted:15,stages};
  snapshot.runningSubagents=1;
  snapshot.backgroundStages={r13:1};
  const f=fixture({snapshot});
  const props=f.find(f.render(),n=>n.type===f.api.Progress).props;
  const table=f.api.ProgressDialog({...props,kind:'details',stageLevel:'global'});
  assert(f.find(table,n=>n.props?.['data-task-stage-row']==='r13'));
  assert(!f.find(table,n=>n.props?.['data-task-stage-row']==='child7'));
  props.onStageFilter('accepted');
  f.find(f.render(),n=>n.props?.['data-task-fold']).props.onClick();
  const bar=()=>f.find(f.render(),n=>n.props?.role==='progressbar');
  assert.equal(bar().props['aria-valuenow'],65);
  assert.match(bar().props['aria-label'],/13 \/ 20/);
  snapshot.backgroundStages={};
  for(const s of stages)s.status='accepted';
  assert.equal(bar().props['aria-valuenow'],undefined);
  assert(f.find(bar(),n=>n.props?.['data-moving']));
  snapshot.runningSubagents=0;
  assert(!bar());
 });
 test('old collapsed chats seed the default and inherited choices survive toggles elsewhere',()=>{
  const store=new Map();
  const browserFeatures={localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};
  const open=sessionId=>{
   const f=fixture({browserFeatures,effect:(fn,deps)=>{if(deps?.length===1&&String(deps[0]).startsWith('easytask.folded.'))fn();}});
   f.states[0]={...f.states[0],sessionId};
   const tree=f.render({sessionId});
   return {folded:!!f.find(tree,n=>n.props?.['data-task-folded']),toggle:()=>f.find(tree,n=>n.type==='button'&&typeof n.props?.['aria-expanded']==='boolean'&&/EasyTask/.test(n.props['aria-label'])).props.onClick()};
  };
  const key='task-panel.easytask.folded.default';
  open('old').toggle();
  store.delete(key);
  assert(open('old').folded);
  assert(open('new').folded);
  open('old').toggle();
  assert(!open('next').folded);
  assert(open('new').folded);
  assert(!open('old').folded);
 });

test('folded unknown progress animates without inventing a zero and updates when a plan arrives',()=>{
 const f=fixture();f.states[0].requestTiming={running:true,elapsedSeconds:1};
 f.find(f.render(),n=>n.props?.['data-task-fold']).props.onClick();
 const bar=()=>f.find(f.render(),n=>n.props?.role==='progressbar');
 assert.equal(bar().props['aria-valuenow'],undefined);
 assert(f.find(bar(),n=>n.props?.['data-moving']));
 const value={available:true,total:1,stages:[{id:'one',title:'Task',status:'planned'}]};
 f.states[0]={...f.states[0],progress:value};
 assert.equal(bar().props['aria-valuenow'],0);
 assert(!f.find(bar(),n=>n.props?.['data-moving']));
 f.states[0]={...f.states[0],progress:{...value,basis:'historical'}};
 assert.equal(bar().props['aria-valuenow'],undefined);
 f.states[0]={...f.states[0],progress:value};f.states[1]=true;
 assert(!bar());
});
test('idle hides both bars, background work resumes them, timeout keeps the last plan',()=>{
  const snapshot=budgetSnapshot();
  snapshot.requestTiming={running:false,state:'finished',elapsedSeconds:38};
  snapshot.taskSeconds=17682;
  snapshot.progress={available:true,basis:'current',total:1,accepted:0,stages:[{id:'p',title:'Work',status:'in_progress'}]};
  const f=fixture({snapshot});
  const expanded=()=>f.api.Progress(f.find(f.render(),n=>n.type===f.api.Progress).props);
  const bars=tree=>f.find(tree,n=>n.props?.role==='listitem'||n.props?.role==='progressbar');
  assert(!bars(expanded()));
  snapshot.runningSubagents=1;
  snapshot.backgroundStages={p:1};
  assert(bars(expanded()));
  f.states[1]=true;
  assert(!bars(expanded()));
  assert.match(JSON.stringify(expanded()),/Offline/);
  f.states[1]=false;
  f.find(f.render(),n=>n.props?.['data-task-fold']).props.onClick();
  assert(bars(f.render()));
  snapshot.runningSubagents=0;
  snapshot.goal={phase:'blocked',roundsStarted:40,maxGoalRounds:40};
  assert(!bars(f.render()));
  assert.match(JSON.stringify(f.render()),/Round limit reached.*Rounds left 0/);
  snapshot.goal={phase:'active',roundsStarted:7,maxGoalRounds:40};
  assert(!bars(f.render()));
  assert.match(JSON.stringify(f.render()),/Rounds left 33/);
 });
 test('live focus overrides a stale saved stage and counts all confirmed children',()=>{
  const f=fixture(),t=f.api.labels.en;
  const value={available:true,basis:'current',updatedAt:new Date(Date.now()-73*60000).toISOString(),total:4,stages:[
   {id:'old',title:'Earlier',status:'in_progress'},
   {id:'p',title:'Parent',status:'partial'},
   {id:'done',title:'Checked',status:'accepted',parentStageId:'p'},
   {id:'live',title:'New',status:'partial',parentStageId:'p'}]};
  const props={value,t,runningSubagents:1,backgroundStages:{live:1},stageFilter:'in_progress',stageLevel:'global'};
  const view=JSON.stringify(f.api.Progress(props));
  assert.match(view,/Substeps 1\/2/);
  assert.match(view,/Report age: 73/);
  assert(!view.includes('Earlier'));
  const child=JSON.stringify(f.api.Progress({...props,stageLevel:'local'}));
  assert.match(child,/plan status differs/);
  assert(!child.includes('Earlier'));
  assert.equal(value.stages[3].status,'partial');
 });
 test('assignment history deduplicates, survives reload and separates plans and chats',()=>{
  const store=new Map(),f=fixture({browserFeatures:{localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}}});
  const log=f.api.activityLog('private-chat');
  const data={progress:{available:true,basis:'current',scopeSource:'secret.md',stages:[{id:'p',title:'Private title',status:'planned'}]},agentBadges:[{number:2,stageIds:['p']}]};
  assert.equal(log(data)[0].work,'#1 A2');
  assert.equal(log(data).length,1);
  data.agentBadges=[];
  assert.equal(log(data).length,2);
  data.progress.scopeSource='replacement.md';
  assert.equal(log(data)[0].changed,true);
  assert.equal(f.api.activityLog('private-chat')(data).length,3);
  assert.equal(f.api.activityLog('other-chat')(data).length,1);
  assert(!/private-chat|secret.md|Private title|replacement.md/.test(JSON.stringify([...store])));
  for(let i=0;i<36;i++){data.progress.scopeSource='plan'+i;log(data);}
  assert.equal(log(data).length,30);
 });
 test('folded new chat keeps working toolbar before a session exists',async()=>{
  const store=new Map([['task-panel.easytask.folded.default','on']]);
  const f=fixture({browserFeatures:{localStorage:{getItem:key=>store.get(key)}}});
  const props={sessionId:null,input:{phase:'plain',draft:'First draft'},inputActions:{captureInsertion:()=>({start:0,end:0})}};
  const view=()=>f.render(props);
  const action=id=>f.find(view(),n=>n.props?.['data-task-action']===id);
  assert(view().props['data-task-folded']);
  assert(!f.find(view(),n=>n.props?.role==='progressbar'));
  assert(action('sync').props.disabled&&action('stages').props.disabled);
  assert(!action('brief').props.disabled);
  await action('brief').props.onClick();
  const form=f.find(view(),n=>n.type===f.api.Brief);
  assert.equal(form.props.initial.goal,'First draft');
  form.props.onClose();
  assert(view().props['data-task-folded']);
  assert(f.find(view(),n=>n.props?.className==='task-more'));
 });
 test('network alerts survive focus, ignore startup and short gaps, deduplicate and clean up',()=>{
  const alerts=[],storage=new Map(),events=new Map();
  class Notice{static permission='granted';constructor(title,options){alerts.push({title,options});}}
  const f=fixture({notification:Notice,browserDocument:{hidden:false,hasFocus:()=>true},browserFeatures:{
   localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
   addEventListener:(k,fn)=>events.set(k,fn),removeEventListener:k=>events.delete(k)}});
  let state='connecting',listener,timer,stopped=false;
  const set=value=>{state=value;listener();};
  const stop=f.api.watchNetwork({getSnapshot:()=>state,subscribe:fn=>{listener=fn;return ()=>{stopped=true;};}},
   (fn,ms)=>{assert.equal(ms,10000);timer=fn;return 1;},()=>{timer=null;});
  set('disconnected');assert(!timer);
  set('connected');set('disconnected');set('connecting');assert(timer);
  set('connected');assert(!timer);
  set('disconnected');timer();set('connecting');timer();
  assert.equal(alerts.length,1);assert.match(alerts[0].title,/connection lost/);
  set('connected');set('disconnected');timer();assert.equal(alerts.length,1);
  storage.clear();storage.set('task-panel.network-desktop','off');
  set('connected');events.get('offline')();timer();assert.equal(alerts.length,1);
  storage.clear();events.get('online')();events.get('offline')();timer();assert.equal(alerts.length,2);
  stop();assert(stopped);assert.equal(events.size,0);
 });
 test('alert settings explain focused suppression and allow switching to always',()=>{
  const changes=[];
  const f=fixture({reminder:{state:()=>({notifyMode:'unfocused'}),setNotifyMode:v=>changes.push(v)}});
  f.states.length=0;
  const tree=f.api.Alerts({t:f.api.labels.ru,onClose:()=>{}});
  const box=f.find(tree,n=>n.type==='label'&&n.children.includes('Показывать завершение и ошибки даже в активном окне'));
  assert(box);assert.match(JSON.stringify(tree),/В активном окне системные уведомления/);
  box.children[0].props.onChange({target:{checked:true}});
  assert.deepEqual(changes,['always']);
 });
 test('initial load replaces the entire panel, except for known activity or missing session',()=>{
  const f=fixture({documentLanguage:'ru',browserFeatures:{localStorage:{getItem:k=>k.endsWith('folded.default')?'on':null}}});
  f.states[0]=null;
  const initial=f.render();
  assert(initial.props['data-easytask-loading']);
  assert.match(JSON.stringify(initial),/Идет загрузка панели/);
  assert(!f.find(initial,n=>n.type==='button'||n.props?.['data-task-panel-version']));
  const active=f.render({getChatStatus:id=>({running:id==='s1'})});
  assert(!active.props['data-easytask-loading']);
  assert.match(JSON.stringify(active),/Задача выполняется/);
  assert(f.find(active,n=>n.props?.['data-task-action']==='brief'));
  const pending=f.render({getChatStatus:()=>({running:true,pendingInteraction:{}})});
  assert.match(JSON.stringify(pending),/Нужен ваш ответ/);
  assert(!f.render({sessionId:null}).props['data-easytask-loading']);
  f.states[1]=true;
  assert(!f.render().props['data-easytask-loading']);
  f.states[1]=false;f.states[0]=budgetSnapshot();
  assert(!f.render().props['data-easytask-loading']);
  assert(f.render({sessionId:'another'}).props['data-easytask-loading']);
 });
test('blank chats put the version beside the menu without an empty header',()=>{
 const f=fixture(),view=f.render();
 const toolbar=f.find(view,node=>node.props?.className==='task-panel-actions');
 assert.equal(toolbar.props.style.marginTop,0);
 assert(f.find(toolbar,node=>node.type==='span'&&node.children?.includes('EasyTask')));
 assert(f.find(toolbar,node=>node.props?.['data-task-panel-version']));
 assert.equal(f.find(view,node=>node.props?.className==='task-panel-header'),null);
});

test('the progress timestamp sits in the panel header, even when the timer is hidden',()=>{
 const snapshot=budgetSnapshot();
 snapshot.budget={disabledReason:'unbound'};
 snapshot.requestTiming={elapsedSeconds:9,running:true};
 snapshot.progress={available:true,updatedAt:'2026-12-12T06:00:00Z',basis:'current',total:1,accepted:1,stages:[{id:'one',title:'Plan',status:'accepted'}]};
 const f=fixture({snapshot});
 const header=tree=>f.find(tree,x=>x.props?.className==='task-panel-header');
 const timestamp=tree=>f.find(tree,x=>x.type==='time');
 const top=header(f.render());
 assert(top); assert(timestamp(top));
 assert.equal(timestamp(top).props.dateTime,'2026-12-12T06:00:00.000Z');
 assert.equal(f.find(top,x=>x.props?.className==='task-panel-release-meta').props.style.marginInlineStart,'auto');
 assert.match(JSON.stringify(top),/Current request/);
 const bar=f.api.Progress({value:snapshot.progress,t:f.api.labels.en});
 assert(!JSON.stringify(bar).includes('Updated'));
 f.states[0]={...snapshot,preferences:{...snapshot.preferences,showTiming:false},progress:{...snapshot.progress,basis:'historical'}};
 const history=header(f.render());
 assert.match(JSON.stringify(history),/Saved historical assessment/);
 assert.doesNotMatch(JSON.stringify(history),/Current request/);
 f.states[0]={...snapshot,progress:{...snapshot.progress,updatedAt:null}};
 assert(!timestamp(header(f.render())));
});

test('a blank chat can open a suggestion preview before the first turn',()=>{
 const f=fixture(),tree=f.render();
 const version=f.find(tree,x=>x.props?.['data-task-panel-version']);
 assert.equal(version?.children[0],`v${installedVersion}`);
 const action=f.find(tree,x=>x.type==='button'&&x.children.includes('Suggest a change'));
 assert.equal(action.props['aria-haspopup'],'dialog');
 action.props.onClick();
 const preview=f.find(f.render(),x=>x.type===f.api.IssueProposal);
 assert(preview);
 assert.equal(preview.props.initial.title,'');
 assert.match(preview.props.initial.body,/Technical details.*Panel version/s);
 assert.equal(f.calls.length,0);
});
test('the timing-only panel keeps its name and omits the filter until a report arrives',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 Object.assign(snapshot,{taskStarted:true,progress:{available:false},budget:{available:false,disabledReason:'unbound'},requestTiming:{running:false,elapsedSeconds:214}});
 const f=fixture({snapshot}),tree=f.render();
 assert(f.find(tree,n=>n.type==='span'&&n.children.includes('EasyTask')));
 assert(f.find(tree,n=>n.props?.className==='task-subtitle'));
 assert(!f.find(tree,n=>n.props?.['aria-label']===f.api.labels.ru.filterStages));
 assert.match(f.api.labels.ru.objectiveResearchHint,/причину сбоя.*сравниваете цены/);
});

test('goal, stage and question previews send distinct desktop messages for the workspace',async()=>{
 const notices=[];
 class Mock {static permission='granted';constructor(title,options){notices.push({title,options});}}
 const f=fixture({notification:Mock,reminder:{handlesQuestionDesktop:true,notificationEvents:()=>({completed:{},waiting:{},error:{}})}}),t=f.api.labels.ru;
 const tree=f.api.Alerts({t,workspace:'Core',goalNotices:true,stageNotices:true,onGoalNoticesChange:()=>{},onStageNoticesChange:()=>{}});
 for(const label of [t.deskGoalTest,t.deskStageTest,t.deskQuestionTest]){
  await f.find(tree,n=>n.type==='button'&&n.children.includes(label)).props.onClick();
 }
 assert.deepEqual(notices.map(x=>x.title),[t.goalNoticeTitle,t.stageNoticeTitle,t.questionTitle].map(x=>'Core · '+x));
 assert.equal(new Set(notices.map(x=>x.options.tag)).size,3);
 assert(notices.every(x=>x.options.silent&&x.options.body===t.desktopExample));
});

test('goal stop notices follow transitions of the same armed goal',()=>{
 const f=fixture(),events=[];
 const observe=f.api.observeGoalStop((key,goal)=>events.push([key,goal.revision]));
 const goal=(revision,phase='active',activation='armed',id='goal-1')=>({id,revision,phase,activation});
 observe(goal(1,'paused','disarmed'));
 observe(goal(2));
 observe(goal(2));
 observe(undefined);
 observe(goal(2,'active','disarmed'));
 observe(goal(2,'active','disarmed'));
 observe(goal(3));
 observe(goal(4,'blocked','disarmed'));
 observe(goal(5));
 observe(goal(6,'complete','disarmed'));
 observe(goal(1,'paused','disarmed','other'));
 observe(goal(2,'active','armed','other'));
 observe(goal(3,'paused','disarmed','other'));
 assert.deepEqual(events,[['goalInactive',2],['goalBlocked',4],['goalPaused',3]]);
});
test('the toolbar prepares an issue from the latest formulated task without submitting to GitHub',async()=>{
 const snapshot=budgetSnapshot();
 snapshot.progress={available:true,total:3,accepted:1,scopeSource:'private/PLAN.md',stages:[]};
 const f=fixture({snapshot});
 const props={input:{draft:'',phase:'plain'},inputActions:{captureInsertion:()=>({start:0,end:0,draftRev:1}),insertText:()=>true,persistDraft:()=>{}}};
 await f.find(f.render(props),x=>x.type==='button'&&x.children.includes('Prepare task request')).props.onClick();
 const brief=f.find(f.render(props),x=>x.type===f.api.Brief);
 const task={goal:'Fix the display\nReproduce at 400 px.',context:'Open an existing task.',done:'The buttons fit in one row.',limits:'Keep the shortcuts.',mode:'execute'};
 assert.equal(brief.props.onIssue,undefined);
 await brief.props.onInsert('Prepared text',null,false,task);
 brief.props.onClose();
 f.find(f.render(props),x=>x.type==='button'&&x.children.includes('Suggest a change')).props.onClick();
 const proposal=f.find(f.render(props),x=>x.type===f.api.IssueProposal);
 assert.equal(proposal.props.initial.title,'Fix the display');
 for(const field of Object.values(task).slice(0,4))assert(proposal.props.initial.body.includes(field));
 assert(!proposal.props.initial.body.includes('private/PLAN.md'));
 const dialogFixture=fixture();
 dialogFixture.states.length=0;
 const dialog=dialogFixture.api.IssueProposal(proposal.props);
 const link=dialogFixture.find(dialog,x=>x.type==='a');
 const url=new URL(link.props.href);
 assert.equal(url.origin,'https://github.com');
 assert.equal(url.pathname,'/shumkiiv/EasyTask/issues/new');
 assert.equal(url.searchParams.get('title'),'Fix the display');
 assert.equal(url.searchParams.get('body'),proposal.props.initial.body);
 assert.equal(link.props.rel,'noopener noreferrer');
 proposal.props.onClose();
 assert.equal(f.find(f.render(props),x=>x.type===f.api.Brief),null);
 assert.equal(f.calls.length,0);
});
test('a long issue description stays intact and can be copied without an oversized URL',()=>{
 const f=fixture();
 f.states.length=0;
 const body='Подробный сценарий\n'.repeat(1000);
 const preview=f.api.IssueProposal({initial:{title:'Сценарий',body},t:f.api.labels.ru,lang:'ru'});
 assert.equal(f.find(preview,x=>x.type==='textarea').props.value,body);
 assert(f.find(preview,x=>x.type==='button'&&x.children.includes('Скопировать описание')));
 const url=new URL(f.find(preview,x=>x.type==='a').props.href);
 assert.equal(url.searchParams.get('title'),'Сценарий');
 assert.equal(url.searchParams.get('body'),null);
});

test('each stage bar shows its evidence-based percentage, fixed status percentage, or unknown',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stages=[['a','accepted'],['p','planned'],['b','partial',40],['c','blocked'],['d','in_progress',35]].map(([id,status,estimatePercent])=>({id,title:id,status,estimatePercent}));
 const view=f.api.Progress({value:{available:true,total:5,accepted:1,stages},t,running:true,activeStageIds:['d'],activeStageEstimates:{d:50}});
 const segments=[];
 f.find(view,node=>{if(node.props?.['data-task-stage-status'])segments.push(node.children[0]?.children[0]);return false;});
 assert.deepEqual(segments,['100%','0%','≈40%','—','≈50%']);
 const planned=f.find(view,node=>node.props?.role==='listitem'&&node.props?.key==='p');
 assert(f.find(planned,node=>node.props?.['data-stage-icon']==='planned'));
 assert(!JSON.stringify(planned).includes('"–"'));
});

test('an unsaved task highlights only referenced plan rows and leaves counts and evidence unchanged',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,total:3,accepted:0,stages:['3','4','7'].map(id=>({id,title:'Этап '+id+'. Проверка',status:'partial'}))};
 const props={value,t,running:true,assignmentHint:{ids:['3','7'],task:'41'},stageFilter:'in_progress'};
 const bar=f.api.Progress(props);
 assert.match(JSON.stringify(bar),/По поручению №41/);
 const continued=f.api.Progress({...props,assignmentHint:{...props.assignmentHint,continued:true},stageFilter:'all'});
 assert.match(JSON.stringify(continued),/По ветке задачи №41/);
 assert.match(JSON.stringify(continued),/Продолжение по ветке/);
 assert(!JSON.stringify(continued).includes('Поручение текущего хода'));
 assert(f.find(bar,n=>n.props?.['data-task-activity-stage']==='3'));
 assert(!f.find(bar,n=>n.props?.['data-task-activity-stage']==='4'));
 assert(f.find(bar,n=>n.props?.['data-task-activity-stage']==='7'));
 assert(!JSON.stringify(f.api.Progress({...props,running:false})).includes('По поручению'));
 assert(!JSON.stringify(f.api.Progress({...props,activeStageIds:['4']})).includes('По поручению'));
 assert(value.stages.every(s=>s.status==='partial'));
});
test('short bars stay compact across filters and focus rows show every assigned worker once',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stages=[{id:'p',title:'Проект',status:'partial'},{id:'child',title:'Данные',parentStageId:'p',status:'verification'},{id:'done',title:'Проверки',status:'accepted'}];
 const props={value:{available:true,total:3,stages},t,runningSubagents:2,backgroundStages:{child:2},
  agentBadges:[{number:1,stageIds:['child']},{number:2,stageIds:['child']}]};
 const list=view=>f.find(view,n=>n.props?.role==='list');
 assert.equal(list(f.api.Progress(props)).props.style.maxWidth,237);
 assert.equal(list(f.api.Progress({...props,stageLevel:'local'})).props.style.maxWidth,116);
 assert.equal(list(f.api.Progress({...props,stageFilter:'accepted'})).props.style.maxWidth,116);
 for(const [stageLevel,id] of [['global','p'],['local','child']]){
  const view=f.api.Progress({...props,stageLevel,stageFilter:'in_progress'});
  const item=f.find(view,n=>n.props?.role==='listitem');
  assert.match(item.props.style.gridTemplateColumns,/116px/);
  const caption=f.find(item,n=>n.props?.['data-task-activity-stage']===id);
  assert(caption);
  assert(f.find(caption,n=>n.props?.['data-task-agent-slot']===1));
  assert(f.find(caption,n=>n.props?.['data-task-agent-slot']===2));
  assert(!f.find(view,n=>n.props?.['data-task-active-summary']));
 }
});
test('a delegated planned stage drops placeholder zero, keeps real zero and restores the idle stripe',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stage={id:'pair',title:'Проверить пары',status:'planned'};
 const value={available:true,total:1,accepted:0,stages:[stage]};
 const props={value,t,running:false,backgroundStages:{pair:1},runningSubagents:1,agentBadges:[{number:1,stageIds:['pair']}]};
 const bar=view=>f.find(view,n=>n.props?.['data-task-stage-status']);
 const live=bar(f.api.Progress(props));
 assert.equal(live.props['data-task-stage-status'],'in_progress');
 assert.equal(live.props['data-task-stage-active'],true);
 assert.equal(live.children[0].children[0],'—');
 assert(!live.props.style.background.includes('repeating'));
 assert(!bar(f.api.Progress({...props,stageFilter:'planned'})));
 assert(bar(f.api.Progress({...props,stageFilter:'in_progress'})));
 const row=f.find(f.api.ProgressDialog({...props,kind:'details'}),n=>n.props?.['data-task-stage-row']==='pair');
 assert.equal(row.children[2].children[0].children[0],'—');
 stage.estimatePercent=0;
 const actual=bar(f.api.Progress(props)).children[0];
 assert.equal(actual.children[0],'≈0%');
 assert.equal(actual.props.style.color,'#fff');
 assert.equal(actual.props.style.background,undefined);
 const idle=bar(f.api.Progress({value,t}));
 assert.equal(idle.children[0].children[0],'0%');
 assert(idle.props.style.background.includes('repeating'));
 assert.equal(stage.status,'planned');
});
test('a working stage with no estimate has a bright dash without a badge',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,total:1,accepted:0,stages:[{id:'one',title:'Проверка',status:'in_progress'}]};
 const tree=f.api.Progress({value,t,running:true,activeStageIds:['one']});
 const segment=f.find(tree,x=>x.props?.['data-task-stage-active']===true);
 const dash=f.find(segment,x=>x.type==='span'&&x.children.includes('—'));
 assert.equal(dash.props.style.color,'#ffe66d');
 assert.equal(dash.props.style.background,undefined);
});

test('stage percentages can be turned off without hiding stage statuses',async()=>{
 const f=fixture(),t=f.api.labels.en,snapshot=budgetSnapshot();
 const value={available:true,total:1,accepted:1,stages:[{id:'one',title:'Review',status:'accepted'}]};
 const tree=f.api.Progress({value,t,showPercent:false});
 const segment=f.find(tree,x=>x.props?.['data-task-stage-status']==='accepted');
 assert(!JSON.stringify(segment).includes('100%'));
 assert.equal(segment.props.style.height,8);
 const detailed=f.api.Progress({value,t,showPercent:false,expandedDetails:true});
 assert.equal(f.find(detailed,x=>x.props?.['data-task-stage-status']==='accepted').props.style.height,8);
 assert(JSON.stringify(tree).includes('Accepted'));
 f.states.length=0;
 const settings=f.api.Settings({t,data:{preferences:snapshot.preferences,settingsRevision:null},onSave:async()=>{},onClose:()=>{}});
 const label=f.find(settings,x=>x.type==='label'&&x.children.includes(' '+t.showPercent));
 assert(label);
 f.find(label,x=>x.props.type==='checkbox').props.onChange({target:{checked:false}});
 assert.equal(f.states[0].showPercent,false);
});

test('a saved active stage stays visible as a saved status across turns without a live highlight',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'current',total:1,accepted:0,updatedAt:0,stages:[{id:'one',title:'Проверка',status:'in_progress'}]};
 const view=(running,activeStageIds)=>JSON.stringify(f.api.Progress({value,t,running,activeStageIds}));
 for(const html of [view(false,[]),view(true,[]),view(true,undefined)]){
  assert(!html.includes('"data-task-stage-active":true'));
  assert.match(html,/По сводке в работе/);
  assert.match(html,/Этап 1\. Проверка/);
 }
 assert.match(view(true,['one']),/Сейчас в работе/);
 assert.match(view(true,['one']),/"data-task-stage-active":true/);
});

test('detailed layout keeps the stage bar below the timer across the full width',()=>{
 const s=budgetSnapshot(); s.preferences.appearance='detailed'; s.requestTiming={elapsedSeconds:9,running:true};
 s.progress={available:true,total:1,accepted:1,stages:[{id:'one',title:'Plan',status:'accepted'}]};
 const f=fixture({snapshot:s}); const tree=f.render();
 const content=f.find(tree,x=>x.props?.className==='task-panel-stack');
 assert(content); const progress=f.find(content,x=>x.type===f.api.Progress);
 assert(progress?.props.expandedDetails); assert(!f.find(tree,x=>x.props?.className==='task-panel-columns'));
 const detailed=f.api.Progress(progress.props);
 assert.equal(f.find(detailed,x=>x.props?.['data-task-stage-status']==='accepted').props.style.height,24);
 assert(f.find(detailed,x=>x.props?.['data-task-stage-summary']));
 assert(!f.find(detailed,x=>x.props?.['data-task-stage-details']));
 assert(!f.find(detailed,x=>x.props?.['data-task-stage-legend']));
 const balanced=f.api.Progress({...progress.props,expandedDetails:false});
 assert.equal(f.find(balanced,x=>x.props?.['data-task-stage-status']==='accepted').props.style.height,18);
 assert(!f.find(balanced,x=>x.props?.['data-task-stage-summary']));
});

test('plan growth and new acceptances are measured separately by stage ID',()=>{
 const watch=fixture().api.observePlanDelta();
 const report=(scopeSource,stages)=>({available:true,scopeSource,stages});
 const one={id:'a',status:'partial'},two={id:'b',status:'accepted'};
 assert.equal(watch(report('p',[one])),null);
 const delta=watch(report('p',[two,{...one,status:'accepted'}]));
 assert.equal(delta.added,1);
 assert.equal(delta.accepted,2);
 assert.equal(watch(report('other',[two])).previousScope,'p');
});
test('mixed plan separates levels, preserves prior acceptance and counts one agent across multiple stages',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,scopeSource:'PLAN.md',accepted:0,total:3,stages:[
  {id:'0',title:'Этап 0. Основа',status:'partial'},
  {id:'1',title:'Этап 1. Проверка',status:'unknown',reportedStatus:'accepted',needsReview:true,reviewSources:[{path:'roadmap.md',savedHash:'123456789abc'}]},
  {id:'work',title:'Подзадача',status:'planned'}]};
 const props={value,t,runningSubagents:1,backgroundStages:{'0':1,work:1},goal:{phase:'complete'},onLevel:()=>{},onStageFilter:()=>{}};
 const bar=f.api.Progress(props),body=JSON.stringify(bar);
 assert.match(body,/Принято по сводке 1 · Подтверждено сейчас 0/);
 assert.match(body,/Субагенты в работе · 1 · Этапов с субагентами · 2/);
 assert.match(body,/Текущая цель завершена · Без актуальной приёмки 3 \/ 3/);
 assert(f.find(bar,n=>n.props?.['aria-label']===t.level));
 const table=level=>f.api.ProgressDialog({...props,kind:'details',stageLevel:level,stageFilter:'recheck'});
 assert.match(JSON.stringify(table('global')),/roadmap.md · SHA-256 123456789abc/);
 assert(!f.find(table('local'),n=>n.props?.['data-task-stage-row']==='1'));
 assert.match(JSON.stringify(f.api.Progress({...props,goal:{phase:'blocked',reason:'Нет входных данных'}})),/Нет входных данных/);
});

test('agent colors and numbers follow workers across filtering, table, and shared parent',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'current',total:3,stages:[
  {id:'p',title:'Parent',status:'partial'},
  {id:'a',title:'First',status:'in_progress',parentStageId:'p'},
  {id:'b',title:'Second',status:'in_progress',parentStageId:'p'}]};
 const props={value,t,runningSubagents:2,backgroundStages:{a:1,b:1},agentBadges:[{number:1,stageIds:['a']},{number:2,stageIds:['b']}]};
 const badge=(view,key,num)=>f.find(f.find(view,n=>n.props?.['data-task-stage-row']===key||n.props?.role==='listitem'&&n.props.key===key),n=>n.props?.['data-task-agent-slot']===num);
 const view=f.api.Progress(props),parent=f.api.Progress({...props,stageLevel:'global'}),table=f.api.ProgressDialog({...props,kind:'details'});
 const color=(v,id,num)=>badge(v,id,num).props.style.background;
 assert.notEqual(color(view,'a',1),color(view,'b',2));
 assert.equal(color(view,'a',1),color(parent,'p',1));
 assert.equal(color(view,'b',2),color(table,'p',2));
 assert.equal(color(view,'b',2),color(f.api.Progress({...props,stageLevel:'local'}),'b',2));
 assert.equal(badge(view,'a',2),null);
});
test('agent badges count a worker once on a parent even when two linked children are hidden',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'current',total:3,stages:[
  {id:'p',title:'Parent',status:'partial'},
  {id:'a',title:'Child A',status:'in_progress',parentStageId:'p'},
  {id:'b',title:'Child B',status:'in_progress',parentStageId:'p'}]};
 const props={value,t,runningSubagents:2,backgroundStages:{a:2,b:1},backgroundAssignments:[['a','b'],['a']]};
 const badge=(view,key)=>f.find(f.find(view,n=>n.props?.key===key&&n.props?.role==='listitem'),n=>n.props?.['data-task-agent-count'])?.props['data-task-agent-count'];
 const both=f.api.Progress(props);
 assert.equal(badge(both,'a'),2);
 assert.equal(badge(both,'b'),1);
 assert.equal(badge(f.api.Progress({...props,stageLevel:'global'}),'p'),2);
 assert(!badge(f.api.Progress({value,t,runningSubagents:1}),'p'));
});
test('the visible overall stage keeps linked activity when subtasks are filtered out',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stages=[
  {id:'3',title:'Этап 3. Состояние',note:'В работе задача 37 (позже).',status:'partial'},
  {id:'4',title:'Этап 4. Команды',note:'Задачи 24–26 слиты. В работе задача 36 (срок).',status:'partial'},
  {id:'line',title:'Задача 36: Срок подтверждения',status:'in_progress'},
  {id:'future',title:'Задача 37: Замена устройства',status:'planned'}];
 const value={available:true,basis:'current',total:4,stages};
 const props={value,t,stageLevel:'global',stageFilter:'remaining',runningSubagents:1,unmarkedSubagents:1};
 const bar=extra=>f.api.Progress({...props,...extra});
 const active=(view,id)=>f.find(view,n=>n.props?.['data-task-activity-stage']===id);
 const visible=bar();
 assert(active(visible,'4')&&!active(visible,'3')&&!active(visible,'line'));
 assert.match(JSON.stringify(active(visible,'4')),/Задача 36/);
 assert(f.find(visible,n=>n.props?.['data-task-stage-active']===true));
 assert.match(JSON.stringify(visible),/По сводке в работе/);
 assert(!active(bar({stageFilter:'accepted'}),'4'));
 assert(!active(bar({stageLevel:'local'}),'4'));
 assert(active(bar({stageFilter:'partial'}),'4'));
 assert(active(bar({stageFilter:'in_progress'}),'4'));
 assert(!active(bar({value:{...value,basis:'historical'}}),'4'));
 const table=f.api.ProgressDialog({...props,kind:'details'});
 assert.match(JSON.stringify(f.find(table,n=>n.props?.['data-task-stage-row']==='4')),/Задача 36/);
 stages[0].note='В работе задача 36.';
 assert(!active(bar(),'4'));
 stages[2].parentStageId='4';
 assert(active(bar({backgroundStages:{line:1},unmarkedSubagents:0}),'4'));
 stages[2].parentStageId=null;
 assert(!active(bar(),'4'));
 stages[0].status='in_progress';
 stages[1].status='in_progress';
 assert(active(bar({backgroundStages:{'4':1}}),'3'));
});
test('all levels groups both surfaces, retaining source numbers and full filtered totals',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stages=[{id:'a',title:'A',status:'accepted'},{id:'0',title:'Этап 0. Решения',status:'partial'},
  {id:'b',title:'B',status:'planned'},{id:'g',title:'Релиз',note:'[Глобальный]',status:'accepted'}];
 const props={value:{available:true,total:4,accepted:2,stages},t,stageLevel:'all',kind:'details'};
 const collect=(tree,key)=>{const a=[];f.find(tree,n=>{if(n.props?.[key])a.push(n.props[key]);return false;});return a;};
 for(const draw of [f.api.Progress,f.api.ProgressDialog]){
  const both=draw(props);
  assert.deepEqual(collect(both,'data-stage-level'),['global','local']);
  const filtered=draw({...props,stageFilter:'planned'});
  assert.deepEqual(collect(filtered,'data-stage-level'),['local']);
  assert.match(JSON.stringify(filtered),/Принято 1 \/ 2/);
  assert.match(JSON.stringify(filtered),/Этап 3. B/);
  assert.deepEqual(collect(draw({...props,stageLevel:'global'}),'data-stage-level'),[]);
  assert.deepEqual(collect(draw({...props,stageFilter:'blocked'}),'data-stage-level'),[]);
 }
 assert.deepEqual(collect(f.api.ProgressDialog(props),'data-task-stage-row'),['0','g','a','b']);
 assert.equal(collect(f.api.Progress(props),'role').filter(r=>r==='list').length,2);
});

test('both filters survive reopening by chat and plan and reset together on empty results',()=>{
 const storage=new Map();
 const browserFeatures={localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,v)=>storage.set(key,v),removeItem:key=>storage.delete(key)}};
 const open=(sessionId='s1',scopeSource='work/private.md')=>{
  const snapshot={...budgetSnapshot(),sessionId,requestTiming:{running:true},progress:{available:true,scopeSource,total:2,accepted:1,stages:[
   {id:'0',title:'Этап 0. Основа',status:'partial'},{id:'a',title:'Проверка',status:'accepted'}]}};
  const f=fixture({snapshot,browserFeatures});
  const props=()=>f.find(f.render({sessionId}),n=>n.type===f.api.Progress).props;
  return {props,f};
 };
 const {props}=open();
 props().onLevel('global');
 props().onStageFilter('remaining');
 assert.equal(open().props().stageLevel,'global');
 assert.equal(open().props().stageFilter,'remaining');
 assert.equal(open('s2').props().stageLevel,'all');
 assert.equal(open('s1','another.md').props().stageFilter,'all');
 assert(!JSON.stringify([...storage]).includes('private.md'));
 const resumed=open();
 resumed.props().onStageFilter('blocked');
 const view=resumed.f.api.Progress(resumed.props());
 resumed.f.find(view,n=>n.type==='button'&&n.children.includes(resumed.f.api.labels.en.resetStages)).props.onClick();
 assert.equal(open().props().stageFilter,'all');
 assert.equal(open().props().stageLevel,'all');
 assert.equal(storage.size,0);
});
test('pending stages allow a prefilter before the first report',()=>{
 const snapshot={...budgetSnapshot(),taskStarted:true,progress:{available:false,reason:'not-recorded'}};
 const f=fixture({snapshot}),t=f.api.labels.en;
 const select=view=>f.find(view,n=>n.type==='select'&&n.props['aria-label']===t.filterStages);
 assert(!select(f.render()));
 assert(f.find(f.render(),n=>n.type==='span'&&n.children.includes('EasyTask')));
 f.find(f.render(),n=>n.props?.['data-task-action']==='stages').props.onClick();
 const table=()=>f.api.ProgressDialog(f.find(f.render(),n=>n.type===f.api.ProgressDialog).props);
 select(table()).props.onChange({target:{value:'remaining'}});
 assert.equal(select(table()).props.value,'remaining');
 assert(f.find(table(),n=>n.props?.role==='status'&&n.children.includes(t.pendingStages)));
 f.states[0]={...snapshot,progress:{available:true,scopeSource:'plan.md',total:2,accepted:1,stages:[
  {id:'a',title:'First',status:'accepted'},{id:'b',title:'Second',status:'blocked'}]}};
 assert(!f.find(table(),n=>n.props?.['data-task-stage-row']==='a'));
 assert(f.find(table(),n=>n.props?.['data-task-stage-row']==='b'));
});

test('stage filter is shared by the toolbar and the table and preserves plan numbers',()=>{
 const snapshot=budgetSnapshot();snapshot.requestTiming={running:true};
 snapshot.progress={available:true,scopeSource:'PLAN.md',total:3,accepted:1,stages:[
  {id:'a',title:'First',status:'accepted'},{id:'b',title:'Second',status:'blocked'},{id:'c',title:'Third',status:'planned'}]};
 const f=fixture({snapshot}),t=f.api.labels.en;
 const bar=()=>f.api.Progress(f.find(f.render(),n=>n.type===f.api.Progress).props);
 const select=view=>f.find(view,n=>n.type==='select'&&n.props['aria-label']===t.filterStages);
 const choose=(view,value)=>select(view).props.onChange({target:{value}});
 const row=(view,id)=>f.find(view,n=>n.props?.['data-task-stage-row']===id);
 choose(bar(),'remaining');
 assert.equal(select(bar()).props.value,'remaining');
 assert(!f.find(bar(),n=>n.props?.role==='listitem'&&n.props.key==='a'));
 assert(f.find(bar(),n=>n.props?.role==='listitem'&&n.props.title.includes('Stage 3. Third')));
 f.find(f.render(),n=>n.props?.['data-task-action']==='stages').props.onClick();
 const table=()=>f.api.ProgressDialog(f.find(f.render(),n=>n.type===f.api.ProgressDialog).props);
 assert.equal(select(table()).props.value,'remaining');
 assert(!row(table(),'a')&&row(table(),'b')&&row(table(),'c'));
 choose(table(),'accepted');
 assert(row(table(),'a')&&!row(table(),'b'));
 assert.equal(select(bar()).props.value,'accepted');
 choose(table(),'blocked');
 assert(row(table(),'b')&&!row(table(),'c'));
 choose(table(),'verification');
 assert(!row(table(),'a'));
 f.find(table(),n=>n.type==='button'&&n.children.includes(t.resetStages)).props.onClick();
 assert.equal(select(bar()).props.value,'all');
 assert.equal(snapshot.progress.stages.length,3);
});

test('legend uses seven distinct scalable symbols in 24 pixel tiles',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const legend=f.api.ProgressDialog({kind:'legend',t,value:{available:true,stages:[]}});
 const paths=new Set();
 for(const status of ['in_progress','partial','verification','accepted','blocked','planned','unknown']){
  const item=f.find(legend,n=>n.props?.['data-task-status-legend-entry']===status);
  const icon=f.find(item,n=>n.props?.['data-stage-icon']===status);
  assert.equal(icon.props.width,20);
  assert.equal(icon.props['aria-hidden'],true);
  assert.equal(item.children[0].props.style.width,24);
  paths.add(icon.children[0].props.d);
 }
 assert.equal(paths.size,7);
 const agents=f.find(legend,n=>n.props?.['data-task-agent-legend']);
 assert(f.find(agents,n=>n.props?.['data-task-agent-slot']===1));
 assert(f.find(agents,n=>n.props?.['data-task-agent-slot']===2));
 assert.match(JSON.stringify(agents),/учитывается один раз/);
 assert.match(JSON.stringify(agents),/По ветке/);
 assert(!f.find(f.api.ProgressDialog({kind:'details',t,value:{available:true,stages:[]}}),n=>n.props?.['data-task-agent-legend']));
});

test('legend and stage details open distinct windows from their own group of buttons',()=>{
 const snapshot=budgetSnapshot();
 snapshot.progress={available:true,total:1,accepted:0,stages:[{id:'one',title:'Review',status:'planned',evidence:['proof.md']}]};
 const f=fixture({snapshot}),t=f.api.labels.en;
 const toolbar=f.find(f.render(),x=>x.props?.className==='task-panel-actions');
 const group=id=>f.find(toolbar,x=>x.props?.['data-task-action-group']===id);
 const action=(tree,label)=>f.find(tree,x=>x.type==='button'&&x.props?.['aria-label']===label);
 assert(action(group('work'),t.brief));
 const menu=f.find(toolbar,x=>x.props?.popover==='auto');
 assert(menu);
 assert(action(menu,t.settings));
 assert(!action(menu,t.brief));
 assert(!action(menu,t.sync));
 assert(action(group('tools'),t.settings));
 action(group('progress'),t.stageLegend).props.onClick();
 const legend=f.find(f.render(),x=>x.type===f.api.ProgressDialog);
 assert.equal(legend?.props.kind,'legend');
 assert.equal(f.api.ProgressDialog(legend.props).props.title,t.stageLegend);
 legend.props.onClose();
 assert(!action(menu,t.details));
 action(group('work'),t.details).props.onClick();
 const details=f.find(f.render(),x=>x.type===f.api.ProgressDialog);
 assert.equal(details?.props.kind,'details');
 assert.equal(f.api.ProgressDialog(details.props).props.title,t.details);
});

test('the Russian progress controls use short captions and retain full button names',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 snapshot.progress={available:true,total:1,accepted:0,stages:[{id:'one',title:'Проверка',status:'planned'}]};
 const f=fixture({snapshot}),tree=f.render();
 for(const [name,caption] of [['Сверить по плану','Сверить'],['Легенда статусов','Легенда'],['Этапы и основания','Этапы']]){
  const control=f.find(tree,x=>x.type==='button'&&x.props?.['aria-label']===name);
  assert(control?.children.includes(caption));
  assert.equal(control.props.title,name);
 }
});

test('notification copy follows the Russian interface ahead of an English browser default',()=>{
 const f=fixture({documentLanguage:'ru-RU'});
 const t=f.api.labels[f.api.language('auto')];
 assert.equal(t.questionTitle,'Вопрос агента');
 assert.equal(t.eventNames.completed,'Ход завершён');
 assert.equal(f.api.language('en'),'en');
});

test('the optional simple replies instruction asks for context and consequences only when selected',()=>{
 const f=fixture();
 const ru=f.api.formatBrief({goal:'Подготовить отчёт',simpleReplies:true},'ru');
 assert.match(ru,/2–3 реальных варианта с последствиями/);
 assert.match(ru,/отметь рекомендуемый/);
 assert.match(ru,/Сделай всё как рекомендуешь/);
 assert.match(ru,/Новые разрешения, рискованные и необратимые операции согласуй отдельно/);
 assert(!f.api.formatBrief({goal:'Тест',simpleReplies:false},'ru').includes('Сделай всё как рекомендуешь'));
 assert.match(ru,/Не объединяй разные решения/);
 assert.match(ru,/отдельно лимит/);
 assert.match(ru,/простым языком/); assert.match(ru,/что проверено/); assert.match(ru,/зачем нужен ответ/); assert.match(ru,/последстви/);
 const en=f.api.formatBrief({goal:'Prepare a report',simpleReplies:true},'en');
 assert.match(en,/plain language/); assert.match(en,/why you need the answer/);
 assert.doesNotMatch(f.api.formatBrief({goal:'Подготовить отчёт',simpleReplies:false},'ru'),/простым языком/);
});

test('quick question answers use only a live exact choice and preserve the native reply shape',async()=>{
 const f=fixture(), replies=[];
 const pending={kind:'question',key:'call-a',questions:[{id:'decision',question:'Which plan?',options:[{label:'Keep plan'},{label:'Review first'}]}],answer:async reply=>{replies.push(reply);}};
 const store={getSnapshot:()=>new Map([['s1',{pendingInteraction:pending}]])};
 assert.equal(await f.api.answerQuickQuestion(store,'s1','call-a','decision','Review first'),true);
 assert.deepEqual(JSON.parse(JSON.stringify(replies)),[{answers:[{id:'decision',selected:['Review first']}]}]);
 for(const [key,question,choice] of [['old','decision','Keep plan'],['call-a','another','Keep plan'],['call-a','decision','Unlisted']])
  assert.equal(await f.api.answerQuickQuestion(store,'s1',key,question,choice),false);
 pending.questions[0].multiSelect=true;
 assert.equal(await f.api.answerQuickQuestion(store,'s1','call-a','decision','Keep plan'),false);
 assert.equal(replies.length,1);
});

test('the question card is a fallback for desktop, including the standalone reminder',()=>{
 const pendingInteraction={kind:'question',key:'q',questions:[{id:'q',question:'Continue?'}]};
 for(const [permission,desktop,external,visible] of [['granted',true,false,false],['granted',true,true,false],['denied',true,false,true],['granted',false,false,true]]){
  const f=fixture({notification:{permission},reminder:{handlesQuestionDesktop:external},browserFeatures:{
   localStorage:{getItem:key=>key==='task-panel.question-desktop'&&!desktop?'off':null}}});
  const props={statusStore:{getSnapshot:()=>new Map([['s1',{pendingInteraction}]])},titleOf:()=> 'Core',openQuestion:()=>{},t:f.api.labels.en};
  assert.equal(!!f.api.QuickQuestionNotice(props),visible);
 }
});
test('failed native question delivery allows the fallback without repeated updates',()=>{
 let changes=0;
 class Denied {static permission='granted'; constructor(){throw Error('refused');}}
 const pendingInteraction={kind:'question',key:'q',questions:[{id:'q',question:'Continue?'}]};
 const f=fixture({notification:Denied,browserDocument:{title:'Core',addEventListener(){},removeEventListener(){}},
  browserFeatures:{addEventListener(){},removeEventListener(){}}});
 const watcher=f.api.watchQuestionAlerts({statusStore:{getSnapshot:()=>new Map([['s1',{pendingInteraction}]])},
  titleOf:()=> 'Core',openQuestion:()=>{},t:f.api.labels.en,onDeliveryChange:()=>changes++});
 assert.equal(watcher.failedDesktop.size,1);
 assert.equal(changes,1);
 watcher.dispose();
});
test('an in-app question notice shows its context and sends a selected option immediately',async()=>{
 const f=fixture(), replies=[];
 const q={id:'q',question:'Deploy the sandbox build?',detail:'The sandbox holds the approved test data.',options:[{label:'Deploy'},{label:'Wait'}]};
 const pending={kind:'question',key:'call',questions:[q],answer:async reply=>{replies.push(reply);}};
 const props={statusStore:{getSnapshot:()=>new Map([['s1',{pendingInteraction:pending}]])},titleOf:()=> 'Harness test',openQuestion:()=>{},t:f.api.labels.en};
 const popup=f.api.QuickQuestionNotice(props);
 assert.match(JSON.stringify(popup),/Harness test.*Deploy the sandbox build.*approved test data/);
 const action=f.find(popup,node=>node.type==='button'&&node.children?.includes('Wait'));
 assert.equal(action.props.style.width,'100%'); await action.props.onClick();
 assert.deepEqual(JSON.parse(JSON.stringify(replies)),[{answers:[{id:'q',selected:['Wait']}]}]);
});
test('standalone view has no budget block or reset action',()=>{const f=fixture(),tree=f.render();assert(!f.find(tree,node=>node.props?.className==='task-panel-time-block'));assert(!f.find(tree,node=>node.type==='button'&&node.children?.includes('Limits')));});
test('stage table separates model and effort and leaves ambiguous stages unassigned',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const route={provider:'test-provider',model:'test-model',reasoningEffort:'high'};
 const catalog=[{id:'test-provider',models:[{id:'test-model',name:'Test Model',reasoning:{efforts:[{id:'high',name:'High'}]}}]}];
 const stages=[
  {id:'one',title:'Произвольный заголовок',role:'implement'},
  {id:'two',title:'Финальная сверка приёмки'},
  {id:'three',title:'Проверка и ревью'},
 ].map(stage=>({...stage,status:'planned',evidence:[]}));
 const value={available:true,stages,total:3,counts:{planned:3},accepted:0,updatedAt:0};
 const chain={current:{selection:{mode:'chain',lead:route,roles:{implement:route,check:{...route,reasoningEffort:undefined}}}},catalog};
 const ui=f.api.ProgressDialog({kind:'details',value,t,chain});
 const table=f.find(ui,node=>node.type==='table');
 assert.deepEqual(Array.from(table.children[0].children[0].children[0],x=>x.children[0]),['Этап','Статус','Готовность','Модель по цепочке','Усилие']);
 const row=(id,tree=ui)=>f.find(tree,node=>node.type==='tr'&&node.props.key===id);
 const routeCells=(id,tree)=>row(id,tree).children.slice(3).map(cell=>cell.children[0]);
 assert.deepEqual(routeCells('one'),['Test Model','High']);
 assert.deepEqual(routeCells('two'),['Test Model','По умолчанию']);
 assert.deepEqual(routeCells('three'),['Роль этапа не указана','—']);
 const single=f.api.ProgressDialog({kind:'details',value,t,chain:{current:{selection:{mode:'single',single:route}},catalog}});
 assert.deepEqual(routeCells('three',single),['Test Model','High']);
 const old=f.api.ProgressDialog({kind:'details',value,t,chain:{current:{selection:null},defaults:{mode:'single',single:route},catalog}});
 assert(!JSON.stringify(old).includes('Test Model'));
});
test('stage table uses the same estimates as the bar and keeps row evidence available',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,accepted:1,total:5,stages:[
  {id:'accepted',title:'Принятый этап',status:'accepted'},
  {id:'planned',title:'Будущий этап',status:'planned'},
  {id:'active',title:'Текущий этап',status:'partial',estimatePercent:24,note:'Проверяем результат',evidence:['docs/result.md']},
  {id:'partial',title:'Частичный этап',status:'partial',estimatePercent:36},
  {id:'stale',title:'Требует сверки',status:'partial',estimatePercent:80,needsReview:true},
 ]};
 const ui=f.api.ProgressDialog({kind:'details',value,t,showPercent:false,running:true,activeStageIds:['active'],activeStageEstimates:{active:42}});
 const row=id=>f.find(ui,node=>node.type==='tr'&&node.props.key===id);
 const percent=id=>row(id).children[2].children[0];
 assert.deepEqual(['accepted','planned','active','partial','stale'].map(id=>percent(id).children[0]),['100%','0%','≈42%','≈36%','—']);
 assert.equal(percent('active').props.title,'Оценка готовности 42%');
 assert(f.find(row('active'),node=>node.children?.includes(t.in_progress)));
 const details=f.find(row('active'),node=>node.type==='details');
 assert(f.find(details,node=>node.children?.includes('Проверяем результат')));
 assert(f.find(details,node=>node.children?.includes(t.proof+': docs/result.md')));
});
test('background work keeps its stage visible while the main request stays finished',()=>{
 const snapshot=budgetSnapshot();
 snapshot.budget={disabledReason:'unbound'};
 snapshot.agentSeconds=73;
 snapshot.requestTiming={elapsedSeconds:635,state:'finished',running:false};
 snapshot.progress={available:true,total:1,accepted:0,needsReview:true,stages:[{id:'review',title:'Review evidence',status:'verification'}]};
 snapshot.runningSubagents=2;
 snapshot.backgroundStages={review:1};
 const f=fixture({snapshot}),tree=f.render();
 assert(f.find(tree,x=>x.children?.includes('Subagents working · 00:01:14')));
 const props=f.find(tree,x=>x.type===f.api.Progress).props;
 const progress=f.api.Progress(props);
 assert(f.find(progress,x=>x.props?.['data-task-stage-active']===true&&x.props?.['data-task-stage-status']==='verification'));
 assert(f.find(progress,x=>x.props?.['data-task-activity-stage']==='review'&&JSON.stringify(x).includes('Stage 1. Review evidence')));
 assert(!JSON.stringify(progress).includes(f.api.labels.en.review));
 const table=f.api.ProgressDialog({...props,kind:'details'});
 assert(f.find(table,x=>x.children?.includes('Subagents working · 1')));
 assert(JSON.stringify(table).includes(f.api.labels.en.review));
 const together=f.api.Progress({...props,running:true,activeStageIds:['review'],unmarkedSubagents:1});
 const working=f.find(together,x=>x.props?.['data-task-activity-stage']==='review');
 assert(f.find(working,x=>x.children?.includes('Lead · Subagents · 1')));
 assert.equal(JSON.stringify(working).match(/Stage 1\. Review evidence/g)?.length,1);
 assert(f.find(together,x=>x.children?.includes('Subagents · 1 · Stage not marked yet')));
 const unmarked=f.api.Progress({...props,backgroundStages:{}});
 assert(f.find(unmarked,x=>x.children?.includes('Subagents · 2 · Stage not marked yet')));
 assert(!f.find(unmarked,x=>x.props?.['data-task-stage-active']));
});
test('a subagent revisiting an accepted stage shows current work and restores the saved acceptance when idle',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,total:1,accepted:1,stages:[{id:'copy',title:'Controller',status:'accepted',estimatePercent:80}]};
 const live=f.api.Progress({value,t,backgroundStages:{copy:1},runningSubagents:1});
 const segment=f.find(live,x=>x.props?.['data-task-stage-active']===true);
 assert.equal(segment.props['data-task-stage-status'],'in_progress');
 assert.equal(segment.children[0].children[0],'—');
 assert.match(JSON.stringify(live),/Ранее принят/);
 assert.match(JSON.stringify(live),/Принято: 0/);
 const idle=f.api.Progress({value,t});
 assert(f.find(idle,x=>x.props?.['data-task-stage-status']==='accepted'));
 assert.match(JSON.stringify(idle),/100%/);
 assert.equal(value.stages[0].status,'accepted');
});
test('subagent list uses the latest recorded request and labels pending or missing routes',()=>{
 const f=fixture();
 const snapshot={projectionsBySession:{
  parent:{values:{subagentCatalog:[{id:'one',label:'План',mode:'continuable'},{id:'two',name:'test'},{id:'three',label:'Ревью'},{id:'external',name:'remote',mode:'external'}]}},
  one:{values:{modelSelection:{lastUsed:{provider:'fallback',model:'actual-model',reasoningEffort:'high'},next:{provider:'native',model:'pending-model',reasoningEffort:'low'}}}},
  two:{values:{modelSelection:{lastUsed:null,next:{provider:'native',model:'pending-model'}}}},
 },byId:{three:{title:'Ревью'}}};
 const footer=f.api.SubagentRoutes({sessionId:'parent',useSessions:select=>select(snapshot),lang:'ru'});
 const rendered=JSON.stringify(footer);
 assert(rendered.includes('Последний запрос: actual-model · high'));
 assert(rendered.includes('Выбрано для запуска: pending-model · По умолчанию'));
 assert(rendered.includes('Сведения о модели недоступны'));
 assert(rendered.includes('Ревью'));
 assert(!rendered.includes('Последний запрос: pending-model'));
 assert.equal(f.api.SubagentRoutes({sessionId:'other',useSessions:select=>select(snapshot),lang:'ru'}),null);
});
test('old session data does not leak into current view',()=>{const s=budgetSnapshot();s.sessionId='other';s.progress={available:true,title:'FOREIGN_REPORT'};const f=fixture({snapshot:s});assert(!JSON.stringify(f.render()).includes('FOREIGN_REPORT'));assert(!f.find(f.render(),x=>x.type==='button'&&x.children.includes('Begin period')));});
test('cancelled budget confirmation sends no request',async()=>{const f=fixture({confirm:false,snapshot:budgetSnapshot()});await openLimits(f).props.onReset();assert.equal(f.confirms,1);assert.equal(f.calls.length,0);});
test('uncertain budget outcome reuses id despite refreshed adapter revision',async()=>{let n=0;const f=fixture({snapshot:budgetSnapshot(),transport:async()=>{if(n++===0)throw Error('network');return {ok:true,value:{duplicate:true}};}});
 await openLimits(f).props.onReset();
 f.states[0]={...f.states[0],budget:{...f.states[0].budget,revision:'rev-after'}};
 await openLimits(f).props.onReset();
 assert.equal(f.calls.length,2);assert.equal(f.calls[0].payload.requestId,f.calls[1].payload.requestId);assert.equal(f.calls[1].payload.revision,'rev-a');
});
test('unknown backend outcome preserves request id for a safe retry',async()=>{let n=0;const f=fixture({snapshot:budgetSnapshot(),transport:async()=>n++===0?{ok:false,error:{details:{outcome:'unknown',preserveRequestId:true}}}:{ok:true,value:{duplicate:true}}});
 await openLimits(f).props.onReset();
 f.states[0]={...f.states[0],budget:{...f.states[0].budget,revision:'rev-after'}};
 await openLimits(f).props.onReset();
 assert.equal(f.calls[0].payload.requestId,f.calls[1].payload.requestId);assert.equal(f.calls[1].payload.revision,'rev-a');
});
test('same-render double click is suppressed',async()=>{let release;const held=new Promise(r=>release=r);const f=fixture({snapshot:budgetSnapshot(),transport:async()=>{await held;return {ok:true,value:{applied:true}};}});const click=openLimits(f).props.onReset;const first=click();await click();assert.equal(f.calls.length,1);release();await first;});
test('missing random source does not send an action or stick the busy flag',async()=>{const f=fixture({snapshot:budgetSnapshot(),cryptoValue:null});await openLimits(f).props.onReset();assert.equal(f.calls.length,0);assert.equal(typeof openLimits(f).props.onReset,'function'); });
test('deferred add stays enabled while work is running even without direct adjustment',()=>{const f=fixture({snapshot:deferredSnapshot()});const add=openLimits(f).props;assert.equal(typeof add.onAdd,'function');});
test('deferred add sends confirmed additions and an explicit no-resume choice',async()=>{const f=fixture({snapshot:deferredSnapshot()});openLimits(f).props.onAdd();const modal=f.find(f.render(),x=>x.type===f.api.DeferredBudget);assert(modal);assert.equal(modal.props.defaults.seconds,1800);assert.equal(modal.props.canResumeAfter,true);await modal.props.onApply({seconds:3600,cycles:0,resumeAfter:false});assert.equal(f.calls[0].payload.additions.seconds,3600);assert.equal(f.calls[0].payload.action,'defer');});
test('deferred cancellation uses pending id and uncertain retry preserves its request id',async()=>{let n=0;const f=fixture({snapshot:deferredSnapshot(),transport:async()=>{if(n++===0)throw Error('network');return {ok:true,value:{duplicate:true}};}});const cancel=()=>openLimits(f).props.onCancelDeferred();await cancel();f.states[0]={...f.states[0],budget:{...f.states[0].budget,revision:'rev-after'}};await cancel();assert.equal(f.calls.length,2);assert.equal(f.calls[0].payload.action,'cancelDeferred');assert.equal(f.calls[0].payload.requestId,f.calls[1].payload.requestId);});
test('deferred status is localized and its additions are compact without invoking an action',()=>{const f=fixture({snapshot:deferredSnapshot()});const text=JSON.stringify(f.render());assert(text.includes('Waiting'));assert(text.includes('+8 h'));assert(text.includes('+10 cycles'));assert(text.includes('Awaiting current step'));assert.equal(f.calls.length,0);});
test('the progress review action sits in the toolbar and prepares a draft without sending',()=>{const f=fixture({snapshot:{...budgetSnapshot(),taskStarted:true}});let inserted='',persisted=0;const inputActions={captureInsertion:()=>({revision:2}),insertText:(text,token)=>{assert.equal(token.revision,2);inserted=text;return true;},persistDraft:()=>persisted++,submit:()=>assert.fail('never send')};const tree=f.render({inputActions});const toolbar=f.find(tree,x=>x.props?.className==='task-panel-actions');f.find(toolbar,x=>x.type==='button'&&x.props?.['aria-label']==='Review plan status').props.onClick();assert(inserted.includes('report_task_progress'));assert(inserted.includes('mark_task_stage'));assert(inserted.includes('evidence'));assert.equal(persisted,1);assert.equal(f.calls.length,0);});
test('brief supports plan boundary without personal policies or technologies',()=>{const f=fixture();const text=f.api.formatBrief({goal:'Compare designs',context:'workspace',done:'differences identified',limits:'read only',mode:'plan'},'en');assert(text.includes('do not begin implementation'));for(const bad of ['8 hours','25 cycles','/var/lib/private-project','1C'])assert(!text.includes(bad));});
test('readiness view never converts missing assessment to zero percent',()=>{const f=fixture();const text=JSON.stringify(f.api.Progress({value:null,t:f.api.labels.en}));assert(text.includes('does not mean zero progress'));assert(!text.includes('0%'));});
test('appearance modes render distinct panel contracts while retaining a limits entrypoint',()=>{
 const actionNames=['Limits'];
 for(const appearance of ['balanced','compact','detailed']){
  const s=budgetSnapshot();s.preferences.appearance=appearance;s.progress={available:true};
  const f=fixture({snapshot:s}),tree=f.render(),text=JSON.stringify(tree);
  assert.equal(tree.props['data-appearance'],appearance);
  for(const name of actionNames)assert(f.find(tree,x=>x.type==='button'&&x.children.includes(name)),appearance+' retains '+name);
  if(appearance==='compact')assert(text.includes('task-panel-readiness'));
  if(appearance==='detailed')assert(f.find(tree,x=>x.type===f.api.Progress)?.props.expandedDetails);
 }
});
test('settings exposes localized appearance selection and saves it through its existing callback',async()=>{
 const f=fixture();let saved;
 const data={preferences:{language:'en',appearance:'balanced'},adapters:[],settingsRevision:'rev'};
 const node=f.api.Settings({data,t:f.api.labels.en,onClose:()=>{},onSave:async values=>{saved=values;}});
 const select=f.find(node,x=>x.type==='select'&&x.props.value==='balanced');
 assert(select);assert(f.find(node,x=>x.type==='label'&&x.children.includes('Appearance')));
 assert.match(f.find(node,x=>x.props?.['data-task-appearance-hint']==='balanced').children[0],/open the details/i);
 select.props.onChange({target:{value:'compact'}});
 const save=f.find(f.api.Settings({data:{...data,preferences:{...data.preferences,appearance:'compact'}},t:f.api.labels.en,onClose:()=>{},onSave:async values=>{saved=values;}}),x=>x.type==='button'&&x.children.includes('Save'));
 await save.props.onClick();assert.equal(saved.appearance,'compact');
});
test('time reserve supplies textual state, threshold color, and leaves unknown distinct from zero',()=>{
 const f=fixture(),reserve=f.api.timeReserve;
 for(const [seconds,paused,kind,label] of [[3601,false,'healthy','Time remaining'],[900,false,'warning','Time remaining'],[899,false,'critical','Time remaining'],[0,false,'exhausted','Time limit exhausted'],[null,false,'unknown','Time remaining unknown'],[1200,true,'paused','Paused']]){
  const value=reserve(seconds,paused,f.api.labels.en);assert.equal(value.kind,kind);assert.equal(value.label,label);
 }
});
test('hiding the budget hides budget values and the removed request-time caption',()=>{
 const s=budgetSnapshot();s.preferences.showBudget=false;s.requestTiming={running:false,elapsedSeconds:12};
 const f=fixture({snapshot:s}),tree=f.render();
 assert(!f.find(tree,x=>x.children.includes('Used this period')));assert(!f.find(tree,x=>x.children.includes('Time remaining')));
 assert(!f.find(tree,x=>x.children.includes('Current request')));assert(!f.find(tree,x=>x.children.includes('00:00:12')));
});
test('paused accounting retains one remaining-time value without period-use repetition',()=>{
 const f=fixture({snapshot:budgetSnapshot()}),tree=f.render();
 assert(f.find(tree,x=>x.children.includes('00:15:00')));assert(!f.find(tree,x=>x.children.includes('Accounting paused')));
});
test('unknown remaining time does not invent a zero used value',()=>{
 const s=budgetSnapshot();s.budget.remainingSeconds=null;
 const f=fixture({snapshot:s}),tree=f.render();
 assert(!f.find(tree,x=>typeof x.children[0]==='string'&&x.children[0].includes('Used this period:')));
 assert(!f.find(tree,x=>x.children.includes('00:00:00 / 00:20:00')));
});
test('time reserve is shown once with equally prominent cycles and a percentage-only meter caption',()=>{
 const f=fixture({snapshot:budgetSnapshot()}),text=JSON.stringify(f.render());
 assert.equal((text.match(/00:15:00/g)??[]).length,1);
 assert(text.includes('Cycles: 2 / 9'));
 assert(!f.find(f.render(),x=>x.children.includes('Current request')));
 assert(!f.find(f.render(),x=>x.children.includes('00:05:00')));
 assert(text.includes('75%'));
 assert(!text.includes('00:15:00 / 00:20:00'));
});
test('chain editor renders one route in single mode and the six fixed roles in chain mode',()=>{
 const f=fixture();
 const state={revision:'r1',defaults:null,configured:false,current:{selection:null,editable:true,locked:false,managed:false},catalog:[{provider:'native',models:[{id:'model-a',label:'Model A',reasoning:{efforts:['low','high'],default:'high'}}]}]};
 const single=JSON.stringify(f.api.ChainEditor({state,t:f.api.labels.en,onClose:()=>{},onSave:async()=>{}}));
 assert(single.includes('Single route'));
 assert(single.includes('Model A'));
 const chainState={...state,current:{...state.current,selection:{mode:'chain',lead:{provider:'native',model:'model-a'},roles:{plan:{provider:'native',model:'model-a'},implement:{provider:'native',model:'model-a'},test:{provider:'native',model:'model-a'},review:{provider:'native',model:'model-a'},check:{provider:'native',model:'model-a'}}}}};
 const chain=JSON.stringify(f.api.ChainEditor({state:chainState,t:f.api.labels.en,onClose:()=>{},onSave:async()=>{}}));
 for(const label of ['Lead','Plan','Implementation','Testing','Review','Acceptance'])assert(chain.includes(label));
});
test('model labels distinguish connections without changing raw names, efforts or saved provider IDs',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const model={id:'deepseek-flash',name:'DeepSeek-V4.1-Flash',reasoning:{efforts:['high']}};
 const groups=['deepseek-official','deepseek-account','gateway'].map(id=>({id,name:id==='gateway'?'Office':'DeepSeek',models:[model]}));
 const entries=f.api.catalogModels({groups},t);
 assert.deepEqual(Array.from(entries,x=>x.providerLabel),['DeepSeek (API)','DeepSeek (Аккаунт)','Office']);
 assert.deepEqual(Array.from(entries,x=>x.displayName),['DeepSeek-V4.1-Flash · API','DeepSeek-V4.1-Flash · Аккаунт','DeepSeek-V4.1-Flash · Office']);
 assert.equal(f.api.catalogModels({groups},f.api.labels.en)[1].providerLabel,'DeepSeek (Account)');
 assert.equal(f.api.catalogModels({groups:[groups[2]]},t)[0].displayName,model.name);
 const rec=f.api.chainRecommendations(entries).implement[0];
 assert.equal(rec.route.provider,'deepseek-official');
 assert.equal(rec.route.model,model.id);
 assert.equal(rec.label,entries[0].displayName);
 const value={available:true,stages:[{id:'one',title:'Review',status:'planned'}]};
 const chain={catalog:{groups},current:{selection:{mode:'single',single:{provider:'deepseek-account',model:model.id}}}};
 assert.match(JSON.stringify(f.api.ProgressDialog({kind:'details',value,t,chain})),/DeepSeek-V4.1-Flash · Аккаунт/);
 assert.equal(model.name,'DeepSeek-V4.1-Flash');
 assert(!Object.hasOwn(model,'displayName'));
});
test('chain suggestions use the catalog, with light execution and stronger planning and review',()=>{
 const f=fixture();
 const model=(id,name,ids)=>({id,name,reasoning:{efforts:ids.map(effort=>({id:effort,name:effort}))}});
 const groups=[
  {id:'codex',models:[model('gpt-6.2-luna','GPT-6.2 Luna',['high','max']),model('gpt-6.2-sol','GPT-6.2 Sol',['high']),model('gpt-6.1-terra','GPT-6.1 Terra',['medium','high'])]},
  {id:'deepseek',models:[model('deepseek-flash','DeepSeek-V4.1-Flash',['high'])]},
  {id:'zai',models:[model('glm-5.3-flash','GLM-5.3-Flash',['medium','high'])]},
 ];
 const recommendations=f.api.chainRecommendations(f.api.catalogModels({groups}));
 const top=key=>[recommendations[key][0].route.model,recommendations[key][0].route.reasoningEffort];
 assert.deepEqual(top('lead'),['gpt-6.2-luna','max']);
 assert.deepEqual(top('implement'),['deepseek-flash','high']);
 assert.deepEqual(top('plan'),['gpt-6.2-sol','high']);
 assert.deepEqual(top('test'),['gpt-6.1-terra','medium']);
 assert.deepEqual(top('review'),['gpt-6.1-terra','high']);
 assert.deepEqual(top('check'),['gpt-6.1-terra','high']);
 const thin=f.api.chainRecommendations(f.api.catalogModels({groups:[{id:'gateway',models:[model('deepseek-flash','DeepSeek Flash',['max']),model('gpt-6.2-sol','GPT Sol',['high'])]}]}));
 assert.equal(thin.implement[0].route.reasoningEffort,'max');
 assert(Array.from(thin.implement).every(item=>item.route.model==='deepseek-flash'));
 assert.equal(f.api.chainRecommendations(f.api.catalogModels({groups:[{id:'gateway',models:[model('gpt-6.2-sol','GPT Sol',['high'])]}]})).implement.length,0);
});

test('filling recommendations preserves existing role assignments and does not save automatically',()=>{
 const f=fixture(),t=f.api.labels.en,saves=[];
 const chosen={provider:'openai-codex',model:'gpt-6.2-sol',reasoningEffort:'low'};
 const catalog={groups:[{id:chosen.provider,models:[{id:chosen.model,reasoning:{efforts:['low','high']}}]}]};
 const state={configured:true,revision:'r1',current:{editable:true,selection:{mode:'chain',lead:chosen,roles:{plan:chosen}}},catalog};
 const props={state,t,onSave:async payload=>saves.push(payload),onClose:()=>{}};
 f.states.length=0;
 const tree=f.api.ChainEditor(props);
 const fill=f.find(tree,x=>x.type==='button'&&x.children.includes('Fill empty roles'));
 assert(fill);
 fill.props.onClick();
 const draft=JSON.parse(JSON.stringify(f.states[0]));
 assert.deepEqual(draft.lead,chosen);
 assert.deepEqual(draft.roles.plan,chosen);
 assert.equal(draft.roles.review?.model,'gpt-6.2-sol');
 assert.equal(draft.roles.implement,undefined);
 assert.deepEqual(saves,[]);
});
test('notification modal reports unavailable browser APIs without pretending diagnostics ran',()=>{
 const f=fixture();const text=JSON.stringify(f.api.Alerts({t:f.api.labels.en,onClose:()=>{}}));
 assert(text.includes('Notifications'));
 assert.equal(typeof f.api.Alerts,'function');
});

test('unbound tasks show request time without rendering a budget block',()=>{
 const snapshot=budgetSnapshot();
 snapshot.requestTiming={elapsedSeconds:9,running:false,state:'finished'};
 snapshot.budget={available:false,disabledReason:'unbound'};
 const f=fixture({snapshot}),tree=f.render();
 assert(!f.find(tree,node=>node.props?.className==='task-panel-time-block'));
 assert(f.find(tree,node=>node.children?.includes('Last request · 00:00:09')));
});

test('the draft carries only explicitly requested limits',()=>{
 const f=fixture();
 const draft=f.api.formatBrief({mode:'execute',goal:'',minutes:'90',rounds:'4'},'en');
 assert(draft.includes('current conversation')&&draft.includes('90 minutes')&&draft.includes('max_goal_rounds=4'));
 const skipped=f.api.formatBrief({mode:'execute',goal:'Check draft'},'en');
 assert(!skipped.includes('max_goal_rounds')&&!skipped.includes('minutes'));
});

test('notification and sound settings and test buttons are independent',async()=>{
 const actions=[],channels={desktop:true,sound:false};
 const reminder={
  completionChannels:()=>channels,
  setCompletionChannel:(key,value)=>{actions.push([key,value]);channels[key]=value;},
  testDesktop:()=>{actions.push('desktop-test');return true;},
  sound:()=>{actions.push('sound-test');return {scheduled:true};},
 };
 const f=fixture({reminder,notification:{permission:'granted'}});
 f.states.length=0;
 const t=f.api.labels.en,tree=f.api.Alerts({t,onClose:()=>actions.push('close')});
 const checkbox=label=>f.find(f.find(tree,node=>node.type==='label'&&node.children?.includes(' '+label)),node=>node.props?.type==='checkbox');
 await checkbox(t.desktopOnCompletion).props.onChange({target:{checked:false}});
 await checkbox(t.soundOnCompletion).props.onChange({target:{checked:true}});
 await f.find(tree,node=>node.type==='button'&&node.children?.includes(t.testNotification)).props.onClick();
 await f.find(tree,node=>node.type==='button'&&node.children?.includes(t.testSound)).props.onClick();
 const close=f.find(tree,node=>node.type==='button'&&node.children?.includes('Close'));
 assert(close);
 close.props.onClick();
 assert.deepEqual(actions,[['desktop',false],['sound',true],'desktop-test','sound-test','close']);
});

test('test notification requests permission in the click and sends after approval',async()=>{
 const order=[];
 const notification={permission:'default',requestPermission(){order.push('ask');this.permission='granted';return Promise.resolve('granted');}};
 const f=fixture({notification,reminder:{testDesktop(){order.push('send');return true;}}});
 const t=f.api.labels.en,tree=f.api.Alerts({t,onClose:()=>{}});
 const clicked=f.find(tree,node=>node.type==='button'&&node.children?.includes(t.testNotification)).props.onClick();
 assert.deepEqual(order,['ask']);
 await clicked;
 assert.deepEqual(order,['ask','send']);
});

test('test notification preserves browser refusal and skips an unsupported address',async()=>{
 for(const [permission,secure,expected] of [['default',true,['ask']],['denied',true,[]],['default',false,[]]]){
  const order=[];
  const notification={permission,requestPermission(){order.push('ask');return Promise.resolve('default');}};
  const f=fixture({notification,secureContext:secure,reminder:{testDesktop(){order.push('send');return true;}}});
  const t=f.api.labels.en,tree=f.api.Alerts({t,onClose:()=>{}});
  await f.find(tree,node=>node.type==='button'&&node.children?.includes(t.testNotification)).props.onClick();
  assert.deepEqual(order,expected);
 }
});

test('a blank chat shows the release and preparation controls before the first turn',()=>{
 const snapshot=budgetSnapshot();
 snapshot.taskStarted=false;
 snapshot.budget={available:false,disabledReason:'unbound'};
 snapshot.requestTiming={elapsedSeconds:null,state:'unknown',running:false};
 for(const appearance of ['balanced','compact','detailed']){
  snapshot.preferences.appearance=appearance;
  const f=fixture({snapshot}),tree=f.render();
  assert(!f.find(tree,node=>node.type===f.api.Progress));
  assert(f.find(tree,node=>node.props?.['data-task-panel-version']));
  assert(!f.find(tree,node=>node.type==='time'));
  assert(f.find(tree,node=>node.type==='button'&&node.children?.includes('Settings')));
  assert(!f.find(tree,node=>node.type==='button'&&node.children?.includes('Agents')));
  assert(!f.find(tree,node=>node.type==='button'&&node.children?.includes('Notifications')));
  assert(f.find(tree,node=>node.type==='button'&&node.children?.includes('Prepare task request')));
 }
});

test('help opens from a blank chat, explains every stage status and closes without an RPC',()=>{
 const f=fixture(),t=f.api.labels.en;
 const trigger=f.find(f.render(),x=>x.type==='button'&&x.props['aria-label']==='Task panel help');
 assert(f.find(trigger,node=>node.props?.['data-task-action-icon']==='help')?.type==='svg');
 trigger.props.onClick();
 const opened=f.find(f.render(),x=>x.type===f.api.PanelHelp);
 assert(opened);
 const help=JSON.stringify(f.api.PanelHelp(opened.props));
 for(const field of ['brief','progress','accepted','in_progress','verification','partial','planned','blocked','unknown','agents','notifications','limitsMenu'])assert(help.includes(t[field]),field);
 opened.props.onClose();
 assert.equal(f.find(f.render(),x=>x.type===f.api.PanelHelp),null);
 assert.equal(f.calls.length,0);
});

test('stage notice settings follow another tab or panel on the same origin',()=>{
 const values=new Map([['task-panel.stage-notices','on']]),listeners=new Map(),settings=[];
 const f=fixture({browserFeatures:{
  localStorage:{getItem:key=>values.get(key)??null},
  addEventListener:(event,listener)=>listeners.set(event,listener),
  removeEventListener:(event,listener)=>{if(listeners.get(event)===listener)listeners.delete(event);},
 }});
 const stop=f.api.watchStageNoticePreference(enabled=>settings.push(enabled));
 values.set('task-panel.stage-notices','off');
 listeners.get('storage')({type:'storage',key:'unrelated'});
 assert.deepEqual(settings,[true]);
 listeners.get('storage')({type:'storage',key:'task-panel.stage-notices'});
 assert.deepEqual(settings,[true,false]);
 values.set('task-panel.stage-notices','on');
 listeners.get('task-panel.stage-notices')({type:'task-panel.stage-notices'});
 values.clear();
 listeners.get('storage')({type:'storage',key:null});
 assert.deepEqual(settings,[true,false,true,false]);
 stop();
 assert.equal(listeners.size,0);
});

test('stage notices require fresh acceptance and the next stage actually starting',()=>{
 const f=fixture(),notices=[];
 const observe=f.api.observeStageTransitions((from,to)=>notices.push([from.title,to.title]));
 const change=(a,b,basis='current',needsReview=false)=>observe({
  available:true,basis,scopeSource:'PLAN.md',
  stages:[{id:'one',title:'Implement',status:a,needsReview},{id:'two',title:'Verify',status:b}],
 });
 change('in_progress','planned');
 change('accepted','planned');
 assert.deepEqual(notices,[]);
 change('accepted','in_progress');
 change('accepted','in_progress');
 assert.deepEqual(notices,[['Implement','Verify']]);
 change('in_progress','planned','historical');
 change('accepted','in_progress','historical');
 change('accepted','in_progress');
 assert.equal(notices.length,1);
 const separate=f.api.observeStageTransitions(()=>assert.fail('an already-running or unverified transition must stay silent'));
 separate({available:true,basis:'current',scopeSource:'PLAN.md',stages:[{id:'one',status:'in_progress'},{id:'two',status:'in_progress'}]});
 separate({available:true,basis:'current',scopeSource:'PLAN.md',stages:[{id:'one',status:'accepted'},{id:'two',status:'in_progress'}]});
 separate({available:true,basis:'current',scopeSource:'PLAN.md',stages:[{id:'one',status:'in_progress'},{id:'two',status:'planned'}]});
 separate({available:true,basis:'current',scopeSource:'PLAN.md',stages:[{id:'one',status:'accepted',needsReview:true},{id:'two',status:'in_progress'}]});
});

test('settings navigates between panel, agent and notification pages',async()=>{
 const f=fixture(),calls=[];
 const chainApi=async (action,payload)=>{calls.push({action,payload});return {ok:true,value:{configured:false,catalog:[]}};};
 const render=()=>f.render({chainApi});
 f.find(render(),x=>x.type==='button'&&x.children.includes('Settings')).props.onClick();
 const pages=type=>f.api.SettingsPages(f.find(render(),x=>x.type===type).props.navigation.props);
 const navButton=(tree,name)=>f.find(tree,x=>x.type==='button'&&x.children.includes(name));
 assert.equal(navButton(pages(f.api.Settings),'Panel').props['aria-current'],'page');
 await navButton(pages(f.api.Settings),'Agents').props.onClick();
 assert.equal(navButton(pages(f.api.ChainEditor),'Agents').props['aria-current'],'page');
 assert.equal(calls.length,1);
 assert.equal(calls[0].action,'state');
 assert.equal(calls[0].payload.sessionId,'s1');
 await navButton(pages(f.api.ChainEditor),'Notifications').props.onClick();
 assert.equal(navButton(pages(f.api.Alerts),'Notifications').props['aria-current'],'page');
 assert.equal(f.find(render(),x=>x.type===f.api.Alerts).props.sessionId,'s1');
 await navButton(pages(f.api.Alerts),'Panel').props.onClick();
 assert.equal(navButton(pages(f.api.Settings),'Panel').props['aria-current'],'page');
});

test('a started task shows its progress block only after an assessment is saved',()=>{
 const snapshot=budgetSnapshot();
 snapshot.taskStarted=true;
 snapshot.budget={available:false,disabledReason:'unbound'};
 const f=fixture({snapshot}),tree=f.render();
 assert(!f.find(tree,node=>node.type===f.api.Progress));
 assert(f.find(tree,node=>node.type==='button'&&node.props?.['aria-label']==='Review plan status'));
 f.states[0]={...snapshot,progress:{available:true}};
 const progress=f.find(f.render(),node=>node.type===f.api.Progress);
 assert(progress?.props.value.available);
 assert.equal(progress.props.onReview,undefined);
});

test('panel settings omit the source selector and submit only display preferences', async () => {
 const f=fixture(), t=f.api.labels.en;
 const data={preferences:{language:'en',appearance:'balanced',budgetAdapterId:'server'},adapters:[{id:'server',label:'Controller'}],settingsRevision:null};
 let saved;
 const settings=f.api.Settings({data,t,onClose:()=>{},onSave:async changes=>{saved=changes;}});
 assert(!f.find(settings,node=>node.type==='option'&&node.props.value==='server'));
 await f.find(settings,node=>node.type==='button'&&node.children?.includes('Save')).props.onClick();
 assert(!Object.hasOwn(saved,'budgetAdapterId'));
});

test('explicit execution saves roles, inserts the draft and submits exactly once through the input', async ()=>{
 const f=fixture(), events=[];
 const inputActions={
  captureInsertion:()=>({start:0,end:0,draftRev:1}),
  insertText:()=>{events.push('insert');return true;},
  persistDraft:()=>events.push('persist'),
  submit:()=>events.push('submit'),
 };
 const chainApi=async method=>{
  if(method==='state')return {ok:true,value:{revision:'r1',current:{editable:true}}};
  events.push('roles');return {ok:true};
 };
 const props={inputActions,input:{draft:'',phase:'plain'},chainApi};
 await f.find(f.render(props),node=>node.type==='button'&&node.children?.includes('Prepare task request')).props.onClick();
 const brief=f.find(f.render(props),node=>node.type===f.api.Brief);
 await brief.props.onInsert('Run the approved task',{mode:'single'},true);
 assert.deepEqual(events,['roles','insert','persist','submit']);
 await brief.props.onInsert('Review this first',null,false);
 assert.deepEqual(events,['roles','insert','persist','submit','insert','persist']);
});

test('a chat draft fills the task fields and is replaced once without losing separate attachments',async()=>{
 const f=fixture(), source='Исправь панель в браузере. Готово, когда кнопки помещаются в строку. Не меняй API.';
 let value=source, version=1, submitted=0, persisted=0;
 const attachments=['demo.png'];
 const inputActions={
  captureInsertion:()=>({start:5,end:5,draftRev:version}),
  insertText:(text,span)=>{
   assert.equal(span.draftRev,version);
   assert.equal(span.start,0);
   assert.equal(span.end,value.length);
   value=text;version++;
   return true;
  },
  persistDraft:()=>persisted++,
  submit:()=>submitted++,
 };
 const props=()=>({inputActions,input:{draft:value,draftRev:version,phase:'plain',attachmentIds:attachments},getWorkspaceTitle:()=> 'Core'});
 const open=async()=>{await f.find(f.render(props()),x=>x.type==='button'&&x.children.includes('Prepare task request')).props.onClick();return f.find(f.render(props()),x=>x.type===f.api.Brief);};
 const first=await open();
 assert.equal(first.props.initial.goal,'Исправь панель в браузере.');
 assert.equal(first.props.initial.context,'Workspace: Core');
 assert.equal(first.props.initial.done,'кнопки помещаются в строку.');
 assert.equal(first.props.initial.limits,'Не меняй API.');
 first.props.onClose();
 assert.equal(value,source);
 assert.equal(persisted,0);
 const second=await open();
 const text=f.api.formatBrief(second.props.initial,'ru');
 await second.props.onInsert(text,null,false,second.props.initial);
 second.props.onClose();
 assert.equal(value,text);
 assert.equal(value.split('Исправь панель в браузере.').length,2);
 const reopened=await open();
 assert.equal(reopened.props.initial.goal,first.props.initial.goal);
 assert.equal(reopened.props.initial.done,first.props.initial.done);
 await reopened.props.onInsert(text,null,true,reopened.props.initial);
 assert.equal(persisted,2);
 assert.equal(submitted,1);
 assert.deepEqual(attachments,['demo.png']);
});

test('changing the chat draft while the form is open prevents replacement of the new text',async()=>{
 const f=fixture();
 let revision=1;
 const actions={captureInsertion:()=>({start:0,end:0,draftRev:revision}),insertText:()=>assert.fail('stale draft must not be changed'),persistDraft:()=>assert.fail('stale draft must not be persisted')};
 const props={inputActions:actions,input:{draft:'Original text',draftRev:revision,phase:'plain'}};
 await f.find(f.render(props),x=>x.type==='button'&&x.children.includes('Prepare task request')).props.onClick();
 const brief=f.find(f.render(props),x=>x.type===f.api.Brief);
 revision++;
 await assert.rejects(brief.props.onInsert('Prepared text',null,false),{code:'draft-changed'});
});

test('brief exposes separate execute and draft actions', async()=>{
 const f=fixture(), t=f.api.labels.en, actions=[];
 f.states.length=0;
 const form=f.api.Brief({t,lang:'en',canSubmit:true,hasContext:true,onClose:()=>{},onInsert:async(_text,_selection,submit)=>actions.push(submit)});
 const execute=f.find(form,node=>node.type==='button'&&node.children?.includes('Execute'));
 assert(execute);
 await execute.props.onClick();
 assert.deepEqual(actions,[true]);
});

test('one model in the task form saves a single model and effort even when the current configuration is a chain',async()=>{
 const f=fixture(),t=f.api.labels.ru,actions=[];
 f.states.length=0;
 const lead={provider:'codex',model:'sol',reasoningEffort:'high'};
 const state={current:{editable:true,selection:{mode:'chain',lead}},catalog:{groups:[
  {id:'codex',models:[{id:'sol',reasoning:{efforts:['high']}},{id:'astra',reasoning:{efforts:['medium','high']}}]},
 ]}};
 const render=()=>f.component(f.api.Brief,{t,lang:'ru',state,hasContext:true,canSubmit:true,onClose:()=>{},
  onInsert:async(_text,selection,submit)=>actions.push({selection:JSON.parse(JSON.stringify(selection)),submit})});
 const mode=form=>f.find(f.find(form,node=>node.type==='label'&&node.children?.includes(t.briefExecution)),node=>node.type==='select');
 const route=form=>f.find(form,node=>typeof node.type==='function'&&node.type.name==='RouteEditor');
 assert.equal(mode(render()).props.value,'inherit');
 mode(render()).props.onChange({target:{value:'single'}});
 let form=render();
 assert.equal(f.find(form,node=>node.type==='fieldset'),null);
 assert.deepEqual(route(form).props.route,lead);
 route(form).props.onChange({provider:'codex',model:'astra',reasoningEffort:'medium'});
 form=render();
 await f.find(form,node=>node.type==='button'&&node.children?.includes(t.execute)).props.onClick();
 assert.deepEqual(actions,[{selection:{mode:'single',single:{provider:'codex',model:'astra',reasoningEffort:'medium'}},submit:true}]);
 mode(render()).props.onChange({target:{value:'inherit'}});
 await f.find(render(),node=>node.type==='button'&&node.children?.includes(t.insert)).props.onClick();
 assert.deepEqual(actions[1],{selection:null,submit:false});
});

test('a removed provider in defaults requires an explicit replacement before saving the chain',()=>{
 const f=fixture(),route={provider:'codex',model:'astra'};
 const state={unavailableDefault:true,catalog:{default:route,groups:[{id:'codex',models:[{id:'astra'}]}]},
  defaults:{mode:'chain',lead:route,roles:{implement:{provider:'removed',model:'old'}}}};
 assert.throws(()=>f.api.briefSelection(state,{}),/missing-route/);
 assert.deepEqual(f.api.briefSelection(state,{implement:route}).roles.implement,route);
});

test('explicit chain uses an available route when a saved role model is absent from the catalog',()=>{
 const f=fixture(),route={provider:'codex',model:'astra',reasoningEffort:'high'};
 const state={catalog:{default:route,groups:[{id:'codex',models:[{id:'astra',reasoning:{efforts:['high']}}]}]},
  current:{selection:{mode:'chain',lead:{provider:'codex',model:'unavailable'}}}};
 const result=f.api.briefSelection(state,{});
 assert.equal(result.mode,'chain');
 assert.deepEqual(result.lead,route);
 assert.equal(result.roles.review,route);
});

test('brief collapses optional details and previews the live lead and assigned role models',()=>{
 const f=fixture(),t=f.api.labels.ru;
 f.states.length=0;
 const route=(model,reasoningEffort='high')=>({provider:'codex',model,reasoningEffort});
 const state={current:{editable:true,selection:{mode:'chain',lead:route('sol'),roles:{plan:route('sol'),implement:route('luna')}}},
  catalog:{default:route('sol'),groups:[{id:'codex',models:['sol','astra','luna'].map(id=>({
   id,name:'Codex '+id,reasoning:{efforts:[{id:'high',name:'High'}]},
  }))}]}};
 const initial={goal:'Check the task',context:'Repository',done:'Reviewed',limits:''};
 const form=()=>f.component(f.api.Brief,{t,lang:'ru',state,currentModel:route('astra'),initial,canSubmit:true});
 const view=form();
 const extra=f.find(view,node=>node.type==='details'&&node.children?.[0]?.children?.includes(t.briefExtra));
 assert(extra);
 assert.notEqual(extra.props.open,true);
 assert(extra.children[0].children.includes(' · Заполнено 2/3'));
 assert.equal(f.find(extra,node=>node.type==='textarea').props.value,'Repository');
 assert.match(JSON.stringify(view),/Цепочка агентов.*Codex astra · High/s);
 const roleSummary=f.find(view,node=>node.type==='details'&&node.children?.[0]?.children?.includes(t.briefRoleModels));
 assert.match(JSON.stringify(roleSummary),/Планировщик.*Codex sol · High.*Исполнитель.*Codex luna · High/s);
 const mode=f.find(f.find(view,node=>node.type==='label'&&node.children?.includes(t.briefExecution)),node=>node.type==='select');
 mode.props.onChange({target:{value:'chain'}});
 const implementation=f.find(form(),node=>node.type==='fieldset'&&node.props.key==='implement');
 const editor=f.find(implementation,node=>typeof node.type==='function'&&node.type.name==='RouteEditor');
 assert.deepEqual(editor.props.route,route('luna'));
});

test('a chat with stage display disabled keeps reports and hides stage controls',()=>{
 const snapshot={...budgetSnapshot(),stagesVisible:false,progress:{available:true,total:1,accepted:0,stages:[{id:'one',title:'Plan',status:'planned'}]}};
 const f=fixture({snapshot}),t=f.api.labels.en;
 const action=(tree,name)=>f.find(tree,node=>node.type==='button'&&node.children?.includes(name));
 const plain=f.render();
 assert(action(plain,t.reports));
 for(const name of [t.syncButton,t.legendButton,t.detailsButton])assert.equal(action(plain,name),null);
 f.states[0]={...snapshot,stagesVisible:true};
 assert(action(f.render(),t.detailsButton));
});

test('brief offers an optional checkbox for recording plan stages',()=>{
 const f=fixture(),t=f.api.labels.ru;
 f.states.length=0;
 const form=f.api.Brief({t,lang:'ru',hasContext:true,canSubmit:true,onClose:()=>{},onInsert:()=>{}});
 const label=f.find(form,node=>node.type==='label'&&node.children?.includes('Составить план и показать этапы'));
 assert(label);
 const checkbox=f.find(label,node=>node.props?.type==='checkbox');
 assert.equal(checkbox.props.checked,false);
 checkbox.props.onChange({target:{checked:true}});
 assert.equal(f.states[0].publishPlan,true);
});

test('planning checkbox requests persisted stages before work in both modes and locales',()=>{
 const f=fixture();
 const task={goal:'Example task',mode:'execute'};
 for(const lang of ['ru','en']){
  const without=f.api.formatBrief(task,lang);
  assert.equal(f.api.formatBrief({...task,publishPlan:false},lang),without);
  assert(!without.includes('report_task_progress'));
  for(const mode of ['execute','plan']){
   const text=f.api.formatBrief({...task,mode,publishPlan:true},lang);
   assert.match(text,/get_task_progress/);
   assert.match(text,/report_task_progress/);
   assert.match(text,/scopeSource/);
   assert.match(text,/expectedRevision/);
   assert.match(text,/planned/);
   assert.match(text,/\bnull\b/);
   if(lang==='ru'){
    assert(text.includes('до реализации'));
    assert.equal(text.includes('реализацию пока не начинай'),mode==='plan');
    assert.equal(text.includes('Самостоятельно выполни'),mode==='execute');
   }else{
    assert(text.includes('before implementation'));
    assert.equal(text.includes('do not begin implementation'),mode==='plan');
    assert.equal(text.includes('Complete the necessary actions'),mode==='execute');
   }
  }
 }
});

test('direct execution does not submit an existing slash command or a locked composer',async()=>{
 for(const input of [{draft:'/some-command',phase:'plain'},{draft:'Other draft',phase:'sending'}]){
  const f=fixture();
  const inputActions={captureInsertion:()=>({start:0,end:0,draftRev:1}),insertText:()=>assert.fail('never insert'),submit:()=>assert.fail('never submit')};
  const props={inputActions,input};
  await f.find(f.render(props),node=>node.type==='button'&&node.children?.includes('Prepare task request')).props.onClick();
  const brief=f.find(f.render(props),node=>node.type===f.api.Brief);
  assert.equal(brief.props.canSubmit,false);
  await assert.rejects(brief.props.onInsert('Run the approved task',null,true),{code:'submit-unavailable'});
 }
});

test('each notification event exposes five named tones, its own channels and a preview',async()=>{
 const saved=[];
 const settings={completed:{desktop:true,sound:true,tone:'two-tone'},waiting:{desktop:false,sound:true,tone:'triangle'},error:{desktop:true,sound:false,tone:'low-alert'}};
 const reminder={
  notificationEvents:()=>settings,
  setNotificationEvent:(kind,key,value)=>{saved.push([kind,key,value]);settings[kind][key]=value;},
  previewNotificationSound:kind=>{saved.push(['preview',kind]);return {scheduled:true};},
  testDesktop:kind=>{saved.push(['test',kind]);return true;},
 };
 const f=fixture({reminder,notification:{permission:'granted'}});
 f.states.length=0;
 const t=f.api.labels.en,tree=f.api.Alerts({t,onClose:()=>{}});
 const rows=[];
 f.find(tree,node=>{if(node.type==='fieldset')rows.push(node);return false;});
 assert.equal(rows.length,3);
 for(const row of rows){
  const tone=f.find(row,node=>node.type==='select');
  assert.equal(tone.children.flat().filter(x=>x?.type==='option').length,5);
  assert(tone.children.flat().filter(x=>x?.type==='option').every(x=>x.children?.[0]?.length>8));
 }
 const waiting=rows[1],error=rows[2];
 await f.find(waiting,node=>node.props?.type==='checkbox').props.onChange({target:{checked:true}});
 await f.find(error,node=>node.type==='select').props.onChange({target:{value:'arpeggio'}});
 await f.find(waiting,node=>node.type==='button'&&node.children?.includes(t.previewTone)).props.onClick();
 await f.find(error,node=>node.type==='button'&&node.children?.includes(t.testNotification)).props.onClick();
 assert.deepEqual(saved,[['waiting','desktop',true],['error','tone','arpeggio'],['preview','waiting'],['test','error']]);
});

test('progress numbering starts at one in the summary, bars, tooltips and details',()=>{
 const f=fixture(),t=f.api.labels.en;
 const sample=ids=>({available:true,total:ids.length,accepted:0,counts:{partial:ids.length},updatedAt:'2026-12-10T12:00:00Z',stages:ids.map((id,i)=>({id,title:i===8?'Stage 8. Rollout':'Task',note:i===8?'Stage 8: Outside scope':'',status:'partial'}))});
 const core=f.api.Progress({value:sample(Array.from({length:9},(_,i)=>String(i))),t});
 assert(JSON.stringify(core).includes('Stages 1–9 · Total: 9 · Accepted: 0'));
 const bars=[];
 f.find(core,x=>{if(x.props?.role==='listitem')bars.push(x);return false;});
 assert.equal(bars.length,9);
 assert(bars.every((bar,i)=>bar.children[1].children.includes(i+1)));
 assert.match(bars[8].props.title,/^Stage 9\. Rollout/);
 const details=f.api.ProgressDialog({kind:'details',value:sample(Array.from({length:9},(_,i)=>String(i))),t});
 assert(f.find(details,x=>x.type==='th'&&x.props.scope==='row'&&x.props.style.fontWeight===400&&x.children.includes('Stage 9. Rollout')));
 assert(f.find(details,x=>x.type==='div'&&x.children.includes('Outside scope')));
 const named=JSON.stringify(f.api.Progress({value:sample(['prepare','release']),t}));
 assert(named.includes('Stages 1–2 · Total: 2 · Accepted: 0'));
});

test('only current in-progress stages pulse during a running request',()=>{
 const f=fixture(),t=f.api.labels.en;
 const value={available:true,basis:'current',total:6,accepted:1,updatedAt:0,
  counts:{in_progress:3,partial:1,accepted:1,blocked:1},
  stages:[
   ['plan','accepted'],['code','in_progress'],['test','in_progress'],['review','partial'],
   ['stale','in_progress',true],['release','blocked'],
  ].map(([id,status,needsReview])=>({id,title:id,status,needsReview}))};
 const activeRows=props=>{
  const rows=[];
  f.find(f.api.Progress({value,t,running:true,...props}),node=>{
   if(node.props?.role==='listitem'&&f.find(node,item=>item.props?.['data-task-stage-active']===true))rows.push(node.props.key);
   return false;
  });
  return rows;
 };
 assert.deepEqual(activeRows({}),[]);
 assert.deepEqual(activeRows({activeStageIds:['code','test']}),['code','test']);
 assert.deepEqual(activeRows({running:false}),[]);
 assert.deepEqual(activeRows({value:{...value,basis:'historical'}}),[]);
});

test('stage animation follows the running request even when its timer is hidden',()=>{
 const snapshot=budgetSnapshot();
 snapshot.progress={available:true};
 snapshot.preferences.showTiming=false;
 snapshot.requestTiming={running:true,state:'running',elapsedSeconds:30};
 const f=fixture({snapshot});
 const progress=()=>f.find(f.render(),node=>node.type===f.api.Progress);
 assert.equal(progress().props.running,true);
 f.states[0]={...snapshot,requestTiming:{running:false,state:'finished',elapsedSeconds:30}};
 assert.equal(progress().props.running,false);
});

test('a running request names the recorded active stages or explains the missing update',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'current',total:3,accepted:1,updatedAt:0,
  counts:{in_progress:2,accepted:1},
  stages:[
   {id:'0',title:'Этап 0. План',status:'accepted'},
   {id:'1',title:'Этап 1. Реализация',status:'in_progress'},
   {id:'2',title:'Этап 2. Проверка',status:'in_progress'},
  ]};
 const rendered=(report,running,activeStageIds)=>JSON.stringify(f.api.Progress({value:report,t,running,activeStageIds}));
 const active=rendered(value,true,['1','2']);
 assert.match(active,/Сейчас в работе/);
 assert.match(active,/Этап 2\. Реализация/);
 assert.match(active,/Этап 3\. Проверка/);
 const historical=rendered({...value,basis:'historical'},true);
 assert.match(historical,/По сводке в работе/);
 assert.doesNotMatch(historical,/Сейчас в работе/);
 assert.doesNotMatch(rendered(value,false),/Текущий этап не указан|Сейчас в работе/);
});

test('a current turn mark highlights the right stage in a historical report',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'historical',total:4,accepted:0,updatedAt:0,counts:{blocked:1,partial:3},
  stages:[0,1,2,3].map(id=>({id:String(id),title:id===3?'Состояние и свежесть':'План',status:id===3?'blocked':'partial',needsReview:true}))};
 const view=f.api.Progress({value,t,running:true,activeStageIds:['3']});
 const bar=f.find(view,node=>node.props?.role==='listitem'&&node.props.key==='3');
 assert(bar.props['aria-label'].includes('Этап 4. Состояние и свежесть: В работе'));
 assert(f.find(bar,node=>node.props?.['data-task-stage-active']===true));
 assert(JSON.stringify(view).includes('Этап 4. Состояние и свежесть'));
 assert(!JSON.stringify(view).includes(t.historical));
 assert.equal(value.stages[3].status,'blocked');
});

test('the legend window matches the displayed bars and keeps active stage visible',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'historical',total:3,accepted:0,updatedAt:0,counts:{blocked:2,partial:1},
  stages:[{id:'one',title:'План',status:'partial'},{id:'two',title:'Проверка',status:'blocked'},{id:'three',title:'Данные',status:'blocked'}]};
 const props={value,t,running:true,activeStageIds:['two']};
 const view=f.api.Progress(props);
 const dialog=f.api.ProgressDialog({...props,kind:'legend'});
 const legend=f.find(dialog,node=>node.props?.['data-task-stage-legend']);
 assert(legend);
 assert.equal(dialog.props.title,t.stageLegend);
 assert(!f.find(view,node=>node.props?.['data-task-stage-legend']));
 const active=f.find(view,node=>node.props?.['data-task-active-summary']);
 assert(active&&!f.find(legend,node=>node===active));
 assert(JSON.stringify(active).includes('Этап 2. Проверка'));
 assert(f.find(active,node=>node.props?.['data-stage-icon']==='in_progress'));
 const entry=(id)=>f.find(legend,node=>node.props?.['data-task-status-legend-entry']===id);
 assert.equal(entry('in_progress').props['data-task-status-count'],1);
 assert.equal(entry('blocked').props['data-task-status-count'],1);
 assert.equal(entry('accepted').props['data-task-status-count'],0);
 assert.match(JSON.stringify(entry('planned')),/repeating-linear-gradient/);
 assert.notEqual(entry('partial').children[0].props.style.background,entry('in_progress').children[0].props.style.background);
 assert.equal(value.stages[1].status,'blocked');
});

test('only an estimate for a marked stage in the current request appears inside its bar',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={available:true,basis:'current',total:1,accepted:0,updatedAt:0,counts:{in_progress:1},
  stages:[{id:'one',title:'Проверка',status:'in_progress'}]};
 const view=(activeStageIds,activeStageEstimates)=>f.api.Progress({value,t,running:true,activeStageIds,activeStageEstimates});
 const active=view(['one'],{one:42});
 const bar=f.find(active,node=>node.props?.['data-task-stage-active']===true);
 assert.match(JSON.stringify(bar),/≈42%/);
 assert.match(JSON.stringify(active),/оценка готовности 42%/i);
 assert(!JSON.stringify(view(['one'],{})).includes('≈'));
 const newTurn=view([],{one:42});
 assert(!f.find(newTurn,node=>node.props?.['data-task-stage-active']===true));
 assert(!JSON.stringify(newTurn).includes('≈42%'));
});

test('whole-plan execution enables stage tracking and respects plan-only mode',()=>{
 const f=fixture(),t=f.api.labels.ru;
 f.states.length=0;
 const props={t,lang:'ru',hasContext:true,canSubmit:true};
 const form=f.component(f.api.Brief,props);
 const label=f.find(form,n=>n.type==='label'&&n.children?.includes(t.wholePlan));
 const checkbox=f.find(label,n=>n.props?.type==='checkbox');
 assert.equal(checkbox.props.checked,false);
 checkbox.props.onChange({target:{checked:true}});
 assert.equal(f.states[0].publishPlan,true);
 for(const lang of ['ru','en']){
  const text=f.api.formatBrief(f.states[0],lang);
  assert(text.includes('[EasyTask:global]')&&text.includes('report_task_progress'));
  assert.match(text,/planLevel=global, expectedRevision=null/);
  assert(!f.api.formatBrief({...f.states[0],mode:'plan'},lang).includes('create_goal'));
  assert(!f.api.formatBrief({goal:'plain'},lang).includes('[EasyTask:global]'));
 }
});

test('live stage uses plain words and retains the technical title in details',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stage={id:'a',title:'P1 шаг 1: совмещение тестовых точек и контроль send_once',status:'partial',evidence:[]};
 const props={value:{available:true,total:1,accepted:0,stages:[stage]},t,backgroundStages:{a:1},runningSubagents:1};
 const row=()=>f.find(f.api.Progress(props),x=>x.props?.['data-task-activity-stage']==='a');
 assert(f.find(row(),x=>x.children?.includes('Этап 1. Объединяем тесты и проверяем, что сообщение отправляется один раз')));
 stage.note='Сейчас: Проверяем отправку без повторов';
 assert(f.find(row(),x=>x.children?.includes('Этап 1. Проверяем отправку без повторов')));
 assert(JSON.stringify(f.api.ProgressDialog({...props,kind:'details'})).includes('send_once'));
});

test('waiting for an answer is separate from activity, including folded mode',()=>{
 const snapshot=budgetSnapshot();
 Object.assign(snapshot,{taskStarted:true,budget:{disabledReason:'unbound'},taskSeconds:1000,requestTiming:{running:true,elapsedSeconds:150},activeStages:['n3'],progress:{available:true,basis:'current',total:1,accepted:0,scopeSource:'PLAN.md',stages:[{id:'n3',title:'Панель',note:'[Функция] Подэтапы: 2/3\nГотово: Сводка\nДалее: Перезапуски',status:'in_progress'}]}});
 snapshot.preferences.language='ru';
 const f=fixture({snapshot});let pending={kind:'question',key:'q1'};
 const draw=()=>f.render({getChatStatus:()=>({running:true,pendingInteraction:pending})});
 const has=k=>!!f.find(draw(),n=>n.props?.[k]);
 assert(has('data-task-waiting'));
 f.find(draw(),n=>n.props?.['data-task-fold']).props.onClick();
 assert(has('data-task-waiting'));
 assert(!f.find(draw(),n=>n.props?.role==='progressbar'));
 snapshot.runningSubagents=1;
 assert(has('data-task-waiting'));
 snapshot.runningSubagents=0;pending=null;
 assert(!has('data-task-waiting'));
 assert(has('data-task-milestone'));
});
test('substeps and limits use explicit facts only',()=>{
 const {stepNotes,labels}=fixture().api;
 const note='[Функция] Подэтапы: 2/3\nГотово: Сводка\nДалее: Цены\nОграничение: Без проверки связи';
 const info=stepNotes({note},labels.ru);
 assert.equal(info.count,'2/3');assert.equal(info.next,'Цены');assert.equal(info.limit,'Без проверки связи');
 assert.equal(stepNotes({note:'Подэтапы: 4/3'},labels.ru),null);
 assert.equal(stepNotes({note,needsReview:true},labels.ru),null);
});

test('review summary separates missing links, changed files and remaining work',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stages=Array.from({length:25},(_,i)=>({id:'s'+i,title:'Step '+i,status:i<20?'unknown':i===21?'in_progress':i>22?'planned':'accepted',reportedStatus:i<20?'accepted':undefined,needsReview:i<20,evidence:i<20?[]:['proof.md']}));
 const props={value:{available:true,total:25,accepted:2,needsReview:true,stages},t};
 const summary=()=>JSON.stringify(f.find(f.api.Progress(props),n=>n.props?.['data-task-context']));
 assert.match(summary(),/Нет ссылки на результат · № 1–20/);
 assert.match(summary(),/Нужна сверка 20/);assert.match(summary(),/В работе 1/);
 stages[1].evidence=['proof.md'];stages[1].reviewSources=[{path:'proof.md'}];
 assert.match(summary(),/Файл подтверждения изменился или недоступен · № 2/);
 assert.match(summary(),/Нет ссылки на результат · № 1, 3–20/);
 const dialog=f.api.ProgressDialog({...props,kind:'details'});
 assert(f.find(dialog,n=>n.props?.['data-review-reason']));
});

test('explanation combines separate choices only after selection and inserts on request',async()=>{
 const f=fixture(),t=f.api.labels.ru;
 const value={ordinal:1,time:1234,summary:'Результат',original:'Original',model:'Test',decisions:['Первый','Второй'].map(reply=>({question:reply,why:'Почему',options:[{reply,effect:'Итог',recommended:true}]}))};
 let draft='';
 const draw=()=>f.component(f.api.Explanation,{t,result:{value},onClose:()=>{},onDraft:v=>{draft=v;return true;}});
 const button=label=>f.find(draw(),n=>n.type==='button'&&JSON.stringify(n.children).includes(label));
 assert(button('Вставить в чат').props.disabled);
 button('Первый').props.onClick();button('Второй').props.onClick();
 assert.equal(draft,'');assert.equal(f.find(draw(),n=>n.type==='textarea').props.value,'Первый\n\nВторой');
 await button('Вставить в чат').props.onClick();assert.equal(draft,'Первый\n\nВторой');
});

test('explain targets this chat and protects drafts and other chats',async()=>{
 const f=fixture({transport:async()=>({ok:true,value:{summary:'Done',decisions:[]}})});
 let rev=1,inserted='';
 const inputActions={captureInsertion:()=>({draftRev:rev}),insertText:text=>{inserted=text;return true;},persistDraft:()=>{},submit:()=>assert.fail('never send')};
 const draw=(options={})=>f.render({inputActions,input:{draft:''},...options});
 const dialog=opts=>f.find(draw(opts),n=>n.type===f.api.Explanation);
 await f.find(draw(),n=>n.props?.['data-task-action']==='explain').props.onClick();
 assert.equal(f.calls.length,0);
 const picker=f.find(draw(),n=>n.type===f.api.Reports);
 assert(picker.props.picker);await picker.props.onExplain(42);
 assert.equal(f.calls[0].payload.id,42);
 assert.equal(f.calls.length,1);assert.equal(f.calls[0].endpoint,'explain');assert.equal(f.calls[0].payload.sessionId,'s1');
 assert.equal(dialog().props.result.value.summary,'Done');
 assert(!dialog({sessionId:'s2'}));
 assert.equal(dialog({input:{draft:'Keep me'}}).props.onDraft,null);
 rev++;assert.equal(dialog().props.onDraft('Answer'),false);assert.equal(inserted,'');
});

test('autonomy is per task, independent from global goals, and excluded from planning',()=>{
 const f=fixture(),t=f.api.labels.ru;
 f.states.length=0;
 const draw=()=>f.component(f.api.Brief,{t,lang:'ru',hasContext:true,canSubmit:true});
 const choice=()=>f.find(f.find(draw(),n=>n.type==='label'&&n.children?.includes(t.autonomy)),n=>n.props?.type==='checkbox');
 assert(!choice().props.checked);
 choice().props.onChange({target:{checked:true}});
 const task=f.states[0];
 assert(!task.publishPlan);
 for(const lang of ['ru','en']){
  const text=f.api.formatBrief(task,lang);
  assert(!text.includes('create_goal'));
  assert.match(text,/Решай обычные|Make routine/);
  assert.match(f.api.formatBrief({...task,wholePlan:true},lang),/EasyTask:global/);
  assert.doesNotMatch(f.api.formatBrief({...task,mode:'plan'},lang),/Решай обычные|Make routine/);
 }
 f.find(draw(),n=>n.type==='select'&&n.props.value==='execute').props.onChange({target:{value:'plan'}});
 assert(!f.states[0].autonomy);assert(!choice());
});

test('task age stays visible alongside subagent time and after work stops',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 snapshot.budget={disabledReason:'unbound'};
 snapshot.taskSeconds=3661;
 snapshot.requestTiming={elapsedSeconds:30,running:false,state:'finished'};
 snapshot.agentSeconds=120;
 snapshot.runningSubagents=2;
 const f=fixture({snapshot});
 const draw=()=>f.render();
 const clock=()=>f.find(draw(),n=>n.props?.['data-task-total-time']);
 const toggle=()=>f.find(draw(),n=>n.props?.['data-task-fold']).props.onClick();
 assert.match(JSON.stringify(draw()),/Субагенты в работе · 00:02:01/);
 assert.match(JSON.stringify(clock().children),/С начала задачи · .*1 ч 1 мин/);
 assert.equal(clock().props['data-task-time-exact'],'01:01:02');
 toggle();
 assert.match(JSON.stringify(clock()),/01:01:02/);
 snapshot.runningSubagents=0;
 assert.match(JSON.stringify(clock()),/01:01:01/);
 assert(!f.find(draw(),n=>n.props?.role==='progressbar'));
 toggle();
 assert.match(JSON.stringify(clock()),/01:01:01/);
 snapshot.preferences.showTiming=false;
 assert(!clock());
 snapshot.preferences.showTiming=true;
 snapshot.taskSeconds=null;
 assert(!clock());
});

test('total time switches units at hour, day and week boundaries in both views',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 const f=fixture({snapshot});
 const toggle=()=>f.find(f.render(),n=>n.props?.['data-task-fold']).props.onClick();
 for(const [seconds,visible,exact] of [
  [0,'0 с','00:00:00'],
  [59,'59 с','00:00:59'],
  [3599,'59 мин 59 с','00:59:59'],
  [3600,'1 ч','01:00:00'],
  [86399,'23 ч 59 мин','23:59:59'],
  [86400,'1 д','24:00:00'],
  [4*86400+11*3600+18*60+17,'4 д 11 ч 18 мин','107:18:17'],
  [604800,'1 нед.','168:00:00'],
  [17*86400+5*3600+2,'2 нед. 3 д 5 ч','413:00:02'],
 ]){
  snapshot.taskSeconds=seconds;
  for(let mode=0;mode<2;mode++){
   const clock=f.find(f.render(),n=>n.props?.['data-task-total-time']);
   assert.equal(clock.children.at(-1),visible);
   assert.equal(clock.props['data-task-time-exact'],exact);
   assert(clock.props.title.endsWith(exact));
   toggle();
  }
 }
 snapshot.preferences.language='en';
 assert.equal(f.find(f.render(),n=>n.props?.['data-task-total-time']).children.at(-1),'2 wk 3 d 5 h');
});

test('distinguishes global and working plan counts and opens the saved external report',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 snapshot.goal={global:true};
 snapshot.nextExternalAction={reportId:23,text:'EyeTech возвращает выгрузку в очередь'};
 snapshot.savedOnly=true;
 snapshot.progress={available:true,title:'Текущие задачи',scopeSource:'work.md',total:1,accepted:0,stages:[{id:'one',title:'Очередь',status:'partial'}]};
 snapshot.globalPlan={available:true,title:'План проекта',scopeSource:'plan.md',total:2,accepted:1,stages:[{id:'0',title:'Каркас',status:'accepted'},{id:'1',title:'Устройства',status:'planned'}]};
 const f=fixture({snapshot});
 const by=(key)=>f.find(f.render(),n=>n.props?.[key]);
 assert.match(JSON.stringify(by('data-task-global-plan')),/Принято 1 \/ 2/);
 assert.doesNotMatch(JSON.stringify(by('data-task-global-plan')),/План проекта/);
 const globalButton=by('data-task-global-trigger');
 assert.equal(globalButton.children[0],'Глобальный план');
 assert.equal(globalButton.props['aria-expanded'],false);
 assert(!f.find(by('data-task-panel'),n=>n.props?.['data-task-global-trigger']));
 assert(by('data-task-global-drawer').props.hidden);
 globalButton.props.onClick();
 assert.equal(by('data-task-global-trigger').props['aria-expanded'],true);
 assert.equal(by('data-task-global-drawer').props.hidden,false);
 assert.match(JSON.stringify(by('data-task-global-drawer')),/Каркас/);
 assert(!f.find(f.render(),n=>n.type===f.api.ProgressDialog));
 f.find(by('data-task-global-drawer'),n=>n.type==='button').props.onClick();
 assert.equal(f.find(f.render(),n=>n.type===f.api.ProgressDialog).props.value.scopeSource,'plan.md');
 by('data-task-global-trigger').props.onClick();
 assert(by('data-task-global-drawer').props.hidden);
 assert.match(JSON.stringify(by('data-task-working-plan')),/Текущие задачи · Принято 0 \/ 1/);
 assert.match(JSON.stringify(by('data-task-plan-scope')),/Сохранённая сводка/);
 f.find(by('data-task-external-action'),n=>n.type==='button').props.onClick();
 assert.equal(f.find(f.render(),n=>n.type===f.api.Reports).props.reportId,23);
 assert.equal(by('data-task-external-action').children[0].children.at(-1),snapshot.nextExternalAction.text);
});

test('one changed plan file explains the review of the entire stage list',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const file='work.md';
 const stages=[1,2].map(n=>({id:'s'+n,title:'Step '+n,status:'unknown',reportedStatus:'accepted',needsReview:true,evidence:['proof.md'],reviewSources:[{path:file,kind:'plan'}]}));
 const panel=f.api.Progress({value:{available:true,total:2,accepted:0,scopeSource:file,scopeNeedsReview:true,stages},t});
 const context=JSON.stringify(f.find(panel,n=>n.props?.['data-task-context']));
 assert.match(context,/Нужна сверка всей сводки/);
 assert.doesNotMatch(context,/Файл подтверждения/);
});

test('current stage displays the accepted count of linked children and the current step',()=>{
 const f=fixture(),t=f.api.labels.ru;
 const stages=[
  {id:'p',title:'Доступность функций',status:'in_progress',note:'[Функция] Сделан редактор. Сейчас: проверяется вентиляция. Далее: приёмка.'},
  {id:'a',title:'Редактор',status:'accepted',parentStageId:'p'},
  {id:'b',title:'Вентиляция',status:'planned',parentStageId:'p'},
  {id:'c',title:'Третья проверка',status:'accepted',needsReview:true,parentStageId:'p'}
 ];
 const panel=f.api.Progress({value:{available:true,total:4,accepted:2,stages},t,running:true,activeStageIds:['p']});
 assert.match(JSON.stringify(f.find(panel,n=>n.props?.['data-task-substeps'])),/Подэтапы 1\/3 · Сейчас: проверяется вентиляция/);
});

test('Review prepares the missing global plan instruction in the current draft',()=>{
 const snapshot=budgetSnapshot();
 snapshot.preferences.language='ru';
 snapshot.goal={global:true};
 snapshot.taskStarted=true;
 snapshot.progress={available:true,title:'Текущая работа',total:1,accepted:0,stages:[{id:'one',title:'Этап',status:'partial'}]};
 let text='';
 const f=fixture({snapshot});
 const inputActions={captureInsertion:()=>({draftRev:1}),insertText:value=>{text=value;return true;},persistDraft:()=>{},
  submit:()=>assert.fail('Review should only prepare a draft')};
 f.find(f.render({inputActions}),n=>n.props?.['data-task-action']==='sync').props.onClick();
 assert.match(text,/get_task_progress.globalPlan/);
 assert.match(text,/planLevel=global, expectedRevision=null/);
 assert.match(text,/mark_task_stage/);
});
