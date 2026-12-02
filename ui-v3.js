'use strict';
const v2Render=render,v2Reserve=reserve;
const PERIODS={1:'Monatlich',3:'Vierteljährlich',6:'Halbjährlich',12:'Jährlich'};
function inputField(label,name,value,extra=''){return '<div class="field"><label for="'+esc(name)+'">'+esc(label)+'</label><input id="'+esc(name)+'" name="'+esc(name)+'" value="'+esc(value)+'" '+extra+'></div>'}
function frequencyFields(row){return '<fieldset class="frequency"><legend>Wie oft?</legend>'+Object.entries(PERIODS).map(([n,label])=>'<label><input type="radio" name="frequency" value="'+n+'" '+(Number(n)===(row.frequency||1)?'checked':'')+'><span>'+label+'</span></label>').join('')+'</fieldset>'}
function updatePaymentPreview(){
 const amountInput=document.getElementById('entryamount'),preview=document.getElementById('sharepreview'),shared=document.getElementById('shared');
 if(!amountInput||!preview||!shared)return;
 const installment=document.getElementById('installment')?.checked===true;
 const frequency=installment?1:Number(document.querySelector('input[name="frequency"]:checked')?.value||1);
 document.querySelectorAll('input[name="frequency"]').forEach(r=>r.disabled=installment);
 const amount=parseNumber(amountInput.value),label=document.getElementById('amountlabel');
 if(label)label.textContent=installment?(shared.checked?'Gemeinsame Monatsrate':'Monatsrate'):(shared.checked?'Gemeinsamer Betrag je Zahlung':'Betrag je Zahlung');
 preview.classList.remove('hidden');
 preview.textContent=Number.isFinite(amount)?'Dein Anteil: '+euro(personalAmount({amount,shared:shared.checked,frequency}))+' / Monat':'Betrag eingeben, um den Monatsanteil zu sehen.';
}
entries=function(key){return state[key].map(r=>{
 const expense=key!=='incomes',active=expense?activeExpense(r):true;
 const facts=[];
 if(expense){
  facts.push(accountName(r.account||state.budgetAccounts[budgetFor[key]]));
  if((r.frequency||1)!==1&&!r.installment)facts.push(euro(r.amount)+' '+PERIODS[r.frequency].toLocaleLowerCase('de-DE'));
  if(r.shared)facts.push('50 % Anteil');
  if(r.installment){
   const rest=installmentRemaining(r);
   if(r.start>month())facts.push('Ab '+monthLabel(r.start));
   else if(!active)facts.push('Abgeschlossen');
   else facts.push(rest.count+' '+(rest.count===1?'Rate':'Raten')+' offen · '+euro(rest.amount));
  }
 }
 return '<button type="button" class="fp-row" data-edit="'+key+':'+r.id+'"><span class="fp-row-icon">'+icon(r.icon)+'</span><span class="fp-row-copy"><strong>'+esc(r.name)+'</strong>'+(facts.length?'<small>'+esc(facts.join(' · '))+'</small>':'')+'</span><span class="fp-row-value'+(active?'':' muted')+'">'+euro(expense?personalAmount(r):r.amount)+'</span><span class="fp-chevron" aria-hidden="true">›</span></button>';
}).join('')||'<div class="empty">Noch keine Einträge.</div>'};
function actualAllocation(x){
 // Lifestyle bleibt vollständig reserviert; Überbuchungen zählen mit ihrem tatsächlichen Betrag.
 const lifestyle=Math.max(x.b.r,x.spent.r),used=x.spent.e+x.spent.s+lifestyle+x.spent.g;
 const free=Math.max(0,x.income-used),denom=Math.max(x.income,used)||1;
 const parts=[{name:'Essentials',amount:x.spent.e,color:C.e},{name:'Safety',amount:x.spent.s,color:C.s},{name:'Lifestyle',amount:lifestyle,color:C.r},{name:'Wealth',amount:x.spent.g,color:C.g},{name:'Unverplant',amount:free,color:'#bbc3be'}];
 return {used,denom,parts};
}
function autoCard(track){
 const a=state.auto[track],last=[...state.autoLog].reverse().find(x=>x.track===track);
 const status=a.enabled?'Am '+a.day+'. jedes Monats':'Aus';
 const history=last?' · Zuletzt +'+euro(last.amount)+' im '+monthLabel(last.date.slice(0,7)):'';
 return '<button class="fp-row" type="button" data-v3action="auto" data-track="'+track+'"><span class="fp-row-icon">'+icon('calendar')+'</span><span class="fp-row-copy"><strong>Automatisch fortschreiben</strong><small>'+status+history+'</small></span><span class="fp-chevron" aria-hidden="true">›</span></button>';
}
function balancerCard(){
 const result=balanceEtfs(state.portfolio,state.rate,state.funds);
 const fields=state.funds.map(f=>inputField(f.name+' · Wert in €','current-'+f.id,f.currentValue??'','data-currentvalue="'+f.id+'" inputmode="decimal"')).join('');
 const results=result.error?'<p class="status hold">'+esc(result.error)+'</p>':'<div class="balance-results">'+result.rows.map(r=>'<div class="fp-row"><span class="fp-row-copy"><strong>'+esc(r.name)+'</strong><small>Ziel '+number(r.target)+' % · danach '+number(r.after)+' %</small></span><b class="fp-row-value">'+euro(r.payment)+'</b></div>').join('')+'<div class="total"><span>Nächste Sparrate</span><b>'+euro(result.total)+'</b></div></div><p class="tiny">'+(result.exact?'Zielgewichte annähernd erreicht.':'Nähert sich den Zielgewichten an.')+' Nur Käufe, ohne Gebühren oder Mindestorder.</p>';
 return '<details id="etf-balancer" class="fp-detail balancer"><summary><b>ETF-Balancer</b><span>Vorschlag für die nächste Sparrate</span></summary><div class="balancercontent">'+fields+results+'</div></details>';
}
function etfCard(){
 const total=state.funds.reduce((s,f)=>s+f.percent,0),validTotal=Math.abs(total-100)<=1e-6;
 const positions=state.funds.map(f=>'<button class="fp-row" type="button" data-edit="funds:'+f.id+'"><span class="fp-row-icon">'+icon('trend')+'</span><span class="fp-row-copy"><strong>'+esc(f.name)+'</strong><small>'+euro(state.rate*f.percent/100)+' / Monat</small></span><b class="fp-row-value">'+number(f.percent)+' %</b><span class="fp-chevron" aria-hidden="true">›</span></button>').join('');
 return '<section class="card fp-panel"><header class="fp-hero"><p class="fp-kicker">ETF-Depot</p><p class="fp-hero-value">'+euro(state.portfolio)+'</p><p class="fp-hero-meta">'+euro(state.rate)+' monatliche Sparrate</p></header>'
  +'<details id="etf-settings" class="fp-detail"><summary>Sparplan bearbeiten</summary>'
  +'<div class="twofields">'+inputField('Depotwert in €','etf-current',state.portfolio,'inputmode="decimal" data-number="portfolio"')+inputField('Sparrate in € pro Monat','etfrate',state.rate,'inputmode="decimal" data-number="rate"')+'</div>'
  +'<div class="field"><label for="etfaccount">Konto für die Sparrate</label><select id="etfaccount">'+accountOptions(state.etfAccount,state.budgetAccounts.g)+'</select></div></details>'
  +'<div class="sectionhead fp-section-heading"><h2>Deine ETFs</h2><button class="round" type="button" data-add="funds" aria-label="ETF hinzufügen">+</button></div>'
  +(positions||'<p class="empty">Noch keine ETFs.</p>')
  +(positions?'<div class="total"><span>Zielgewichte gesamt</span><b class="'+(validTotal?'':'negative')+'">'+number(total)+' %</b></div>':'')
  +balancerCard()+autoCard('etf')+'</section>';
}
function retirementReferenceYear(r=state.retirement){
 return Math.max(2027,Number(month().slice(0,4)),Number(r.startMonth.slice(0,4)));
}
function childFields(children){
 return children.map((c,i)=>inputField('Kind '+(i+1)+' · letztes Förderjahr','childEnd'+i,c.endYear,'type="number" min="2026" max="2200" step="1" required data-childend="'+i+'"')).join('');
}
function retirementInputs(f){
 const rate=parseNumber(f.get('ret-rate')),rawCount=f.get('ret-childcount'),count=rawCount===null||rawCount===''?NaN:Number(rawCount);
 if(!Number.isFinite(rate)||rate<0||rate>570||!Number.isInteger(count)||count<0||count>20)return null;
 const children=Array.from({length:count},(_,i)=>({endYear:Number(f.get('childEnd'+i))}));
 if(children.some(c=>!Number.isInteger(c.endYear)||c.endYear<2026||c.endYear>2200))return null;
 return {rate,children};
}
function retirementGrantMarkup(input){
 if(!input)return '<p>Gib eine gültige Monatsrate und die Förderjahre ein.</p>';
 const annualOwn=Math.round(input.rate*1200)/100;
 const estimate={...state.retirement,children:input.children,eligible:true,birthDate:''};
 const annual=grantForYear(annualOwn,retirementReferenceYear(),estimate);
 return '<div class="pair"><span>Eigener Beitrag pro Jahr</span><b>'+euro(annualOwn)+'</b></div><div class="pair"><span>Grundzulage pro Jahr</span><b>'+euro(annual.base)+'</b></div><div class="pair"><span>Kinderzulage pro Jahr</span><b>'+euro(annual.children)+'</b></div><div class="pair"><strong>Förderung gesamt pro Jahr</strong><strong>'+euro(annual.total)+'</strong></div>';
}
function retirementCard(){
 const r=state.retirement;
 return '<section class="card fp-panel retirementcard">'+cardHead('Altersvorsorge','')
  +(r.migrationNote?'<div class="status">'+esc(r.migrationNote)+'</div>':'')
  +'<form id="retirementform"><div class="twofields">'+inputField('Eigenbeitrag in € pro Monat','ret-rate',r.rate,'inputmode="decimal" required')
  +inputField('Kinder mit Kinderzulage','ret-childcount',r.children.length,'type="number" min="0" max="20" step="1" required')+'</div>'
  +'<div id="children-fields" data-count="'+r.children.length+'">'+childFields(r.children)+'</div>'
  +'<div class="status"><b>Förderung für ein volles Beitragsjahr '+retirementReferenceYear(r)+'</b><div id="ret-grant" aria-live="polite">'+retirementGrantMarkup(r)+'</div></div>'
  +'<p class="tiny">Schätzung bei unmittelbarer Förderberechtigung, keine Förderzusage.</p>'
  +'<p id="ret-error" class="formerror" role="alert"></p><div class="modalactions"><button class="primary" type="submit">Speichern</button></div></form></section>';
}
function updateRetirementGrant(event){
 const el=event.target;
 if(!state||window.Vault?.locked||!(el.id==='ret-rate'||el.id==='ret-childcount'||el.dataset?.childend!==undefined))return;
 const form=document.getElementById('retirementform'),summary=document.getElementById('ret-grant');
 if(!form||!summary)return;
 if(el.id==='ret-childcount'){
  const n=el.value===''?NaN:Number(el.value),fields=document.getElementById('children-fields');
  if(fields&&Number.isInteger(n)&&n>=0&&n<=20&&n!==Number(fields.dataset.count)){
   const children=Array.from({length:n},(_,i)=>({endYear:document.getElementById('childEnd'+i)?.value??state.retirement.children[i]?.endYear??retirementReferenceYear()}));
   fields.innerHTML=childFields(children);fields.dataset.count=String(n);
  }
 }
 summary.innerHTML=retirementGrantMarkup(retirementInputs(new FormData(form)));
}
reserve=function(x){return v2Reserve(x)+'<section class="card fp-panel standalone-auto">'+autoCard('reserve')+'</section>';};
render=function(){
 if(!state||window.Vault?.locked)return;
 applyContributions();
 const open=[...document.querySelectorAll('details[id][open]')].map(x=>x.id);
 v2Render();storageLabels();for(const id of open){const el=document.getElementById(id);if(el)el.open=true;}
};
function openAuto(track){
 if(!state||window.Vault?.locked||!['etf','reserve'].includes(track))return;
 const a=state.auto[track];previousFocus=document.activeElement;
 document.getElementById('modalroot').innerHTML='<div class="modalback"><section class="modal fp-modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><h2 id="dialogtitle">'+trackName(track)+' fortschreiben</h2><button class="editbtn" type="button" data-action="close" aria-label="Schließen">'+icon('close')+'</button></div><form id="autoform" data-track="'+track+'"><label class="switchrow"><span><b>Monatlich fortschreiben</b><br><small>Nur in deiner Planung.</small></span><input type="checkbox" name="enabled" '+(a.enabled?'checked':'')+'></label><div class="field"><label for="autoday">Wann?</label><select id="autoday" name="day"><option value="2" '+(a.day===2?'selected':'')+'>Am 2. des Monats</option><option value="16" '+(a.day===16?'selected':'')+'>Am 16. des Monats</option></select></div>'+inputField('Ab welchem Monat?','autofirst',a.enabled?a.firstMonth:nextBookingMonth(a.day),'type="month" min="2026-01" '+(a.enabled&&a.lastMonth?'readonly':''))+'<p class="info">Fällige Beiträge werden nachgeholt. Wähle einen Start, ab dem die Beiträge noch nicht im Bestand stecken.</p>'+(track==='reserve'?'<p class="tiny">Im Zielmonat bleibt der volle Safety-Beitrag im Notgroschen.</p>':'')+'<p id="autoerror" class="formerror" role="alert"></p><div class="modalactions"><button class="primary" type="submit">Speichern</button></div></form></section></div>';focusModal();
}
document.addEventListener('submit',event=>{
 if(event.target.id==='retirementform'){
  event.preventDefault();
  if(!state||window.Vault?.locked)return;
  const values=retirementInputs(new FormData(event.target));
  if(!values){document.getElementById('ret-error').textContent='Bitte Rate (0–570 €), Kinderzahl (0–20) und Förderjahre prüfen.';return;}
  applyContributions();
  Object.assign(state.retirement,values);save();toast('Vorsorge gespeichert.');
 }
 if(event.target.id==='autoform'){
  event.preventDefault();const track=event.target.dataset.track;
  if(!state||window.Vault?.locked||!['etf','reserve'].includes(track))return;
  const f=new FormData(event.target),old=state.auto[track],enabled=f.get('enabled')==='on',day=Number(f.get('day')),first=String(f.get('autofirst'));
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(first)||first<'2026-01'||![2,16].includes(day)){document.getElementById('autoerror').textContent='Bitte gültigen Buchungstag und Startmonat wählen.';return}
  applyContributions();state.auto[track]={enabled,day,firstMonth:old.enabled&&old.lastMonth?old.firstMonth:first,lastMonth:old.enabled?old.lastMonth:'',bookedMonths:old.bookedMonths};closeModal();save();
 }
});
document.addEventListener('change',event=>{
 const el=event.target;
 if(el.id==='autoday'){const first=document.getElementById('autofirst');if(first&&!first.readOnly)first.value=nextBookingMonth(Number(el.value));}
 if(el.dataset.currentvalue){const id=Number(el.dataset.currentvalue),v=el.value.trim()===''?null:parseNumber(el.value),fund=state.funds.find(f=>f.id===id);if(!fund)return;if(v!==null&&(!Number.isFinite(v)||v<0||v>1e12)){toast('Bitte einen gültigen ETF-Wert in Euro eingeben.');render();return}fund.currentValue=v;save();}
 updateRetirementGrant(event);
});
document.addEventListener('input',updateRetirementGrant);
document.addEventListener('click',event=>{
 const button=event.target.closest('button');if(button?.dataset.v3action==='auto')openAuto(button.dataset.track);
});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')render()});
setInterval(()=>{if(document.visibilityState==='visible'&&state&&!window.Vault?.modalOpen&&!document.querySelector('.modal')&&!document.activeElement?.matches('input,select,textarea')&&applyContributions())render()},60000);
render();
