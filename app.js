'use strict';
const paths={
trend:'<path d="m4 17 6-6 4 4 6-10"/><path d="M15 5h5v5"/>',home:'<path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-8h6v8"/>',shield:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/><path d="m8 12 3 3 5-6"/>',gift:'<path d="M4 10h16v11H4zM3 6h18v4H3zM12 6v15"/><path d="M12 6C5 7 5 0 9 2c2 1 3 4 3 4s1-3 3-4c4-2 4 5-3 4Z"/>',wallet:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 8V5l14-3v3m-1 7h5v5h-5z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="currentColor"/><circle cx="15" cy="17" r="3" fill="currentColor"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',edit:'<path d="m15 4 5 5M4 20l5-1L21 7l-5-5L4 14Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',car:'<path d="m5 8 2-5h10l2 5M3 8h18v10H3zM5 18v3m14-3v3M6 12h2m8 0h2"/>',heart:'<path d="M20 5c-3-3-7-1-8 1-1-2-5-4-8-1-5 5 8 15 8 15S25 10 20 5Z"/>',bag:'<path d="M4 7h16l1 14H3ZM8 7V5a4 4 0 0 1 8 0v2"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>',play:'<rect x="3" y="4" width="18" height="16" rx="4"/><path d="m10 8 6 4-6 4Z"/>',briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12h18m-9 0v3"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M15 7h-4a3 3 0 0 0 0 6h2a2 2 0 0 1 0 4H9m3-12v14"/>',plane:'<path d="m3 11 7-1V3l2-1 2 8 7 1v2l-7 1-1 7-2 1-1-8-7-1Z"/>',transfer:'<path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/>',bank:'<path d="m3 7 9-5 9 5ZM3 21h18M5 10v7m7-7v7m7-7v7M3 18h18"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-3-5"/>'};
Object.assign(paths,{"sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1\"/>", "moon": "<path d=\"M20 14A9 9 0 0 1 10 4a9 9 0 1 0 10 10Z\"/>", "trash": "<path d=\"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7\"/>", "wifi": "<path d=\"M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M9 16a5 5 0 0 1 6 0\"/><circle cx=\"12\" cy=\"20\" r=\".6\"/>", "water": "<path d=\"M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z\"/>", "gas": "<path d=\"M3 21V4h10v17M1 21h14M5 7h6v5H5m8 2h3v4a2 2 0 0 0 4 0V9l-4-5m1 1v5h3\"/>", "train": "<rect x=\"5\" y=\"2\" width=\"14\" height=\"17\" rx=\"4\"/><path d=\"M5 10h14M12 2v8M8 19l-2 3m10-3 2 3M8 15h1m6 0h1\"/>", "bike": "<circle cx=\"5\" cy=\"16\" r=\"4\"/><circle cx=\"19\" cy=\"16\" r=\"4\"/><path d=\"m5 16 5-8 5 8H5m7-11h4l3 11M8 5h4\"/>", "pet": "<ellipse cx=\"12\" cy=\"16\" rx=\"6\" ry=\"5\"/><ellipse cx=\"4\" cy=\"9\" rx=\"2\" ry=\"3\"/><ellipse cx=\"10\" cy=\"5\" rx=\"2\" ry=\"3\"/><ellipse cx=\"16\" cy=\"5\" rx=\"2\" ry=\"3\"/><ellipse cx=\"21\" cy=\"10\" rx=\"2\" ry=\"3\"/>", "coffee": "<path d=\"M4 8h12v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4ZM16 9h2a4 4 0 0 1 0 8h-2M7 2v3m5-3v3\"/>", "food": "<path d=\"M4 2v7a3 3 0 0 0 6 0V2M7 2v20M19 2c-4 3-4 8 0 9h1V2h-1Zm1 9v11\"/>", "fitness": "<path d=\"M2 8v8m4-11v14m12-14v14m4-11v8M6 12h12\"/>", "shirt": "<path d=\"m8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4a4 4 0 0 1-8 0Z\"/>", "medical": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><path d=\"M12 7v10M7 12h10\"/>", "book": "<path d=\"M12 5v17M2 3c4-1 7 0 10 2 3-2 6-3 10-2v16c-4-1-7 0-10 2-3-2-6-3-10-2Z\"/>", "baby": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3c-2 3 4 3 2 5M8 11h.1m8 0h.1M8 15c2 3 6 3 8 0\"/>", "tools": "<path d=\"m14 6 4 4m-9 4L3 20l1 1 7-7M15 3l-2 3 5 5 3-2a6 6 0 0 1-8 7L4 7l3-3 9 9\"/>", "internet": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/><path d=\"M3 12h18M5 6h14M5 18h14\"/>", "music": "<path d=\"M9 18V5l12-3v13M9 8l12-3\"/><ellipse cx=\"6\" cy=\"19\" rx=\"3\" ry=\"2\"/><ellipse cx=\"18\" cy=\"16\" rx=\"3\" ry=\"2\"/>", "game": "<path d=\"M7 6h10c5 0 7 14 3 14l-5-4H9l-5 4C0 20 2 6 7 6Z\"/><path d=\"M5 11h6m-3-3v6m9-4h.1m3 3h.1\"/>", "monitor": "<rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M12 17v5m-5 0h10\"/>", "insurance": "<path d=\"M2 12a10 10 0 0 1 20 0H2m10-9v17a2 2 0 0 0 4 0\"/>", "tax": "<path d=\"M5 2h14v20l-3-2-4 2-4-2-3 2Z\"/><path d=\"m9 15 6-7M9 8h.1m6 7h.1\"/>", "parking": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"M9 18V6h4a4 4 0 0 1 0 8H9\"/>", "clean": "<path d=\"m14 2-4 11m-5-1 10 4-3 6H2l3-10Zm-1 6h9\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 2v6m10-6v6M3 11h18m-14 4h3m4 0h3\"/>", "vacation": "<path d=\"M12 22V7m0 0C9 0 3 1 2 6c5-1 8 0 10 1Zm0 0c3-7 9-6 10-1-5-1-8 0-10 1ZM6 22h12\"/>", "building": "<path d=\"M4 22V3h12v19M16 10h5v12M8 7h4M8 11h4M8 15h4M8 19h4\"/>"});
function icon(k,size=20){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[k]||paths.coin)+'</svg>'}
const C={e:'#5480df',s:'#a18ada',r:'#ddae65',g:'#167c62'},B={e:'Essentials',s:'Safety',r:'Lifestyle',g:'Wealth'};
const DEFAULT_ACCOUNTS=[{id:'giro',name:'Girokonto',icon:'wallet',color:'#687b70'},{id:'fix',name:'Fixkostenkonto',icon:'home',color:'#5480df'},{id:'fun',name:'Spaßkonto',icon:'gift',color:'#ddae65'},{id:'joint',name:'Gemeinschaftskonto',icon:'users',color:'#a18ada'},{id:'daily',name:'Lebensmittel & Tanken',icon:'bag',color:'#167c62'}];
function getAccounts(){return state.accounts}
const accountName=id=>getAccounts().find(a=>a.id===id)?.name||'Girokonto',validAccount=id=>getAccounts().some(a=>a.id===id),defaultAccounts=()=>({e:'fix',s:'giro',r:'fun',g:'giro'});
const euro=v=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(Math.abs(v)<.00001?0:v),number=v=>new Intl.NumberFormat('de-DE',{maximumFractionDigits:2}).format(v);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function month(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function plusMonths(m,n){const [y,k]=m.split('-').map(Number),d=new Date(y,k-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function monthLabel(m){return /^\d{4}-\d{2}$/.test(m)?new Date(m+'-01T12:00:00').toLocaleDateString('de-DE',{month:'short',year:'numeric'}):''}
const fresh=()=>({version:3,retirement:retirementDefaults(),auto:autoDefaults(),autoLog:[],theme:'system',accounts:DEFAULT_ACCOUNTS.map(a=>({...a})),demo:false,incomes:[],essentials:[],rewards:[],growth:[],funds:[],reserve:0,safety:5,share:80,early:false,hold:'',portfolio:0,years:25,etfYears:25,retirementYears:25,rate:0,budgetAccounts:defaultAccounts(),etfAccount:''});
function demo(){return upgrade({...fresh(),demo:true,incomes:[{id:1,name:'Nettogehalt',amount:3200,icon:'briefcase'},{id:2,name:'Kindergeld',amount:250,icon:'heart'}],essentials:[{id:3,name:'Miete',amount:950,icon:'home',account:''},{id:4,name:'Versicherungen',amount:125,icon:'shield',account:''},{id:5,name:'Lebensmittel',amount:280,icon:'bag',account:'daily'},{id:6,name:'Strom & Internet',amount:95,icon:'bolt',account:''},{id:7,name:'Abos',amount:35,icon:'play',account:''}],rewards:[{id:8,name:'iPhone',amount:30,icon:'phone',installment:true,start:month(),duration:24,account:'giro'},{id:9,name:'Freizeit & Genuss',amount:150,icon:'gift',installment:false,account:''}],retirement:{...retirementDefaults(),rate:100},growth:[{id:11,name:'Vermögenswirksame Leistungen',amount:40,icon:'briefcase',account:''},{id:12,name:'Gold',amount:50,icon:'coin',account:''}],funds:[{id:13,name:'MSCI World',percent:70},{id:14,name:'Emerging Markets',percent:30}],reserve:8000,portfolio:12500,rate:650})}
function upgrade(s){
 if(!s||typeof s!=='object'||![1,2,3].includes(s.version))return s;
 const originalVersion=s.version,legacy=s.version===1;
 if(legacy){s.accounts=DEFAULT_ACCOUNTS.map(a=>({...a}));s.theme='system';}
 if(s.budgetAccounts===undefined&&legacy)s.budgetAccounts=defaultAccounts();
 if(s.etfAccount===undefined&&legacy)s.etfAccount='';
 // Keep the former common horizon when opening an existing plan or backup.
 if(s.etfYears===undefined)s.etfYears=s.years;
 if(s.retirementYears===undefined)s.retirementYears=s.years;
 for(const k of ['essentials','rewards','growth'])if(Array.isArray(s[k]))for(const r of s[k])if(r){
  if(r.account===undefined)r.account='';if(r.shared===undefined)r.shared=false;if(r.frequency===undefined)r.frequency=1;
  if(legacy&&['essentials','rewards'].includes(k)&&r.installment){
   if(/^\d{4}-(0[1-9]|1[0-2])$/.test(r.start)&&/^\d{4}-(0[1-9]|1[0-2])$/.test(r.end)&&r.end>=r.start){
    r.duration=monthDistance(r.start,r.end)+1;delete r.end;
   }
  }
 }
 
 if(originalVersion<3){s.retirement=retirementDefaults();s.auto=autoDefaults();s.autoLog=[];for(const f of s.funds||[])f.currentPercent=null;const candidates=(s.growth||[]).filter(r=>/altersvorsorge.*depot|vorsorgedepot/i.test(r.name));if(candidates.length===1){const r=candidates[0];s.retirement.rate=personalAmount(r);s.retirement.account=r.account||'';s.growth=s.growth.filter(x=>x.id!==r.id);s.retirement.migrationNote='Der bisherige Eintrag „'+r.name+'“ wurde übernommen, damit die Sparrate nur einmal zählt.';}else if(candidates.length>1){s.retirement.migrationNote='Mehrere mögliche Vorsorge-Einträge gefunden. Bitte den passenden Eintrag über „Wealth-Eintrag übernehmen“ zuordnen.';}s.version=3;}
 if(s.retirement&&typeof s.retirement.migrationNote==='string')s.retirement.migrationNote=s.retirement.migrationNote.replace('Growth-Eintrag übernehmen','Wealth-Eintrag übernehmen');
 migrateBalancerValues(s);
 return s;
}
function valid(s){
 const num=(v,max=1e12)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=max,mo=/^\d{4}-(0[1-9]|1[0-2])$/;
 const validHorizon=v=>Number.isInteger(v)&&v>=1&&v<=50;
 if(!s||!validHorizon(s.etfYears)||!validHorizon(s.retirementYears))return false;
 if(!s||s.version!==3||!['system','light','dark'].includes(s.theme)||![3,5,7].includes(s.safety)||!num(s.reserve)||!num(s.portfolio)||!num(s.rate)||!num(s.share,100)||!num(s.years,50)||!Number.isInteger(s.years)||s.years<1||typeof s.early!=='boolean'||typeof s.demo!=='boolean'||typeof s.hold!=='string'||(s.hold!==''&&!mo.test(s.hold)))return false;
 if(!Array.isArray(s.accounts)||s.accounts.length<1||s.accounts.length>100)return false;
 const accountIds=new Set();
 for(const a of s.accounts){
  if(!a||typeof a.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(a.id)||['__proto__','prototype','constructor'].includes(a.id)||accountIds.has(a.id)||typeof a.name!=='string'||!a.name.trim()||a.name.length>80||!Object.hasOwn(paths,a.icon)||typeof a.color!=='string'||!/^#[0-9a-fA-F]{6}$/.test(a.color))return false;
  accountIds.add(a.id);
 }
 if(!accountIds.has('giro'))return false;if(!validV3(s,accountIds))return false;
 const exists=id=>accountIds.has(id);
 if(!s.budgetAccounts||!['e','s','r','g'].every(k=>exists(s.budgetAccounts[k]))||(s.etfAccount!==''&&!exists(s.etfAccount)))return false;
 for(const k of ['incomes','essentials','rewards','growth','funds']){
  if(!Array.isArray(s[k])||s[k].length>500)return false;const ids=new Set();
  for(const x of s[k]){
   if(!x||!Number.isSafeInteger(x.id)||ids.has(x.id)||typeof x.name!=='string'||!x.name.trim()||x.name.length>100)return false;ids.add(x.id);
   if(k==='funds'){if(!num(x.percent,100)||(x.currentValue!==null&&!num(x.currentValue)))return false}
   else if(!num(x.amount)||!Object.hasOwn(paths,x.icon))return false;
   if(['essentials','rewards','growth'].includes(k)&&((x.account!==''&&!exists(x.account))||typeof x.shared!=='boolean'||![1,3,6,12].includes(x.frequency)))return false;
   if(['essentials','rewards'].includes(k)&&x.installment){if(x.frequency!==1)return false;
    if(!mo.test(x.start)||!Number.isInteger(x.duration)||x.duration<1||x.duration>1200||!mo.test(installmentEnd(x)))return false;
   }
  }
 }
 return true;
}
let state=demo(),tab='overview',storageOK=false,loadError=false,persistenceTicket=0;
try{const raw=window.Vault?window.Vault.read():localStorage.getItem('vermoegensaufbau-v1');if(raw){const parsed=JSON.parse(raw),legacy=parsed.version<3,loaded=upgrade(parsed);if(!valid(loaded))throw Error('Ungültiger gespeicherter Plan');state=loaded;if(legacy&&!window.Vault?.protected&&!localStorage.getItem('vermoegensaufbau-backup-before-v3'))localStorage.setItem('vermoegensaufbau-backup-before-v3',raw)}persistState()}catch(e){loadError=true;if(window.Vault?.protected){window.Vault.bootError=e;state=null}}
function storageLabels(){
 const saved=document.getElementById('saved'),foot=document.getElementById('storagefoot');
 if(!state)return;
 if(saved)saved.textContent=storageOK?'Credits an 🐭':'Speicherung noch nicht bestätigt';
 if(foot){foot.textContent=storageOK?'':'Speicherung nicht bestätigt. Bitte vor dem Schließen prüfen und gegebenenfalls exportieren.';foot.hidden=storageOK;}
}
function persistState(){
 if(!state||window.Vault?.locked)return;
 if(window.Vault){const ticket=++persistenceTicket;storageOK=false;window.Vault.write(JSON.stringify(state)).then(()=>{if(ticket!==persistenceTicket)return;storageOK=true;loadError=false;storageLabels()}).catch(()=>{if(ticket!==persistenceTicket)return;storageOK=false;storageLabels()});return}
 try{localStorage.setItem('vermoegensaufbau-v1',JSON.stringify(state));storageOK=true;loadError=false}catch{storageOK=false}
}
function save(){if(!state||window.Vault?.locked)return;persistState();render();storageLabels()}
window.appVaultSnapshot=()=>{if(!state)throw Error('Die App ist gesperrt.');return JSON.parse(JSON.stringify(state))};
window.appVaultHasError=()=>loadError;
window.appVaultRestore=plan=>{const restored=upgrade(JSON.parse(JSON.stringify(plan)));if(!valid(restored))throw Error('Der gespeicherte Plan ist ungültig.');state=restored;loadError=false;storageOK=true;render();storageLabels()};
window.appVaultBeforeLock=()=>{if(state){flushEdits();applyContributions()}};
window.appVaultRefresh=()=>{render();storageLabels()};
window.appVaultClear=()=>{state=null;pendingImport=null;editing=null;previousFocus=null;for(const id of ['content','modalroot','sample','nav'])document.getElementById(id).innerHTML='';document.getElementById('toast').textContent='';document.getElementById('toast').classList.add('hidden');document.getElementById('importfile').value=''};
function sum(xs){return xs.reduce((a,x)=>a+x.amount,0)}
// Gesamtbetrag bleibt erhalten; nur der persönliche Anteil zählt zum Plan.
function paymentShare(row){return row.shared===true?Math.round(Math.round(row.amount*100)/2)/100:row.amount}
function personalAmount(row){return Math.round(paymentShare(row)*100/(row.frequency||1))/100}
function expenseSum(xs){return xs.reduce((a,x)=>a+personalAmount(x),0)}
function monthDistance(start,end){const [sy,sm]=start.split('-').map(Number),[ey,em]=end.split('-').map(Number);return (ey-sy)*12+em-sm}
function installmentEnd(x){return plusMonths(x.start,x.duration-1)}
// Der laufende Monat gilt bereits als bezahlt; künftige Verträge sind vollständig offen.
function installmentRemaining(row,referenceMonth=month()){
 const paid=Math.max(0,Math.min(row.duration,monthDistance(row.start,referenceMonth)+1));
 const count=row.duration-paid;
 return {count,amount:Math.round(personalAmount(row)*100)*count/100};
}
function activeExpense(x){return !x.installment||(x.start<=month()&&installmentEnd(x)>=month())}
function calc(referenceMonth=month()){const income=sum(state.incomes),target=income*state.safety,base={e:income*.5,s:income*.15,r:income*.1,g:income*.25},full=income>0&&state.reserve>=target,hold=full&&state.hold===referenceMonth,distributing=income>0&&!hold&&(full||state.early),b={...base};if(distributing){b.g+=base.s*state.share/100;b.r+=base.s*(1-state.share/100);b.s=0}const original={...b},spent={e:expenseSum(state.essentials.filter(activeExpense)),s:b.s,r:expenseSum(state.rewards.filter(activeExpense)),g:expenseSum(state.growth)+state.rate+state.retirement.rate},oe=Math.max(0,spent.e-b.e),og=Math.max(0,spent.g-b.g),transfer=oe>0&&og===0?oe:og>0&&oe===0?-og:0;b.e+=transfer;b.g-=transfer;const remain={e:b.e-spent.e,s:0,r:b.r-spent.r,g:b.g-spent.g};return {income,target,base,b,original,spent,remain,transfer,full,hold,distributing,free:remain.e+remain.g}}
const tabs=[['overview','grid','Übersicht'],['plan','sliders','Planung'],['distribute','transfer','Verteilen'],['reserve','shield','Polster']],pages={overview:['Deine Finanzen im Blick','Alles beginnt mit einem Plan.','Dein Einkommen, klar verteilt. Dein nächster Schritt, sichtbar.'],plan:['Raum für deine Ziele','Mach es zu deinem Plan.','Einnahmen, Ausgaben und Sparraten – alles pro Monat.'],distribute:['Dein Einkommensverteiler','Einmal verteilen. Klarheit für den Monat.','Die richtigen Beträge auf den richtigen Konten.'],reserve:['Dein finanzielles Polster','Sicherheit fühlt sich gut an.','Dein Notgroschen und die Verteilung deiner Safety-Mittel.']};
function cardHead(title,sub,action){return '<div class="sectionhead"><div><h2>'+title+'</h2>'+(sub?'<p class="sub">'+sub+'</p>':'')+'</div>'+(action?'<button class="round" data-add="'+action+'" aria-label="'+esc(title)+' hinzufügen">+</button>':'')+'</div>'}
function render(){if(!state||window.Vault?.locked)return;applyTheme();const x=calc(),p=pages[tab];document.getElementById('eyebrow').textContent=p[0];document.getElementById('pagetitle').textContent=p[1];document.getElementById('pagesub').textContent=p[2];document.getElementById('nav').innerHTML=tabs.map(t=>'<button data-tab="'+t[0]+'" class="'+(tab===t[0]?'active':'')+'" aria-current="'+(tab===t[0]?'page':'false')+'">'+icon(t[1],17)+t[2]+'</button>').join('');document.getElementById('sample').innerHTML=(loadError?'<div class="alert">Plan konnte nicht geladen werden. Die Daten bleiben erhalten; du kannst eine Sicherung importieren.</div>':'')+(state.demo?'<div class="demo"><b>Beispielplan</b><button class="textbtn" data-action="clear">Eigenen Plan starten</button></div>':'');storageLabels();document.getElementById('content').innerHTML=({overview,plan,distribute,reserve}[tab])(x)}
function budgetCard(k,name,ic,x){const b=x.b[k],s=x.spent[k],r=x.remain[k],rawOver=k!=='s'&&s>x.original[k]+.005,bad=r<-.005;let hint='';if(k==='e'&&x.transfer>0)hint=euro(x.transfer)+' aus Wealth';if(k==='g'&&x.transfer<0)hint=euro(-x.transfer)+' aus Essentials';if(k==='e'&&x.transfer<0)hint=euro(-x.transfer)+' an Wealth';if(k==='g'&&x.transfer>0)hint=euro(x.transfer)+' an Essentials';if(k==='s')hint=x.distributing?'Auf Lifestyle & Wealth verteilt':'Für deinen Notgroschen reserviert';return '<div class="budget '+(bad?'warningborder':'')+'"><div class="budgettop"><span class="budgetname">'+name+'</span><span style="color:'+C[k]+'">'+icon(ic,18)+'</span></div><small>'+(k==='s'?'Monatlicher Beitrag':'Noch verfügbar')+'</small><div class="big '+(bad?'negative':'')+'">'+euro(k==='s'?s:r)+'</div><div class="bar"><span style="width:'+Math.max(0,Math.min(100,b>0?s/b*100:s>0?100:0))+'%;background:'+(bad?'var(--red)':C[k])+'"></span></div><div class="pair"><span>Budget nach Ausgleich</span><b>'+euro(b)+'</b></div><div class="pair"><span>'+(k==='s'?'Vorgesehen':'Verplant')+'</span><span>'+euro(s)+'</span></div><div class="tiny" style="margin-top:9px">'+(hint||number(x.income?x.original[k]/x.income*100:({e:50,s:15,r:10,g:25}[k]))+' % des Einkommens')+'</div>'+(rawOver?'<span class="badgelabel warn">Ursprüngliches Budget überschritten</span>':'')+'</div>'}
function ring(x){let offset=0;const parts=['e','s','r','g'].map(k=>{const pc=x.income?x.original[k]/x.income*100:({e:50,s:15,r:10,g:25}[k]),t='<circle cx="70" cy="70" r="53" fill="none" stroke="'+C[k]+'" stroke-width="13" pathLength="100" stroke-dasharray="'+Math.max(0,pc-.8)+' '+(100-Math.max(0,pc-.8))+'" stroke-dashoffset="'+(-offset)+'" transform="rotate(-90 70 70)"/>';offset+=pc;return t}).join('');return '<div class="ringwrap"><svg class="ring" viewBox="0 0 140 140" role="img" aria-label="Verteilung des monatlichen Einkommens">'+parts+'<text x="70" y="68" text-anchor="middle" font-size="20" font-weight="650" fill="#17191c">100 %</text><text x="70" y="84" text-anchor="middle" font-size="9" fill="#9096a0">DEIN PLAN</text></svg><div class="legend">'+Object.entries(B).map(([k,n])=>'<div><i class="dot" style="background:'+C[k]+'"></i><b>'+number(x.income?x.original[k]/x.income*100:({e:50,s:15,r:10,g:25}[k]))+' %</b> '+n+'</div>').join('')+'</div></div>'}
function overview(x){const shortage=x.remain.e+x.remain.g;return '<section class="card hero"><div><p class="eyebrow">Dein monatliches Nettoeinkommen</p><div class="huge">'+euro(x.income)+'</div><div class="available '+(x.free<-.005?'negative':'')+'">'+icon(x.free<0?'wallet':'trend',17)+'<b>'+euro(x.free)+'</b> '+(x.free<0?'insgesamt überplant':'noch unverplant')+(x.free>=.005?'<small class="happy-surplus">JUHUU 🐭</small>':'')+'</div><p class="tiny" style="margin-top:12px">Rest aus Essentials und Wealth. Lifestyle und Safety sind separat reserviert.</p></div>'+ring(x)+'</section>'+(shortage<-.005?'<div class="alert">Essentials und Wealth sind zusammen um <b>'+euro(-shortage)+'</b> überplant. Der gegenseitige Ausgleich reicht nicht aus.</div>':'')+(x.remain.r<-.005?'<div class="alert">Lifestyle ist um <b>'+euro(-x.remain.r)+'</b> überplant.</div>':'')+'<div class="budgetgrid">'+[['e','Essentials','home'],['s','Safety','shield'],['r','Lifestyle','gift'],['g','Wealth','trend']].map(([k,n,ic])=>budgetCard(k,n,ic,x)).join('')+'</div><div class="grid"><section class="card">'+cardHead('Dein Sicherheitspolster','Notgroschen · '+({3:'Basis',5:'Komfort',7:'Maximum'}[state.safety]))+'<div class="big">'+euro(state.reserve)+'</div><p class="subtitle">von '+euro(x.target)+' Zielbetrag</p><div class="bar progresswide"><span style="width:'+(x.target?Math.min(100,state.reserve/x.target*100):0)+'%;background:#a18ada"></span></div><div class="pair"><span>'+(x.full?'Ziel erreicht':'Noch bis zum Ziel')+'</span><b>'+euro(Math.max(0,x.target-state.reserve))+'</b></div><button class="textbtn" style="margin-top:16px" data-tab="reserve">Notgroschen verwalten ↗</button></section><section class="card">'+cardHead('Dein ETF-Sparplan','Dein eigener Vermögensaufbau')+'<div class="big">'+euro(state.portfolio)+'</div><p class="subtitle">aktueller Depotwert</p><div class="rule"></div><div class="pair"><span>Monatliche Sparrate</span><b>'+euro(state.rate)+'</b></div><div class="pair"><span>Verteilung</span><span>'+state.funds.length+' ETF'+(state.funds.length===1?'':'s')+'</span></div><button class="textbtn" style="margin-top:16px" data-tab="plan" data-plan-section="etf">Sparplan bearbeiten ↗</button></section><section class="card fullwidth">'+cardHead('Bereit für den Monatsanfang?','Alle Konten und Überweisungsbeträge an einem Ort.')+'<button class="textbtn" data-tab="distribute">Einkommensverteiler öffnen ↗</button></section></div>'}
const budgetFor={essentials:'e',rewards:'r',growth:'g'};
function entries(key){return state[key].map(r=>{let sub='',active=true;if(['essentials','rewards'].includes(key)&&r.installment){active=activeExpense(r);sub=r.start>month()?'Start '+monthLabel(r.start):installmentEnd(r)<month()?'Abgeschlossen':'Rate bis '+monthLabel(installmentEnd(r));sub+=' · '+r.duration+' Monate';const rest=installmentRemaining(r);sub+=' · Rest: '+euro(rest.amount)+' · '+rest.count+' Rate'+(rest.count===1?'':'n')+' offen';if(!active)sub+=' · aktuell nicht eingeplant'}else sub=key==='incomes'?'Monatlicher Nettoeingang':'Monatlich';if(key!=='incomes'&&r.shared)sub+=' · '+euro(r.amount)+' gesamt · dein Anteil 50 %';if(key!=='incomes')sub+=' · '+accountName(r.account||state.budgetAccounts[budgetFor[key]]);return '<div class="row"><span class="entryicon">'+icon(r.icon)+'</span><div class="entrycopy"><div class="entryname">'+esc(r.name)+'</div><div class="entrysub">'+esc(sub)+'</div></div><span class="money" style="'+(!active?'color:#a2a7af':'')+'">'+euro(key==='incomes'?r.amount:personalAmount(r))+'</span><button class="editbtn" data-edit="'+key+':'+r.id+'" aria-label="'+esc(r.name)+' bearbeiten">'+icon('edit',15)+'</button></div>'}).join('')||'<div class="empty">Noch keine Einträge. Mit + legst du den ersten an.</div>'}
function listCard(key,title,sub,total){return '<section class="card">'+cardHead(title,sub,key)+entries(key)+'<div class="total"><span>Monatlich gesamt</span><span>'+euro(total)+'</span></div></section>'}
function accountOptions(selected,inherited){return (inherited?'<option value="" '+(!selected?'selected':'')+'>Budgetkonto · '+esc(accountName(inherited))+'</option>':'')+getAccounts().map(a=>'<option value="'+a.id+'" '+(selected===a.id?'selected':'')+'>'+esc(a.name)+'</option>').join('')}
function plan(x){const totalP=state.funds.reduce((a,f)=>a+f.percent,0),colors=['#167c62','#76ab93','#a18ada','#5480df','#ddae65'];return '<div class="grid"><div class="stack">'+listCard('incomes','Einkommen','Alle monatlichen Netto-Einnahmen',x.income)+listCard('essentials','Essentials','50 % · dein Alltag',x.spent.e)+listCard('rewards','Lifestyle','10 % · Dinge, die Freude machen',x.spent.r)+'</div><div class="stack"><section class="card">'+cardHead('Dein ETF-Sparplan','Wealth · nur dein eigener Sparplan')+'<div class="field"><label for="etfrate">Monatliche Gesamtsparrate</label><div class="inputwrap"><input id="etfrate" inputmode="decimal" data-number="rate" value="'+state.rate+'"><span class="suffix">€</span></div></div><div class="field"><label for="etfaccount">Konto für die ETF-Sparrate</label><select id="etfaccount">'+accountOptions(state.etfAccount,state.budgetAccounts.g)+'</select></div><div class="sectionhead" style="margin-top:25px"><h3>Deine ETF-Aufteilung</h3><button class="round" data-add="funds" aria-label="ETF hinzufügen">+</button></div>'+(totalP?'<div class="allocationbar">'+state.funds.map((f,i)=>'<span style="width:'+(f.percent/totalP*100)+'%;background:'+colors[i%colors.length]+'"></span>').join('')+'</div>':'')+state.funds.map((f,i)=>'<div class="row"><span class="dot" style="background:'+colors[i%colors.length]+'"></span><div class="entrycopy"><div class="entryname">'+esc(f.name)+'</div><div class="entrysub">'+euro(state.rate*f.percent/100)+' monatlich</div></div><span class="money">'+number(f.percent)+' %</span><button class="editbtn" data-edit="funds:'+f.id+'" aria-label="'+esc(f.name)+' bearbeiten">'+icon('edit',15)+'</button></div>').join('')+(!state.funds.length?'<p class="empty">Hinterlege deine ETFs und ihre prozentualen Anteile.</p>':'')+'<div class="total"><span>Anteile gesamt</span><span class="'+(Math.abs(totalP-100)>.01?'negative':'positive')+'">'+number(totalP)+' %</span></div>'+(Math.abs(totalP-100)>.01?'<div class="alert" style="margin-top:15px;margin-bottom:0">Die ETF-Anteile müssen zusammen 100 % ergeben. Die Gesamtsparrate zählt unabhängig davon einmal zum Wealth-Budget.</div>':'')+'</section>'+listCard('growth','Weitere Wealth-Anlagen','Altersvorsorge, VL, Gold und mehr',expenseSum(state.growth))+'<section class="card"><div class="pair"><span>ETF-Sparplan</span><b>'+euro(state.rate)+'</b></div><div class="pair"><span>Weitere Wealth-Anlagen</span><b>'+euro(expenseSum(state.growth))+'</b></div><div class="total"><span>Wealth insgesamt</span><span>'+euro(x.spent.g)+'</span></div><p class="info">Jede Einnahme und jeden Sparbeitrag nur einmal erfassen.</p></section></div></div>'}
function accountDistribution(x){const result=Object.fromEntries(getAccounts().map(a=>[a.id,{amount:0,lines:[]}]));function add(account,budget,name,amount){if(Math.abs(amount)<.0000001)return;result[account].amount+=amount;result[account].lines.push({budget,name,amount})}for(const k of ['e','s','r','g']){const fallback=state.budgetAccounts[k];let items=[];if(k==='e')items=state.essentials.filter(activeExpense);if(k==='r')items=state.rewards.filter(activeExpense);if(k==='g')items=[{name:'ETF-Sparplan',amount:state.rate,account:state.etfAccount},{name:'Altersvorsorgedepot',amount:state.retirement.rate,account:state.retirement.account},...state.growth];if(k==='s')items=[{name:'Notgroschen',amount:x.b.s,account:''}];let planned=0;for(const item of items){const amount=personalAmount(item);planned+=amount;add(item.account||fallback,k,item.name+(item.shared?' · dein Anteil (50 %)':''),amount)}const rest=x.b[k]-planned;if(Math.abs(rest)>.0000001)add(fallback,k,rest>=0?'Noch unverplant':'Budgetunterdeckung',rest)}return result}

function distribute(x){
 const dist=accountDistribution(x),accounts=getAccounts();
 const totalTransfers=accounts.reduce((total,a)=>total+(a.id!=='giro'&&dist[a.id].amount>.005?dist[a.id].amount:0),0);
 const blocked=['e','r','g'].some(k=>x.remain[k]<-.005);
 const noMoney='<p class="empty">Kein Betrag eingeplant.</p>';
 const rows=accounts.map(a=>{
  const d=dist[a.id],caption=a.id==='giro'?'Hier lassen':'Vom Girokonto';
  const lines=d.lines.map(l=>`<div class="pair"><span>${esc(l.name)} <small>· ${B[l.budget]}</small></span><b class="${l.amount<-.005?'negative':''}">${euro(l.amount)}</b></div>`).join('');
  return `<details class="account fp-detail" id="account-plan-${a.id}">
   <summary class="accountsummary fp-row">
    <span class="fp-row-icon" style="--fp-account-accent:${a.color}">${icon(a.icon,19)}</span><span class="fp-row-copy"><strong>${esc(a.name)}</strong><small>${caption}</small></span>
    <span class="fp-row-tail"><b class="fp-row-value${d.amount<-.005?' negative':''}">${euro(d.amount)}</b><span class="fp-chevron" aria-hidden="true">›</span></span>
   </summary>
   <div class="accountdetail">${lines||noMoney}${accountManager(a)}</div>
  </details>`;
 }).join('');
 const assignments=Object.entries(B).map(([k,n])=>`<div class="field"><label for="budgetaccount-${k}">${n}</label><select id="budgetaccount-${k}" data-budgetaccount="${k}">${accountOptions(state.budgetAccounts[k])}</select></div>`).join('');
 return `<section class="fp-hero" aria-label="Überweisungen">
  <p class="fp-kicker">${blocked?'Vorläufige Überweisungen':'Geplante Überweisungen'}</p><p class="fp-hero-value">${euro(totalTransfers)}</p>
  <p class="fp-hero-meta">Monatlich · vom Girokonto</p>
 </section>
 ${blocked?'<div class="alert" role="status">Ein Budget ist überplant. Planung prüfen, bevor du überweist.</div>':''}
 <section class="fp-panel">
  <div class="sectionhead fp-section-heading"><h2>Deine Konten</h2><button class="secondary" type="button" data-action="addaccount">Konto hinzufügen</button></div>
  ${rows}
 </section>
 <section class="fp-panel">
  <details class="fp-detail fp-settings" id="kontozuordnung">
   <summary class="fp-row"><span class="fp-row-icon">${icon('sliders',19)}</span><span class="fp-row-copy"><strong>Kontozuordnung</strong><small>Budgets und Altersvorsorge</small></span><span class="fp-chevron" aria-hidden="true">›</span></summary>
   <div class="budgetsetting">${assignments}</div>
   <div class="field"><label for="ret-account">Altersvorsorge</label><select id="ret-account">${accountOptions(state.retirement.account,state.budgetAccounts.g)}</select></div>
  </details>
 </section>`;
}
function reserve(x){
 const missing=Math.max(0,x.target-state.reserve),pct=x.target?Math.round(state.reserve/x.target*100):0;
 const eta=x.b.s>0?Math.ceil(missing/x.b.s):null;
 const reserveSummary=x.income<=0?'Kein Einkommen eingetragen':x.full?'Sparziel erreicht':`${euro(missing)} fehlen${eta!==null?' · ca. '+eta+' Monatsbeiträge':''}`;
 const safetyStatus=x.hold?'Diesen Monat ganz für den Notgroschen':x.distributing?'Verteilung aktiv':'Vorgemerkt · ab Sparziel';
 const stages=[3,5,7].map(n=>`<button type="button" data-safety="${n}" class="${state.safety===n?'active':''}" aria-pressed="${state.safety===n}">${n} Monate</button>`).join('');
 return `<section class="fp-hero" aria-label="Notgroschen">
  <p class="fp-kicker">Notgroschen</p><p class="fp-hero-value">${euro(state.reserve)}</p>
  <p class="fp-hero-meta">${euro(x.target)} Ziel · ${pct} %</p>
  <div class="fp-meter" role="progressbar" aria-label="Fortschritt Notgroschen" aria-valuenow="${Math.min(100,pct)}" aria-valuetext="${pct} %"><span style="width:${Math.min(100,pct)}%"></span></div>
  <p class="fp-hero-meta${x.full?' positive':''}">${reserveSummary}</p>
 </section>
 <section class="fp-panel">
  <div class="sectionhead fp-section-heading"><h2>Sparziel</h2></div>
  <div class="segmented" role="group" aria-label="Anzahl Monatsgehälter">${stages}</div>
  <details id="reserve-stand" class="fp-detail fp-settings">
   <summary class="fp-row"><span class="fp-row-icon">${icon('edit',19)}</span><span class="fp-row-copy"><strong>Stand ändern</strong><small>${esc(accountName(state.budgetAccounts.s))}</small></span><span class="fp-chevron" aria-hidden="true">›</span></summary>
   <div class="field"><label for="reservevalue">Aktueller Stand</label><div class="inputwrap"><input id="reservevalue" data-number="reserve" inputmode="decimal" value="${state.reserve}"><span class="suffix">€</span></div></div>
   <button class="textbtn" type="button" data-tab="distribute" data-open-account-settings>Kontozuordnung ändern</button>
  </details>
 </section>
 <section class="fp-panel">
  <div class="sectionhead fp-section-heading"><div><h2>Safety verteilen</h2><p class="sub">${euro(x.base.s)} pro Monat · ${safetyStatus}</p></div></div>
  <div class="splitlabels"><span>Wealth<b>${state.share} %</b></span><span style="text-align:right">Lifestyle<b>${100-state.share} %</b></span></div>
  <input type="range" min="0" max="100" step="1" value="${state.share}" id="splitrange" aria-label="Wealth-Anteil der Safety-Verteilung">
  <div class="pair"><span>Wealth</span><b id="splitgrowth">${euro(x.base.s*state.share/100)}</b></div>
  <div class="pair"><span>Lifestyle</span><b id="splitrewards">${euro(x.base.s*(1-state.share/100))}</b></div>
  <label class="switchrow"><span>Vor Erreichen des Sparziels verteilen</span><input type="checkbox" id="early" ${state.early?'checked':''}></label>
  ${x.full?`<label class="switchrow"><span>Diesen Monat noch ganz sparen</span><input type="checkbox" id="hold" ${x.hold?'checked':''}></label>`:''}
 </section>`;
}
let editing=null,previousFocus=null,pendingImport=null;
const iconNames={home:'Haus',shield:'Schutzschild',gift:'Geschenk',trend:'Wachstum',phone:'Smartphone',car:'Auto',heart:'Herz',bag:'Einkauf',bolt:'Energie',play:'Medien',briefcase:'Arbeit',coin:'Geld',plane:'Reisen',wallet:'Budget',users:'Gemeinschaft',bank:'Bank'};
Object.assign(iconNames,{"wifi": "WLAN", "water": "Wasser", "gas": "Tanken", "train": "Bahn & ÖPNV", "bike": "Fahrrad", "pet": "Haustier", "coffee": "Kaffee", "food": "Restaurant", "fitness": "Fitness & Sport", "shirt": "Kleidung", "medical": "Gesundheit & Apotheke", "book": "Bildung & Bücher", "baby": "Kind & Familie", "tools": "Werkzeug & Reparaturen", "internet": "Internet", "music": "Musik", "game": "Gaming", "monitor": "Computer & Technik", "insurance": "Versicherung", "tax": "Steuern & Gebühren", "parking": "Parken", "clean": "Haushalt & Reinigung", "calendar": "Termine & Beiträge", "vacation": "Urlaub", "building": "Wohnen & Immobilie"});
function resolvedTheme(){return state.theme==='system'?(window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light'):state.theme}
function applyTheme(){
 window.AppTheme?.set(state.theme);
 const dark=resolvedTheme()==='dark';
 document.documentElement.dataset.theme=dark?'dark':'light';
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#000000':'#ffffff');
 const button=document.getElementById('theme-button');
 if(button){const symbol=document.getElementById('fp-theme-icon')||button;symbol.innerHTML=icon(dark?'sun':'moon',18);button.setAttribute('aria-label',dark?'Helles Design aktivieren':'Dunkles Design aktivieren');button.title=dark?'Helles Design':'Dunkles Design';button.setAttribute('aria-pressed',String(dark));}
}
function updateInstallmentPreview(){
 const preview=document.getElementById('installmentpreview'),start=document.getElementById('startmonth'),duration=document.getElementById('duration');
 if(!preview||!start||!duration)return;
 const n=Number(duration.value),validStart=/^\d{4}-(0[1-9]|1[0-2])$/.test(start.value);
 preview.textContent=validStart&&Number.isInteger(n)&&n>=1&&n<=1200
  ?'Letzte Rate: '+monthLabel(plusMonths(start.value,n-1))
  :'Startmonat und eine Laufzeit von 1 bis 1200 Monaten eingeben.';
}

function accountManager(a){
 if(a.id==='giro')return '';
 return `<div class="fp-account-actions">
  <button class="textbtn" type="button" data-accountedit="${a.id}" aria-label="${esc(a.name)} bearbeiten">Bearbeiten</button>
  <button class="textbtn negative" type="button" data-accountdelete="${a.id}" aria-label="${esc(a.name)} entfernen">Entfernen</button>
 </div>`;
}
let accountEditingId=null;
function openAccountModal(id){
 const existing=id?getAccounts().find(a=>a.id===id):null;
 if(id==='giro'){toast('Das Girokonto bleibt als Eingangskonto erhalten.');return}
 previousFocus=document.activeElement;accountEditingId=id||null;
 const r=existing||{name:'',icon:'bank',color:'#5480df'},colors=['#687b70','#5480df','#ddae65','#a18ada','#167c62','#d27887','#739ead','#ba835a'];
 document.getElementById('modalroot').innerHTML='<div class="modalback"><section class="modal fp-modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><h2 id="dialogtitle">Konto '+(existing?'bearbeiten':'hinzufügen')+'</h2><button class="editbtn" data-action="close" aria-label="Schließen">'+icon('close')+'</button></div><form id="accountform"><div class="field"><label for="accountname">Kontoname</label><input id="accountname" name="name" maxlength="80" required value="'+esc(r.name)+'" placeholder="z. B. Urlaubskonto"></div><div class="field"><label for="accounticon">Symbol</label><select id="accounticon" name="icon">'+sortedIcons().map(([k,n])=>'<option value="'+k+'" '+(r.icon===k?'selected':'')+'>'+n+'</option>').join('')+'</select></div><div class="field"><label for="accountcolor">Akzentfarbe</label><select id="accountcolor" name="color">'+colors.map((c,i)=>'<option value="'+c+'" '+(r.color===c?'selected':'')+'>'+['Salbei','Blau','Gold','Lavendel','Grün','Rosé','Petrol','Terrakotta'][i]+'</option>').join('')+(colors.includes(r.color)?'':'<option value="'+r.color+'" selected>Vorhandene Farbe</option>')+'</select></div><p class="formerror" id="accounterror" role="alert"></p><div class="modalactions"><button class="primary" type="submit">Konto speichern</button></div></form></section></div>';
 focusModal();
}
function submitAccount(form){
 const f=new FormData(form),name=String(f.get('name')||'').trim(),ic=String(f.get('icon')),color=String(f.get('color'));
 let error='';
 if(!name||name.length>80)error='Bitte einen Kontonamen mit höchstens 80 Zeichen eingeben.';
 else if(getAccounts().some(a=>a.id!==accountEditingId&&a.name.toLocaleLowerCase('de-DE')===name.toLocaleLowerCase('de-DE')))error='Ein Konto mit diesem Namen ist bereits vorhanden.';
 else if(!Object.hasOwn(paths,ic)||!/^#[0-9a-fA-F]{6}$/.test(color))error='Bitte ein gültiges Symbol und eine Farbe wählen.';
 else if(!accountEditingId&&getAccounts().length>=100)error='Es sind höchstens 100 Konten möglich.';
 if(error){document.getElementById('accounterror').textContent=error;return}
 if(accountEditingId){const a=getAccounts().find(a=>a.id===accountEditingId);if(!a||a.id==='giro')return;Object.assign(a,{name,icon:ic,color});}
 else {let id='konto-'+Date.now();while(validAccount(id))id+='x';state.accounts.push({id,name,icon:ic,color});}
 closeModal();save();
}
function openDeleteAccount(id){
 const a=getAccounts().find(a=>a.id===id);if(!a||id==='giro'){toast('Das Girokonto kann nicht entfernt werden.');return}
 previousFocus=document.activeElement;
 document.getElementById('modalroot').innerHTML='<div class="modalback"><section class="modal fp-modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><h2 id="dialogtitle">Konto entfernen?</h2><button class="editbtn" data-action="close" aria-label="Schließen">'+icon('close')+'</button></div><p class="subtitle">Alle Zuordnungen von „'+esc(a.name)+'“ wechseln zum Ersatzkonto.</p><div class="field"><label for="replacementaccount">Ersatzkonto</label><select id="replacementaccount">'+getAccounts().filter(b=>b.id!==id).map(b=>'<option value="'+b.id+'">'+esc(b.name)+'</option>').join('')+'</select></div><div class="modalactions"><button class="secondary" data-action="close">Abbrechen</button><button class="dangerbtn" data-action="confirmdeleteaccount" data-id="'+id+'">Konto entfernen</button></div></section></div>';
 focusModal();
}
function removeAccount(id,replacement){
 if(id==='giro'||id===replacement||!validAccount(id)||!validAccount(replacement))return false;
 for(const k of ['e','s','r','g'])if(state.budgetAccounts[k]===id)state.budgetAccounts[k]=replacement;
 for(const k of ['essentials','rewards','growth'])for(const r of state[k])if(r.account===id)r.account=replacement;
 if(state.etfAccount===id)state.etfAccount=replacement;if(state.retirement.account===id)state.retirement.account=replacement;
 state.accounts=state.accounts.filter(a=>a.id!==id);return true;
}

function focusModal(){setTimeout(()=>document.querySelector('.modal input,.modal .primary,.modal button')?.focus(),50)}

function openModal(key,id){
 previousFocus=document.activeElement;
 const row=id?state[key].find(x=>x.id===id):null;
 editing={key,id};
 const fund=key==='funds',canInstall=['essentials','rewards'].includes(key),expense=Object.hasOwn(budgetFor,key);
 const titles={incomes:'Einnahme',essentials:'Ausgabe',rewards:'Lifestyle-Ausgabe',growth:'Anlage',funds:'ETF'};
 const r=row||{name:'',amount:0,percent:0,icon:({incomes:'briefcase',essentials:'home',rewards:'gift',growth:'trend'}[key]||'trend'),installment:false,start:month(),duration:12,account:'',shared:false,frequency:1};
 const symbol=fund?'':`<div class="field"><label for="entryicon">Symbol</label><select id="entryicon" name="icon">${sortedIcons().map(([k,n])=>`<option value="${k}" ${r.icon===k?'selected':''}>${n}</option>`).join('')}</select></div>`;
 const schedule=canInstall?`<label class="switchrow"><span>Ratenzahlung</span><input id="installment" name="installment" type="checkbox" ${r.installment?'checked':''}></label>
  <div id="dates" class="${r.installment?'':'hidden'}"><div class="field"><label for="startmonth">Erster Ratenmonat</label><input id="startmonth" name="start" type="month" value="${esc(r.start||month())}"></div><div class="field"><label for="duration">Anzahl Monate</label><input id="duration" name="duration" type="number" min="1" max="1200" step="1" inputmode="numeric" value="${esc(r.duration||12)}"></div><p class="tiny" id="installmentpreview"></p></div>`:'';
 const options=fund?'':`<details class="fp-detail fp-settings" id="entry-options"><summary class="fp-row"><span class="fp-row-copy"><strong>${expense?'Rhythmus, Konto & Symbol':'Symbol ändern'}</strong></span><span class="fp-chevron" aria-hidden="true">›</span></summary>
  ${expense?frequencyFields(r)+`<label class="switchrow"><span>Kosten hälftig teilen</span><input id="shared" name="shared" type="checkbox" ${r.shared?'checked':''}></label><div class="field"><label for="entryaccount">Konto</label><select id="entryaccount" name="account">${accountOptions(r.account||'',state.budgetAccounts[budgetFor[key]])}</select></div>`:''}
  ${schedule}${symbol}
 </details>`;
 document.getElementById('modalroot').innerHTML=`<div class="modalback"><section class="modal fp-modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle">
  <div class="modalhead"><h2 id="dialogtitle">${titles[key]} ${row?'bearbeiten':'hinzufügen'}</h2><button class="editbtn" type="button" data-action="close" aria-label="Schließen">${icon('close')}</button></div>
  <form id="entryform">
   <div class="field"><label for="entryname">Name</label><input id="entryname" name="name" maxlength="100" required value="${esc(r.name)}" placeholder="${fund?'z. B. MSCI World':''}"></div>
   <div class="field"><label for="entryamount" id="amountlabel">${fund?'Anteil an der ETF-Sparrate':'Betrag'}</label><div class="inputwrap"><input id="entryamount" name="amount" inputmode="decimal" required placeholder="${fund?'0':'0,00'}" value="${row?(fund?r.percent:r.amount):''}"><span class="suffix">${fund?'%':'€'}</span></div></div>
   ${expense?'<div id="sharepreview" class="status"></div>':''}
   ${options}
   <div id="formerror" class="formerror" role="alert"></div><div class="modalactions">${row?'<button type="button" class="dangerbtn" data-action="delete">Löschen</button>':''}<button class="primary" type="submit">Speichern</button></div>
  </form></section></div>`;
 updatePaymentPreview();updateInstallmentPreview();focusModal();
}
function updateSharedPreview(){const checkbox=document.getElementById('shared'),preview=document.getElementById('sharepreview');if(!checkbox||!preview)return;const amount=parseNumber(document.getElementById('entryamount').value);document.getElementById('amountlabel').textContent=checkbox.checked?'Monatlicher Gesamtbetrag':'Monatlicher Betrag';preview.classList.toggle('hidden',!checkbox.checked);preview.textContent=Number.isFinite(amount)?'Dein monatlicher Anteil: '+euro(personalAmount({amount,shared:true}))+' · von '+euro(amount)+' gesamt':'Gib den gemeinsamen Gesamtbetrag ein. Dein Anteil wird automatisch halbiert.';}
function closeModal(){document.getElementById('modalroot').innerHTML='';editing=null;pendingImport=null;previousFocus?.focus()}
function parseNumber(v){const s=String(v).trim().replace(/\s|€/g,'');return /^\d+(?:[.,]\d{1,2})?$/.test(s)?Number(s.replace(',','.')):NaN}
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.remove('hidden');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.add('hidden'),4300)}
function flushEdits(){const el=document.activeElement;if(el?.matches('input[data-number],input[data-v3number],input[data-currentvalue],#entryname,#entryamount'))el.blur()}
document.addEventListener('submit',e=>{if(e.target.id==='accountform'){e.preventDefault();submitAccount(e.target);return}if(e.target.id!=='entryform')return;e.preventDefault();const {key,id}=editing,f=new FormData(e.target),name=String(f.get('name')).trim(),amount=parseNumber(f.get('amount'));let err='';if(!name)err='Bitte gib eine Bezeichnung ein.';else if(!Number.isFinite(amount)||amount<0||amount>1e12)err='Bitte gib einen gültigen Betrag ein, zum Beispiel 125,50.';else if(key==='funds'&&amount>100)err='Ein ETF-Anteil darf höchstens 100 % betragen.';const installment=['essentials','rewards'].includes(key)&&f.get('installment')==='on',start=String(f.get('start')||''),duration=Number(f.get('duration')),mo=/^\d{4}-(0[1-9]|1[0-2])$/;if(installment&&(!mo.test(start)||!Number.isInteger(duration)||duration<1||duration>1200||!mo.test(plusMonths(start,duration-1))))err='Bitte einen gültigen Startmonat und eine Laufzeit von 1 bis 1200 Monaten eintragen.';if(['essentials','rewards','growth'].includes(key)&&!installment&&![1,3,6,12].includes(Number(f.get('frequency')||1)))err='Bitte einen gültigen Zahlungsrhythmus wählen.';if(!id&&state[key].length>=500)err='Maximal 500 Einträge pro Bereich sind möglich.';if(err){document.getElementById('formerror').textContent=err;return}const newId=id||Math.max(Date.now(),...state[key].map(r=>r.id+1)),row=key==='funds'?{id:newId,name,percent:amount,currentValue:id?(state.funds.find(x=>x.id===id)?.currentValue??null):null}:{id:newId,name,amount,icon:String(f.get('icon'))};if(['essentials','rewards','growth'].includes(key)){row.account=String(f.get('account')||'');row.shared=f.get('shared')==='on';row.frequency=installment?1:Number(f.get('frequency')||1);}if(['essentials','rewards'].includes(key))Object.assign(row,{installment,start,duration:installment?duration:12});if(id)state[key]=state[key].map(r=>r.id===id?row:r);else state[key].push(row);closeModal();save()});
document.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;if(btn.dataset.accountedit){openAccountModal(btn.dataset.accountedit);return}if(btn.dataset.accountdelete){openDeleteAccount(btn.dataset.accountdelete);return}if(Object.hasOwn(pages,btn.dataset.tab)){tab=btn.dataset.tab;render();const settings=btn.dataset.openAccountSettings!==undefined?document.getElementById('kontozuordnung'):null;if(settings){settings.open=true;settings.scrollIntoView?.({behavior:'smooth',block:'start'});}else window.scrollTo({top:0,behavior:'smooth'});return}if(btn.dataset.add){openModal(btn.dataset.add);return}if(btn.dataset.edit){const [key,id]=btn.dataset.edit.split(':');openModal(key,Number(id));return}if(btn.dataset.safety){state.safety=Number(btn.dataset.safety);save();return}switch(btn.dataset.action){case 'theme':state.theme=resolvedTheme()==='dark'?'light':'dark';save();break;case 'addaccount':openAccountModal();break;case 'confirmdeleteaccount':{const id=btn.dataset.id,target=document.getElementById('replacementaccount').value;if(removeAccount(id,target)){closeModal();save();toast('Konto entfernt und Zuordnungen übernommen.')}break}case 'close':closeModal();break;case 'delete':if(editing){state[editing.key]=state[editing.key].filter(r=>r.id!==editing.id);closeModal();save()}break;case 'clear':previousFocus=btn;document.getElementById('modalroot').innerHTML='<div class="modalback"><section class="modal fp-modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><h2 id="dialogtitle">'+(state.demo?'Eigener Plan':'Plan leeren?')+'</h2><button class="editbtn" data-action="close" aria-label="Schließen">'+icon('close')+'</button></div><p class="subtitle">'+(state.demo?'Die Beispieldaten werden durch einen leeren Plan ersetzt.':'Dein aktueller Plan wird gelöscht. Sichere ihn vorher über das Menü.')+'</p><div class="modalactions"><button class="secondary" type="button" data-action="close">Abbrechen</button><button class="'+(state.demo?'primary':'dangerbtn')+'" type="button" data-action="confirmclear">'+(state.demo?'Plan starten':'Plan leeren')+'</button></div></section></div>';focusModal();break;case 'confirmclear':{const theme=state.theme;state=fresh();state.theme=theme;}tab='plan';closeModal();save();break;case 'export':{flushEdits();applyContributions();const b=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='Finanzplaner-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Sicherung mit allen Kontozuordnungen erstellt.');break}case 'import':document.getElementById('importfile').click();break;case 'confirmimport':if(pendingImport){const imported=pendingImport;closeModal();state=imported;save();toast('Deine Sicherung wurde wiederhergestellt.')}break}});
document.addEventListener('change',e=>{const el=e.target;if(el.id==='shared'){updatePaymentPreview();return}if(el.name==='frequency'){updatePaymentPreview();return}if(el.id==='installment'){if(el.checked){const r=document.querySelector('input[name="frequency"][value="1"]');if(r)r.checked=true;}updatePaymentPreview();document.getElementById('dates').classList.toggle('hidden',!el.checked);updateInstallmentPreview();return}if(el.id==='startmonth'||el.id==='duration'){updateInstallmentPreview();return}if(el.dataset.number){const v=parseNumber(el.value);if(!Number.isFinite(v)||v<0||v>1e12){toast('Bitte einen gültigen Betrag eingeben, z. B. 125,50.');render();return}applyContributions();const before=calc();state[el.dataset.number]=v;if(el.dataset.number==='reserve'&&!before.full&&calc().full)state.hold=month();save();return}if(el.dataset.budgetaccount){state.budgetAccounts[el.dataset.budgetaccount]=el.value;save();return}if(el.id==='etfaccount'){state.etfAccount=el.value;save();return}if(el.id==='ret-account'){if(el.value===''||validAccount(el.value)){state.retirement.account=el.value;save()}return}if(el.id==='early'){state.early=el.checked;save()}if(el.id==='hold'){state.hold=el.checked?month():'';save()}if(el.id==='splitrange'){state.share=Number(el.value);save()}});
document.addEventListener('focusin',e=>{if(e.target.id==='entryamount'&&parseNumber(e.target.value)===0)e.target.select()});
document.addEventListener('input',e=>{if(e.target.id==='startmonth'||e.target.id==='duration')updateInstallmentPreview();if(e.target.id==='entryamount'||e.target.id==='shared')updatePaymentPreview();if(e.target.id==='splitrange'){const v=Number(e.target.value),s=calc().base.s;document.querySelector('.splitlabels').innerHTML='<span>Wealth<b>'+v+' %</b></span><span style="text-align:right">Lifestyle<b>'+(100-v)+' %</b></span>';document.getElementById('splitgrowth').textContent=euro(s*v/100);document.getElementById('splitrewards').textContent=euro(s*(1-v/100))}});
document.getElementById('importfile').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>2e6)throw Error();const data=upgrade(window.Vault?await window.Vault.importFile(file):JSON.parse(await file.text()));if(window.Vault?.locked)return;if(!valid(data))throw Error();pendingImport=data;previousFocus=document.activeElement;document.getElementById('modalroot').innerHTML='<div class="modalback"><section class="modal fp-modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><h2 id="dialogtitle">Sicherung importieren?</h2><button class="editbtn" data-action="close" aria-label="Schließen">'+icon('close')+'</button></div><p class="subtitle">Die Sicherung ersetzt deinen Plan. Offene ETF- und Notgroschenbuchungen werden nachgeholt.</p><div class="modalactions"><button class="secondary" data-action="close">Abbrechen</button><button class="primary" data-action="confirmimport">Planung ersetzen</button></div></section></div>';focusModal()}catch(err){toast('Diese Datei ist keine gültige Finanzplaner-Sicherung.')}e.target.value=''});
document.addEventListener('keydown',e=>{const modal=document.querySelector('.modal');if(!modal)return;if(e.key==='Escape'){closeModal();return}if(e.key==='Tab'){const nodes=[...modal.querySelectorAll('button,input,select')].filter(n=>!n.disabled&&n.offsetParent!==null),first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
document.getElementById('brandicon').innerHTML=icon('trend',21);document.getElementById('exporticon').innerHTML=icon('download',17);document.getElementById('importicon').innerHTML=icon('upload',17);
let lastMonth=month();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&state)flushEdits();if(document.visibilityState==='visible'&&lastMonth!==month()){lastMonth=month();render()}});
