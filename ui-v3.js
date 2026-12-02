'use strict';
const v2Render=render,v2Overview=overview,v2Reserve=reserve;
const PERIODS={1:'Monatlich',3:'Vierteljährlich',6:'Halbjährlich',12:'Jährlich'};
function inputField(label,name,value,extra=''){return '<div class="field"><label for="'+name+'">'+label+'</label><input id="'+name+'" name="'+name+'" value="'+esc(value)+'" '+extra+'></div>'}
function frequencyFields(row){return '<fieldset class="frequency"><legend>Zahlungsrhythmus</legend>'+Object.entries(PERIODS).map(([n,label])=>'<label><input type="radio" name="frequency" value="'+n+'" '+(Number(n)===(row.frequency||1)?'checked':'')+'><span>'+label+'</span></label>').join('')+'</fieldset>'}
function updatePaymentPreview(){
 const amountInput=document.getElementById('entryamount'),preview=document.getElementById('sharepreview'),shared=document.getElementById('shared');
 if(!amountInput||!preview||!shared)return;
 const installment=document.getElementById('installment')?.checked===true;
 const frequency=installment?1:Number(document.querySelector('input[name="frequency"]:checked')?.value||1);
 document.querySelectorAll('input[name="frequency"]').forEach(r=>r.disabled=installment);
 const amount=parseNumber(amountInput.value),label=document.getElementById('amountlabel');
 if(label)label.textContent=installment?(shared.checked?'Gemeinsame Monatsrate':'Monatsrate'):(shared.checked?'Gemeinsamer Betrag je Zahlung':'Betrag je Zahlung');
 preview.classList.remove('hidden');
 preview.textContent=Number.isFinite(amount)?'Dein Monatsanteil: '+euro(personalAmount({amount,shared:shared.checked,frequency}))+' · '+euro(amount)+' '+PERIODS[frequency].toLocaleLowerCase('de-DE')+(shared.checked?' · davon 50 % für dich':''):'Betrag eingeben – die App rechnet ihn auf einen Monatsanteil um.';
}
entries=function(key){return state[key].map(r=>{
 const expense=key!=='incomes',active=expense?activeExpense(r):true;
 let details='';
 if(expense){
  details+='<div><dt>Konto</dt><dd>'+esc(accountName(r.account||state.budgetAccounts[budgetFor[key]]))+'</dd></div>';
  if(!r.installment&&(r.frequency||1)!==1)details+='<div><dt>Zahlung</dt><dd>'+euro(r.amount)+' '+PERIODS[r.frequency].toLowerCase()+'</dd></div>';
  if(r.shared)details+='<div><dt>Geteilt</dt><dd>50 % von '+euro(r.amount)+(r.frequency>1?' je Zahlung':'')+'</dd></div>';
  if(r.installment){const rest=installmentRemaining(r);details+='<div><dt>Laufzeit</dt><dd>'+monthLabel(r.start)+' – '+monthLabel(installmentEnd(r))+' · '+r.duration+' Monate</dd></div><div><dt>Verbleibend</dt><dd>'+euro(rest.amount)+' · '+rest.count+' Rate'+(rest.count===1?'':'n')+' offen</dd></div>';if(!active)details+='<div><dt>Status</dt><dd>'+(r.start>month()?'Beginnt später':'Abgeschlossen')+'</dd></div>'}
 }
 return '<div class="row expense-row"><span class="entryicon">'+icon(r.icon)+'</span><div class="entrycopy"><div class="entryname">'+esc(r.name)+'</div>'+(details?'<dl class="entrydetails">'+details+'</dl>':'')+'</div><span class="money '+(!active?'muted':'')+'">'+euro(expense?personalAmount(r):r.amount)+'</span><button class="editbtn" data-edit="'+key+':'+r.id+'" aria-label="'+esc(r.name)+' bearbeiten">'+icon('edit',15)+'</button></div>'
}).join('')||'<div class="empty">Noch keine Einträge. Mit + legst du den ersten an.</div>'};
function actualAllocation(x){
 // Lifestyle bleibt vollständig reserviert; Überbuchungen zählen mit ihrem tatsächlichen Betrag.
 const lifestyle=Math.max(x.b.r,x.spent.r),used=x.spent.e+x.spent.s+lifestyle+x.spent.g;
 const free=Math.max(0,x.income-used),denom=Math.max(x.income,used)||1;
 const parts=[{name:'Essentials',amount:x.spent.e,color:C.e},{name:'Safety',amount:x.spent.s,color:C.s},{name:'Lifestyle',amount:lifestyle,color:C.r},{name:'Wealth',amount:x.spent.g,color:C.g},{name:'Unverplant',amount:free,color:'#bbc3be'}];
 return {used,denom,parts};
}
function actualCard(x){
 const {parts,denom}=actualAllocation(x);
 let offset=0;const circles=parts.map(p=>{const pc=p.amount/denom*100,t='<circle cx="70" cy="70" r="53" fill="none" stroke="'+p.color+'" stroke-width="13" pathLength="100" stroke-dasharray="'+Math.max(0,pc-.6)+' '+(100-Math.max(0,pc-.6))+'" stroke-dashoffset="'+(-offset)+'" transform="rotate(-90 70 70)"/>';offset+=pc;return t}).join('');
 return '<section class="card actualcard">'+cardHead('Ist-Verteilung','Deine tatsächliche Budgetaufteilung')+'<div class="actualbody"><svg class="ring" viewBox="0 0 140 140" role="img" aria-label="Ist-Verteilung mit unverplantem Anteil">'+circles+'<text x="70" y="69" text-anchor="middle" font-size="22" font-weight="650">IST</text><text x="70" y="85" text-anchor="middle" font-size="9">DEIN BUDGET</text></svg><div class="legend actuallegend">'+parts.map(p=>'<div title="'+p.name+': '+euro(p.amount)+'"><i class="dot" style="background:'+p.color+'"></i><b>'+number(p.amount/denom*100)+'&nbsp;%</b><span>'+p.name+'</span></div>').join('')+'</div></div></section>';
}
overview=function(x){
 const shortage=x.remain.e+x.remain.g,{used}=actualAllocation(x);
 const safety='<section class="card">'+cardHead('Dein Sicherheitspolster','Notgroschen · '+({3:'Basis',5:'Komfort',7:'Maximum'}[state.safety]))+'<div class="big">'+euro(state.reserve)+'</div><p class="subtitle">von '+euro(x.target)+' Zielbetrag</p><div class="bar progresswide"><span style="width:'+(x.target?Math.min(100,state.reserve/x.target*100):0)+'%;background:'+C.s+'"></span></div><div class="pair"><span>'+(x.full?'Ziel erreicht':'Noch bis zum Ziel')+'</span><b>'+euro(Math.max(0,x.target-state.reserve))+'</b></div><button class="textbtn" style="margin-top:16px" data-tab="reserve">Notgroschen verwalten ↗</button></section>';
 const etf='<section class="card overview-etf">'+cardHead('Dein ETF-Sparplan','Dein eigener Vermögensaufbau')+'<div class="big">'+euro(state.portfolio)+'</div><p class="subtitle">aktueller Depotwert</p><div class="rule"></div><div class="pair"><span>Monatliche Sparrate</span><b>'+euro(state.rate)+'</b></div><div class="pair"><span>Zielaufteilung</span><span>'+state.funds.length+' ETF'+(state.funds.length===1?'':'s')+'</span></div><button class="textbtn" style="margin-top:16px" data-tab="plan" data-plan-section="etf">ETF-Sparplan bearbeiten ↗</button></section>';
 const retirement='<section class="card overview-retirement">'+cardHead('Dein Altersvorsorgedepot','Dein zweiter Depotbaustein')+'<div class="big">'+euro(state.retirement.value)+'</div><p class="subtitle">aktueller Depotwert</p><div class="rule"></div><div class="pair"><span>Monatlicher Eigenbeitrag</span><b>'+euro(state.retirement.rate)+'</b></div><button class="textbtn" data-tab="plan" data-plan-section="vorsorge" style="margin-top:16px">Vorsorge bearbeiten ↗</button></section>';
 return '<section class="card overview-income"><p class="eyebrow">Dein monatliches Nettoeinkommen</p><div class="huge">'+euro(x.income)+'</div><div class="available '+(x.free<-.005?'negative':'')+'">'+icon(x.free<0?'wallet':'trend',17)+'<b>'+euro(x.free)+'</b> '+(x.free<0?'insgesamt überplant':'noch unverplant')+(x.free>=.005?'<small class="happy-surplus">JUHUU 🐭</small>':'')+'</div><p class="tiny" style="margin-top:12px">Rest aus Essentials und Wealth. Lifestyle und Safety sind separat reserviert.</p></section><div class="overview-charts"><section class="card targetcard">'+cardHead('Ziel-Verteilung','Deine geplanten Budgets')+ring(x)+'</section>'+actualCard(x)+'</div><p class="info diagramnote">'+(used>x.income?'Überplant um '+euro(used-x.income)+'. Die Ist-Kreisanteile beziehen sich auf den gesamten verplanten Betrag.':'Die Ist-Anteile beziehen sich auf dein Einkommen.')+' Lifestyle ist einschließlich seines freien Budgets reserviert. Safety zählt als vorgesehener Sparbeitrag. Es werden keine Kontobuchungen ausgewertet.</p>'+(shortage<-.005?'<div class="alert">Essentials und Wealth sind zusammen um <b>'+euro(-shortage)+'</b> überplant.</div>':'')+(x.remain.r<-.005?'<div class="alert">Lifestyle ist um <b>'+euro(-x.remain.r)+'</b> überplant.</div>':'')+'<div class="budgetgrid">'+[['e','Essentials','home'],['s','Safety','shield'],['r','Lifestyle','gift'],['g','Wealth','trend']].map(([k,n,ic])=>budgetCard(k,n,ic,x)).join('')+'</div><div class="grid overview-assets">'+safety+'<div class="stack">'+etf+retirement+'</div></div><section class="card" style="margin-top:20px">'+cardHead('Bereit für den Monatsanfang?','Alle Konten und Überweisungsbeträge an einem Ort.')+'<button class="textbtn" data-tab="distribute">Einkommensverteiler öffnen ↗</button></section>';
};
function autoCard(track){const a=state.auto[track],last=[...state.autoLog].reverse().find(x=>x.track===track);return '<div class="autocard"><div><h3>Automatisch fortschreiben</h3><p class="tiny">'+(a.enabled?'Aktiv · jeweils am '+a.day+'. des Monats':'Aus · manuell gepflegter Stand')+(last?'<br>Zuletzt '+monthLabel(last.date.slice(0,7))+': +'+euro(last.amount):'')+'</p></div><button class="textbtn" data-v3action="auto" data-track="'+track+'">Einstellen ↗</button></div>'}
function balancerCard(){
 const result=balanceEtfs(state.portfolio,state.rate,state.funds);
 return '<details id="etf-balancer" class="balancer"><summary><b>ETF-Balancer</b><span>Zielgewichte mit der nächsten Sparrate annähern</span></summary><div class="balancercontent"><div class="pair"><span>Depotwert</span><b>'+euro(state.portfolio)+'</b></div><div class="pair"><span>Aktuelle Sparrate</span><b>'+euro(state.rate)+'</b></div><p class="info">Trage den aktuellen Wert jedes ETFs in Euro ein. Die Summe muss dem Depotwert oben entsprechen. Die Zielgewichte stammen aus deiner ETF-Aufteilung oben. Die Vorschläge betreffen ausschließlich neue Käufe.</p>'+state.funds.map(f=>'<div class="field"><label for="current-'+f.id+'">'+esc(f.name)+' · aktueller Wert in €</label><input id="current-'+f.id+'" data-currentvalue="'+f.id+'" inputmode="decimal" value="'+(f.currentValue??'')+'" placeholder="ETF-Wert in Euro"></div>').join('')+(result.error?'<div class="status hold">'+result.error+'</div>':'<div class="balance-results">'+result.rows.map(r=>'<div class="balance-result"><div><b>'+esc(r.name)+'</b><small>Ziel '+number(r.target)+' % · danach ca. '+number(r.after)+' %</small></div><b>'+euro(r.payment)+'</b></div>').join('')+'<div class="total"><span>Nächste Sparrate verteilt</span><span>'+euro(result.total)+'</span></div></div><p class="info">'+(result.exact?'Die Zielgewichte werden mit dieser Sparrate näherungsweise erreicht.':'Die Zielgewichte sind allein mit dieser Sparrate noch nicht erreichbar. Der Vorschlag nähert sie ohne Verkäufe bestmöglich an.')+' Rundung auf Cent; keine Berücksichtigung von Kursänderungen, Gebühren oder Mindestordervolumen.</p>')+'<p class="tiny" style="margin-top:12px">Manuelle Momentaufnahme: ETF-Werte bei Änderungen aktualisieren. Die Empfehlung ändert deine hinterlegten Zielgewichte nicht.</p></div></details>';
}
function etfCard(){const total=state.funds.reduce((s,f)=>s+f.percent,0);return '<section class="card">'+cardHead('Dein ETF-Sparplan','Wealth · dein frei verfügbares ETF-Depot')+inputField('Aktueller Depotwert','etf-current',state.portfolio,'inputmode="decimal" data-number="portfolio"')+inputField('Monatliche Gesamtsparrate','etfrate',state.rate,'inputmode="decimal" data-number="rate"')+'<div class="field"><label for="etfaccount">Konto für die Sparrate</label><select id="etfaccount">'+accountOptions(state.etfAccount,state.budgetAccounts.g)+'</select></div><div class="sectionhead"><h3>Zielaufteilung</h3><button class="round" data-add="funds" aria-label="ETF hinzufügen">+</button></div>'+state.funds.map(f=>'<div class="row"><div class="entrycopy"><div class="entryname">'+esc(f.name)+'</div><div class="entrysub">'+euro(state.rate*f.percent/100)+' bei regulärer Zielaufteilung</div></div><b class="money">'+number(f.percent)+' %</b><button class="editbtn" data-edit="funds:'+f.id+'" aria-label="'+esc(f.name)+' bearbeiten">'+icon('edit',15)+'</button></div>').join('')+'<div class="total"><span>Zielgewichte gesamt</span><span class="'+(Math.abs(total-100)<.01?'positive':'negative')+'">'+number(total)+' %</span></div>'+balancerCard()+autoCard('etf')+'</section>'}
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
 return '<section class="card retirementcard">'+cardHead('Dein Altersvorsorgedepot','Monatsrate und Förderung')
  +(r.migrationNote?'<div class="status">'+esc(r.migrationNote)+'</div>':'')
  +'<form id="retirementform">'+inputField('Dein monatlicher Eigenbeitrag in €','ret-rate',r.rate,'inputmode="decimal" required aria-describedby="ret-rate-hint"')
  +'<p class="tiny" id="ret-rate-hint">0 bis 570 € pro Monat. Die Förderung wird auf deinen Jahresbeitrag gerechnet.</p>'
  +inputField('Anzahl Kinder mit Kinderzulage','ret-childcount',r.children.length,'type="number" min="0" max="20" step="1" required aria-describedby="ret-child-hint"')
  +'<div id="children-fields" data-count="'+r.children.length+'">'+childFields(r.children)+'</div>'
  +'<p class="tiny" id="ret-child-hint">Zähle nur Kinder, für die dir die Kinderzulage zusteht. Das letzte Förderjahr eines Kindes zählt mit.</p>'
  +'<div class="status"><b>Förderung für ein volles Beitragsjahr '+retirementReferenceYear(r)+'</b><div id="ret-grant" aria-live="polite">'+retirementGrantMarkup(r)+'</div></div>'
  +'<p class="info">Modellrechnung bei unmittelbarer Förderberechtigung. Der errechnete Betrag ist keine Förderzusage.</p>'
  +'<p id="ret-error" class="formerror" role="alert"></p><button class="primary" style="width:100%;margin-top:16px" type="submit">Vorsorge speichern</button></form></section>';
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
plan=function(x){return '<div class="grid"><div class="stack">'+listCard('incomes','Einkommen','Alle monatlichen Netto-Einnahmen',x.income)+listCard('essentials','Essentials','Monatsanteile für deinen Alltag',x.spent.e)+listCard('rewards','Lifestyle','Monatsanteile für Freizeit und Raten',x.spent.r)+'</div><div class="stack">'+etfCard()+retirementCard()+listCard('growth','Weitere Wealth-Anlagen','VL, Gold und weitere Anlagen',expenseSum(state.growth))+'<section class="card"><div class="pair"><span>ETF-Sparplan</span><b>'+euro(state.rate)+'</b></div><div class="pair"><span>Altersvorsorgedepot · Eigenbeitrag</span><b>'+euro(state.retirement.rate)+'</b></div><div class="pair"><span>Weitere Anlagen</span><b>'+euro(expenseSum(state.growth))+'</b></div><div class="total"><span>Wealth insgesamt</span><span>'+euro(x.spent.g)+'</span></div><p class="info">Staatliche Zulagen sind kein eigenes Einkommen und belasten dein Wealth-Budget nicht zusätzlich.</p></section></div></div>'};
reserve=function(x){return v2Reserve(x)+'<section class="card standalone-auto" style="margin-top:20px">'+autoCard('reserve')+'<p class="info">Die automatische Fortschreibung verwendet den dann vorgesehenen Safety-Beitrag. Im Monat der Zielerreichung wird der volle Beitrag berücksichtigt; danach greift deine Verteilung.</p></section>'};
render=function(){
 if(!state||window.Vault?.locked)return;
 applyContributions();
 const open=[...document.querySelectorAll('details[id][open]')].map(x=>x.id);
 v2Render();storageLabels();for(const id of open){const el=document.getElementById(id);if(el)el.open=true;}
};
function openAuto(track){
 const a=state.auto[track];previousFocus=document.activeElement;
 document.getElementById('modalroot').innerHTML='<div class="modalback"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><h2 id="dialogtitle">'+trackName(track)+' fortschreiben</h2><button class="editbtn" data-action="close" aria-label="Schließen">'+icon('close')+'</button></div><form id="autoform" data-track="'+track+'"><label class="switchrow"><span><b>Automatische Aufbuchung aktivieren</b><br><small>Nur lokale Fortschreibung, keine Banküberweisung.</small></span><input type="checkbox" name="enabled" '+(a.enabled?'checked':'')+'></label><div class="field"><label for="autoday">Tag der monatlichen Aufbuchung</label><select id="autoday" name="day"><option value="2" '+(a.day===2?'selected':'')+'>Am 2. des Monats</option><option value="16" '+(a.day===16?'selected':'')+'>Am 16. des Monats</option></select></div>'+inputField('Erster Buchungsmonat','autofirst',a.enabled?a.firstMonth:nextBookingMonth(a.day),'type="month" min="2026-01" '+(a.enabled&&a.lastMonth?'readonly':''))+'<p class="info">War die App geschlossen, werden fällige Monate beim nächsten Öffnen nachgeholt – mit den bis dahin gespeicherten Sparraten. Bereits bearbeitete Monate werden nicht erneut addiert. Vergangene Startmonate nur wählen, wenn diese Beiträge noch nicht im aktuellen Wert enthalten sind.</p><p id="autoerror" class="formerror"></p><div class="modalactions"><button class="primary" type="submit">Einstellung speichern</button></div></form></section></div>';focusModal();
}
document.addEventListener('submit',event=>{
 if(event.target.id==='retirementform'){
  event.preventDefault();
  if(!state||window.Vault?.locked)return;
  const values=retirementInputs(new FormData(event.target));
  if(!values){document.getElementById('ret-error').textContent='Bitte eine Monatsrate von 0 bis 570 €, bis zu 20 Kinder und für jedes Kind ein gültiges letztes Förderjahr eingeben.';return;}
  applyContributions();
  Object.assign(state.retirement,values);save();toast('Vorsorge gespeichert.');
 }
 if(event.target.id==='autoform'){
  event.preventDefault();const f=new FormData(event.target),track=event.target.dataset.track,old=state.auto[track],enabled=f.get('enabled')==='on',day=Number(f.get('day')),first=String(f.get('autofirst'));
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
