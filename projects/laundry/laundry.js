'use strict';
const $=sel=>document.querySelector(sel);
const main=$('main'), modal=$('dialog');
let de=new URLSearchParams(location.search).get('lang')==='de';
const t=(en,german)=>de?german:en;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(2,'0');
const iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const date=s=>new Date(s+'T12:00:00');
const today=iso(new Date());
function shift(s,n,months=false){
  const d=date(months?s+'-01':s);
  if(months)d.setMonth(d.getMonth()+n);else d.setDate(d.getDate()+n);
  return iso(d).slice(0,months?7:10);
}
const fmt=s=>s.split('-').reverse().join('.');
const readable=(s,opts)=>date(s).toLocaleDateString(de?'de-CH':'en-GB',opts);
const monthName=m=>readable(m+'-01',{month:'long',year:'numeric'});
const round=n=>Math.round(n*100)/100;
const sum=list=>round(list.reduce((a,b)=>a+b,0));
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const paths={
 entry:'M12 5v14M5 12h14M3 3h18v18H3z',day:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15h3',
 month:'M3 4h18v16H3zM3 9h18M3 15h18M9 9v11m6-11v11',
 search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6',
 export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 clients:'M15 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M3 21v-2a8 6 0 0 1 16 0v2M18 4q5 3 0 6m1 4q3 1 3 6',
 print:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6z',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',del:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',settings:'M3 7h8m5 0h5M3 17h3m5 0h10M11 5h5v4h-5zM6 15h5v4H6z'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const btn=(a,label,cls='',extra='')=>`<button type="button" class="${cls}" data-act="${a}" ${extra}>${label}</button>`;
const ib=(a,k,label)=>btn(a,icon(k),k==='del'?'danger':'',`aria-label="${label}" title="${label}"`);
const card=(s)=>'<div class="card">'+s+'</div>';
const row=(s)=>'<div class="row">'+s+'</div>';
const actions=s=>'<div class="actions">'+s+'</div>';
const help=s=>'<p class="help">'+s+'</p>';
const title=s=>'<h2>'+s+'</h2>';
const tags=()=>({entry:t('Entry','Eintrag'),day:t('Day','Tag'),month:t('Month','Monat'),search:t('Search','Suche'),export:'Export',clients:t('Clients','Kunden')});
const catalog=[['Flat linen','Flachwäsche'],['Towels','Handtücher'],['Bathrobes','Bademäntel'],['Sheets','Bettlaken'],['Aprons','Schürzen'],['Napkins','Servietten'],['Tea towels','Küchentücher'],['Tablecloths','Tischtücher'],['Shirts','Hemden'],['Bath mats','Badematten']];
const item=i=>t(...catalog[i]);
const unit=i=>Number(i)===0?'kg':t('pcs','Stk.');
const key='ng.laundry.demo.v1';
function seed(){
 const clients=['Hotel Morgenrot','Bistro Salvia','Spa Mirabel','Café Azur','Hotel Lindenhof','Studio Alto'].map((name,i)=>({id:801+i,name,items:[[0,1,2,3,9],[0,4,5,6,7],[0,1,2,9],[0,5,6],[0,3,1,8],[0,1,9]][i]}));
 let id=0;
 const entries=[];
 for(let ago=182;ago>=0;ago--){
   const d=shift(today,-ago);
   clients.forEach((c,i)=>{
     if(ago===0?i>=3:(ago+i*3)%7>2)return;
     const q={};
     for(const k of c.items)q[k]=k===0?round(15+i*4+((ago*23)%99)/10):3+(ago*7+i*4+k*5)%29;
     entries.push({id:++id,c:c.id,d,q});
   });
 }
 return {clients,entries,locked:[],id};
}
let db,temporary=false;
try{db=JSON.parse(localStorage.getItem(key))}catch{}
if(!db)db=seed();
function persist(){
 try{localStorage.setItem(key,JSON.stringify(db))}catch{temporary=true}
}
persist();
let tab='entry',day=today,month=today.slice(0,7),selected=0,editId=0,report=db.clients[0].id,metric=0,timer;
const client=id=>db.clients.find(c=>c.id===Number(id));
const get=id=>db.entries.find(e=>e.id===Number(id));
const locked=d=>db.locked.includes(d.slice(0,7));
const daily=()=>db.entries.filter(e=>e.d===day);
const monthly=(m=month,id=0)=>db.entries.filter(e=>e.d.startsWith(m)&&(!id||id===e.c)).sort((a,b)=>a.d.localeCompare(b.d));
const totals=list=>[list.length,sum(list.map(e=>e.q[0]||0)),sum(list.flatMap(e=>Object.keys(e.q).filter(i=>i!=='0').map(i=>e.q[i])))];
const summary=list=>{const [n,k,p]=totals(list);return n+' × · '+k+' kg · '+p+' '+unit(1)};
const stats=list=>'<div class="stats">'+totals(list).map((n,i)=>'<div><b>'+n+'</b><small>'+[t('Deliveries','Lieferungen'),'kg',t('Pieces','Stück')][i]+'</small></div>').join('')+'</div>';
const msgLocked=()=>'<div class="alert">'+t('Month closed. Reopen it in Export to make changes.','Monat abgeschlossen. Unter Export wieder öffnen, um Änderungen vorzunehmen.')+'</div>';
const none=()=>help(t('No matching deliveries.','Keine passenden Lieferungen.'));
function toast(s,more=''){
 clearTimeout(timer);$('#notice').innerHTML=esc(s)+more;
 timer=setTimeout(()=>$('#notice').replaceChildren(),more?8000:3500);
}
const cancel=()=>btn('cancel',t('Cancel','Abbrechen'));
function ask(body){modal.innerHTML=body;if(!modal.open)modal.showModal()}
function confirmAction(question,yes,fn){
 ask(title(question)+actions(cancel()+btn('yes',yes,'primary')));
 modal.querySelector('[data-act=yes]').onclick=()=>{modal.close();fn()};
}
function go(next){
 selected=editId=0;tab=next;render();window.scrollTo(0,0);
}
function controls(m=false){
 const d=m?month:day;
 return `<div class="row date">${ib('previous','prev',t('Previous','Zurück'))}<label class="datepick">${icon(m?'month':'day')} ${m?monthName(d):fmt(d)}<input id="when" aria-label="${m?tags().month:t('Date','Datum')}" type="${m?'month':'date'}" value="${d}" min="2000-01${m?'':'-01'}" max="2099-12${m?'':'-31'}"></label>${ib('following','next',t('Next','Weiter'))}</div>`+
 (m?actions(btn('today',t('Current month','Aktueller Monat'),'mini')):row('<small>'+readable(day,{weekday:'long'})+'</small>'+actions(btn('yesterday',t('Yesterday','Gestern'),day===shift(today,-1)?'active':'')+btn('today',t('Today','Heute'),day===today?'active':''))))+
 (locked(d)?msgLocked():!m&&(d>today||d<shift(today,-31))?'<div class="alert">'+t('Check the delivery date.','Lieferdatum prüfen.')+'</div>':'');
}
function usual(c){
 return db.entries.filter(e=>e.c===c.id&&e.d<day&&e.d>=shift(day,-42)&&date(e.d).getDay()===date(day).getDay()).length>=2;
}
const match=(c,q)=>norm(c.id+' '+c.name).includes(norm(q));
function picker(list,action){
 return list.map(c=>btn(action+':'+c.id,`<span class="chip">${c.id}</span><span class="grow">${esc(c.name)}<small>${action==='pick'?(daily().some(e=>e.c===c.id)?t('Already entered','Bereits erfasst'):usual(c)?t('Usually delivered today','Heute üblich'):t('No entry yet','Noch offen')):c.items.length+' '+t('items','Artikel')}</small></span>${icon('next')}`,'choice')).join('')||help(t('No results','Keine Treffer'));
}
function clientList(action){
 const list=[...db.clients];
 if(action==='pick'){
   const rank=c=>daily().some(e=>e.c===c.id)?2:usual(c)?0:1;
   list.sort((a,b)=>rank(a)-rank(b));
 }
 return `<input id="filter" type="search" aria-label="${t('Find client','Kunde suchen')}" placeholder="${t('Search by name or number','Name oder Kundennummer')}"><div class="list" id="hits" data-kind="${action}">${picker(list,action)}</div>`;
}
function delivery(e){
 return `<div class="line"><div class="grow"><b>${esc(client(e.c).name)}</b><small>${fmt(e.d)} · ${totals([e])[1]} kg · ${totals([e])[2]} ${unit(1)}</small></div>${actions(ib('print:'+e.id,'print',t('Print','Drucken'))+(locked(e.d)?'':ib('edit:'+e.id,'edit',t('Edit','Bearbeiten'))+ib('delete:'+e.id,'del',t('Delete','Löschen'))))}</div>`;
}
function dayPanel(){
 const list=daily(),open=db.clients.filter(c=>!list.some(e=>e.c===c.id));
 return card(row(title(fmt(day))+ (list.length?btn('printAll',icon('print')+' '+t('Print all','Alle drucken'),'mini'):''))+stats(list)+(list.length?'<div>'+list.map(delivery).join('')+'</div>':none()))+
 (open.length&&!locked(day)?card(title(t('No entry yet','Noch ohne Eintrag'))+actions(open.map(c=>btn('pick:'+c.id,esc(c.name)+(usual(c)?' •':' '))).join(''))+help(t('• Usually delivered on this weekday','• An diesem Wochentag üblich'))):'');
}
function entry(){
 const c=client(selected),e=get(editId);
 return '<div class="grid"><div class="stack">'+card(controls())+(c?card(row(title(esc(c.name))+(e?cancel():btn('change',t('Change','Ändern'),'mini')))+
 help(t('Add batches with +, e.g. 12+8. Use decimals for kg only.','Mengen mit + addieren, z. B. 12+8. Dezimalwerte nur bei kg.'))+
 '<div>'+c.items.map(i=>`<label class="qty"><span>${item(i)}<small>${1000+i} · ${unit(i)}</small></span><input autocomplete="off" maxlength="40" inputmode="text" data-item="${i}" placeholder="${i?'0':'0.0'}" value="${e?.q[i]||''}"></label>`).join('')+'</div><div id="running"></div><div id="error" role="alert"></div>'+
 (locked(day)?'':'<div class="actions save">'+btn('save',t('Save','Speichern'),'primary')+btn('savePrint',icon('print')+t('Save & print','Speichern & drucken'))+'</div>')):
 card(title(t('Choose a client','Kunde wählen'))+clientList('pick')) )+'</div><div id="daily" class="stack">'+dayPanel()+'</div></div>';
}
function readQty(){
 const q={};
 for(const input of document.querySelectorAll('[data-item]')){
   const i=input.dataset.item;
   if(!input.value.trim())continue;
   const chunks=input.value.trim().replaceAll(',','.').split('+').map(v=>v.trim());
   if(chunks.some(v=>!(i==='0'?/^\d{1,5}(\.\d{1,2})?$/:/^\d{1,5}$/).test(v)))return {bad:input};
   const value=sum(chunks.map(Number));if(value>99999)return {bad:input};
   if(value)q[i]=value;
 }
 return {q};
}
function running(){
 const {q,bad}=readQty();
 $('#running').textContent=bad?'':totals([{q}])[1]+' kg · '+totals([{q}])[2]+' '+unit(1);
 $('#error').textContent='';
}
function save(print){
 const {q,bad}=readQty();
 if(locked(day)||!client(selected)||editId&&locked(get(editId).d))return;
 if(bad||!Object.keys(q).length){
   $('#error').innerHTML='<div class="alert">'+(bad?t('Check the quantity. Use whole pieces and up to two decimals for kg.','Menge prüfen. Ganze Stückzahlen und maximal zwei Dezimalstellen für kg.'):t('Enter at least one quantity.','Mindestens eine Menge eingeben.'))+'</div>';
   bad?.focus();return;
 }
 const existing=daily().find(e=>e.c===selected&&e.id!==editId);
 function commit(mode){
   const target=existing&&mode!=='both'?existing:null;
   if(target&&mode==='merge'){
     for(const [k,v] of Object.entries(target.q))q[k]=round((q[k]||0)+v);
     if(Object.values(q).some(v=>v>99999))return toast(t('Quantity exceeds 99,999.','Menge über 99’999.'));
   }
   const id=target?.id||editId||++db.id;
   const rec={id,c:selected,d:day,q};
   db.entries=db.entries.filter(e=>e.id!==id&&e.id!==editId);
   db.entries.push(rec);persist();go('entry');toast(t('Saved · ','Gespeichert · ')+client(rec.c).name);
   if(print)printRows([rec]);
 }
 if(!existing)return commit('both');
 ask(title(t('Another delivery on this date','Weitere Lieferung am selben Tag'))+help(esc(client(selected).name)+' · '+fmt(day))+
 actions(btn('merge',t('Add quantities','Zusammenzählen'),'primary')+btn('replace',t('Replace','Ersetzen'))+btn('both',t('Keep both','Beide behalten'))+cancel()));
 for(const b of modal.querySelectorAll('button:not([data-act=cancel])'))b.onclick=()=>{modal.close();commit(b.dataset.act)};
}

function sheet(c,list){
 const cols=c.items;
 return [[c.id, c.name, monthName(month)], [t('Date','Datum'),...cols.map(i=>item(i)+' ('+unit(i)+')')],
 ...list.map(e=>[fmt(e.d),...cols.map(i=>e.q[i]||0)]),['Total',...cols.map(i=>sum(list.map(e=>e.q[i]||0)))]];
}
function exportFiles(id){
 const files=[];
 for(const c of db.clients){
   const list=monthly(month,c.id);
   if(!list.length||id&&c.id!==id)continue;
   files.push([c.id+'-'+month+'.xlsx',workbook.make(sheet(c,list))]);
 }
 if(files.length)workbook.download(files,id?null:'Laundry-'+month+'.zip');
}
function csv(){
 const list=monthly(month,report);
 if(!list.length)return;
 const rows=sheet(client(report),list).slice(1);
 const a=document.createElement('a');
 a.download=report+'-'+month+'.csv';
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function printRows(list){
 const slips=list.map(e=>{
   const c=client(e.c);
   const slip=`<section class="slip"><b>Wäscherei · DEMO</b><h1>${t('Delivery note','Lieferschein')}</h1>
     <h2>${esc(c.name)}</h2><p>${t('Client','Kunde')} ${c.id} · ${fmt(e.d)} · #${e.id}</p>
     <table><thead><tr><th>${t('Item','Artikel')}</th><th>${t('Quantity','Menge')}</th></tr></thead><tbody>
     ${c.items.filter(i=>e.q[i]).map(i=>'<tr><td>'+item(i)+'</td><td>'+e.q[i]+' '+unit(i)+'</td></tr>').join('')}</tbody>
     <tfoot><tr><td>Total</td><td>${totals([e])[1]} kg · ${totals([e])[2]} ${unit(1)}</td></tr></tfoot></table></section>`;
   return slip+slip;
 });
 $('#paper').innerHTML=slips.join('');window.print();
}
function selectClients(id,chosen,all=false){
 return `<select id="${id}" aria-label="${tags().clients}">${all?'<option value="0">'+t('All clients','Alle Kunden')+'</option>':''}${db.clients.map(c=>`<option value="${c.id}" ${c.id===chosen?'selected':''}>${c.id} · ${esc(c.name)}</option>`).join('')}</select>`;
}
function monthPanel(){
 const c=client(report),list=monthly(month,report),rows=sheet(c,list);
 const table='<div class="scroll"><table><thead><tr>'+rows[1].map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+
 rows.slice(2,-1).map((r,i)=>'<tr><td>'+btn((locked(month)?'print:':'edit:')+list[i].id,r[0],'mini')+'</td>'+r.slice(1).map(v=>'<td>'+(v||'–')+'</td>').join('')+'</tr>').join('')+'</tbody><tfoot><tr>'+rows.at(-1).map(v=>'<td>'+v+'</td>').join('')+'</tr></tfoot></table></div>';
 return '<div class="stack">'+card(controls(true)+selectClients('report',report))+card('<div class="row wrap">'+title(esc(c.name))+(list.length?actions(btn('csv','CSV ↓')+btn('xlsx:'+report,'Excel ↓','primary')):'')+'</div>'+stats(list)+(list.length?table+help(locked(month)?t('Select a date to print.','Zum Drucken Datum wählen.'):t('Select a date to edit the delivery.','Zum Bearbeiten Datum wählen.')):none()))+'</div>';
}
function results(){
 const q=norm($('#query').value),who=Number($('#who').value);
 const low=Number($('#low').value),high=$('#high').value===''?Infinity:Number($('#high').value);
 const list=($('#all').checked?db.entries:monthly()).filter(e=>!who||e.c===who);
 const found=[];
 for(const e of list){
   const pairs=Object.entries(e.q).filter(([i,v])=>v>=low&&v<=high&&norm([1000+Number(i),...catalog[i],e.c,client(e.c).name].join(' ')).includes(q));
   if(pairs.length)found.push({...e,q:Object.fromEntries(pairs)});
 }
 found.sort((a,b)=>b.d.localeCompare(a.d));
 $('#results').innerHTML=found.length?stats(found)+db.clients.map(c=>{
   const group=found.filter(e=>e.c===c.id);
   return group.length?`<details ${who||found.length<=10?'open':''}><summary>${esc(c.name)} · ${summary(group)}</summary>${group.map(e=>btn((locked(e.d)?'print:':'edit:')+e.id,'<span class="grow">'+fmt(e.d)+'<small>'+Object.entries(e.q).map(([i,v])=>item(i)+' '+v+' '+unit(i)).join(' · ')+'</small></span>'+icon(locked(e.d)?'print':'edit'),'choice')).join('')}</details>`:'';
 }).join(''):none();
}
function searchPanel(){
 return '<div class="grid">'+card(controls(true)+`<input type="search" id="query" aria-label="${tags().search}" placeholder="${t('Item, client or number','Artikel, Kunde oder Nummer')}">`+
 actions([1,4,5].map(i=>btn('example:'+i,item(i))).join(''))+selectClients('who',0,true)+
 row('<label>Min<input id="low" type="number" min="0" step="any"></label><label>Max<input id="high" type="number" min="0" step="any"></label>')+
 '<label><input id="all" type="checkbox"> '+t('All months','Alle Monate')+'</label>')+'<div class="card" id="results"></div></div>';
}
function warnings(list){
 const issues=[];
 for(const e of list){
   const msg=[];
   if(e.d>today)msg.push(t('Future date','Zukünftiges Datum'));
   if(list.some(other=>other.id<e.id&&e.c===other.c&&e.d===other.d))msg.push(t('Multiple deliveries','Mehrere Lieferungen'));
   for(const [i,value] of Object.entries(e.q)){
     const values=list.filter(o=>o.c===e.c&&o.q[i]).map(o=>o.q[i]).sort((a,b)=>a-b);
     const mid=Math.floor(values.length/2),median=(values[mid]+values[values.length-1-mid])/2;
     if(values.length>=4&&value>=3*median&&value-median>=20)msg.push(item(i)+' '+value+' · '+t('Unusually high','Ungewöhnlich hoch'));
   }
   if(msg.length)issues.push(btn((locked(e.d)?'print:':'edit:')+e.id,esc(client(e.c).name)+' · '+fmt(e.d)+' · '+msg.join(', '),'choice alert'));
 }
 return issues;
}
function chart(){
 const months=Array.from({length:6},(_,i)=>shift(month,i-5,true));
 const values=months.map(m=>totals(monthly(m))[metric+1]);
 const max=Math.max(1,...values);
 return row(title(t('Six months','Sechs Monate'))+actions([0,1].map(i=>btn('metric:'+i,unit(i),metric===i?'active':'')).join('')))+
 '<div class="chart">'+months.map((m,i)=>{
  const h=values[i]/max*96;
  return btn('jump:'+m,`${values[i]}<svg viewBox="0 0 44 100"><rect x="4" width="36" y="${100-h}" height="${h}" rx="5" fill="${i===5?'#195bdd':'#aecaff'}"/></svg>${readable(m+'-01',{month:'short'})}`);
 }).join('')+'</div>';
}
function exportsPanel(){
 const list=monthly(),issues=warnings(list),closed=locked(month);
 const clients=db.clients.filter(c=>list.some(e=>e.c===c.id));
 const before=shift(month,-1,true);
 const rows=clients.map(c=>{
   const records=monthly(month,c.id);
   const prev=totals(monthly(before,c.id))[metric+1],now=totals(records)[metric+1];
   return `<div class="line"><div class="grow"><b>${esc(c.name)}</b><small>${summary(records)}</small>
   <small>${now} ${unit(metric)} · ${t('Last month','Vormonat')} ${prev} ${unit(metric)}</small></div>${actions(btn('show:'+c.id,t('View','Ansehen'))+btn('xlsx:'+c.id,'Excel ↓'))}</div>`;
 }).join('');
 return '<div class="grid"><div class="stack">'+card(controls(true)+stats(list)+(list.length?actions(btn('zip','ZIP ↓ ('+clients.length+')','primary')+btn('lock',closed?t('Reopen month','Wieder öffnen'):t('Close month','Monat abschliessen')))+help(t('One Excel workbook per client. Sample templates only.','Eine Excel-Datei pro Kunde mit Mustervorlagen.')):none()))+
 card(chart())+(issues.length?card(title(t('Review','Hinweise')+' ('+issues.length+')')+issues.join('')):'')+'</div>'+card(title(tags().clients)+'<div>'+rows+'</div>'+(rows?'':none()))+'</div>';
}
function manage(id){
 const c=client(id),items=c?.items||[0,1];
 const used=db.entries.filter(e=>e.c===id);
 const fixed=used.some(e=>locked(e.d));
 const opts=catalog.map((_,i)=>`<label><input type="checkbox" value="${i}" ${items.includes(i)?'checked':''} ${fixed||used.some(e=>e.q[i])?'disabled':''}> ${item(i)} · ${unit(i)}</label>`).join('');
 ask(title(c?esc(c.name):t('New client','Neuer Kunde'))+
 `<label>${t('Fictional name','Fiktiver Name')}<input id="name" maxlength="38" value="${esc(c?.name||'')}" ${fixed?'disabled':''}></label><div class="stack">${opts}</div>`+
 help(fixed?t('Reopen closed months to edit this client.','Zum Bearbeiten abgeschlossene Monate wieder öffnen.'):t('Items already used in deliveries are kept.','Bereits verwendete Artikel bleiben erhalten.'))+
 '<div id="problem" role="alert"></div>'+actions(cancel()+(fixed?'':btn('update',t('Save','Speichern'),'primary')+(c&&!used.length?btn('remove',t('Delete','Löschen'),'danger'):''))));
 if(fixed)return;
 if(c&&!used.length)modal.querySelector('[data-act=remove]').onclick=()=>{
   db.clients=db.clients.filter(x=>x.id!==id);if(report===id)report=db.clients[0].id;
   modal.close();persist();render();
 };
 modal.querySelector('[data-act=update]').onclick=()=>{
   const name=$('#name').value.trim(),items=[...modal.querySelectorAll('input:checked')].map(x=>Number(x.value));
   if(!name||!items.length||db.clients.some(x=>x.id!==id&&norm(x.name)===norm(name))){
     $('#problem').textContent=t('Choose a unique name and at least one item.','Eindeutigen Namen und mindestens einen Artikel wählen.');return;
   }
   if(c)Object.assign(c,{name,items});else db.clients.push({id:Math.max(...db.clients.map(x=>x.id))+1,name,items});
   modal.close();persist();render();
 };
}

function settings(){
 ask(title(t('About this demo','Über diese Demo'))+
 '<p>'+t('Pick a client, enter quantities and save. Review deliveries by day or month. Export creates one Excel workbook per client. Printing produces two copies per delivery.','Kunde wählen, Mengen eingeben und speichern. Lieferungen nach Tag oder Monat prüfen. Der Export erstellt eine Excel-Datei pro Kunde. Pro Lieferung werden zwei Exemplare gedruckt.')+'</p>'+
 help(t('Fictional data only. No connection to the client system.','Nur fiktive Daten. Keine Verbindung zum Kundensystem.'))+
 actions(btn('cancel',t('Close','Schliessen'))+btn('reset',t('Reset demo','Demo zurücksetzen'),'danger')));
}
function refreshList(){
 const panel=$('#daily');
 if(panel)panel.innerHTML=dayPanel();
}
function render(){
 document.documentElement.lang=t('en','de-CH');
 $('#back').href=t('/','/de/')+'#laundry';
 $('#tools').innerHTML=btn('language',t('DE','EN'))+ib('settings','settings',t('Settings','Einstellungen'));
 $('nav').innerHTML=Object.entries(tags()).map(([k,v])=>btn('tab:'+k,icon(k)+v,'tab'+(tab===k?' active':''),tab===k?'aria-current="page"':'')).join('');
 const heading={entry:editId?t('Edit delivery','Eintrag bearbeiten'):t('New delivery','Eintrag erfassen'),day:t('Daily deliveries','Tagesübersicht'),month:t('Monthly statement','Monatsübersicht'),search:t('Search deliveries','Lieferungen suchen'),export:t('Monthly export','Monatsexport'),clients:tags().clients};
 const panel={entry,day:()=>'<div class="grid">'+card(controls())+'<div class="stack">'+dayPanel()+'</div></div>',month:monthPanel,search:searchPanel,export:exportsPanel,
 clients:()=>card(row(title(t('Client directory','Kundenliste'))+btn('new',t('+ New client','+ Neuer Kunde'),'primary'))+clientList('manage'))};
 main.innerHTML='<div class="title"><h1>'+heading[tab]+'</h1><div class="muted"><span class="chip">Demo</span> '+(temporary?t('Temporary session','Temporäre Sitzung'):t('Sample data · Saved in this browser','Beispieldaten · Lokal gespeichert'))+'</div></div>'+panel[tab]();
 if(tab==='search')results();
 if(selected)running();
}
function changeDate(value){
 const input=$('#when');
 if(!value||value<input.min||value>input.max){input.value=input.type==='date'?day:month;return}
 if(input.type==='date')day=value;else month=value;
 const current=[...document.querySelectorAll('[data-item]')].map(e=>e.value);
 const filters=tab==='search'?['query','who','low','high','all'].map(k=>[$('#'+k).value,$('#'+k).checked]):null;
 render();
 document.querySelectorAll('[data-item]').forEach((e,i)=>e.value=current[i]);if(selected)running();
 if(filters){
   ['query','who','low','high','all'].forEach((k,i)=>{const input=$('#'+k);input.value=filters[i][0];input.checked=filters[i][1]});results();
 }
}
let removed;
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]');if(!b)return;
 const [act,arg]=b.dataset.act.split(':'),id=Number(arg);
 switch(act){
 case 'language':{
   de=!de;const url=new URL(location.href);url.searchParams.set('lang',t('en','de'));history.replaceState(null,'',url);
   const inputs=[...main.querySelectorAll('input,select')].map(e=>[e.value,e.checked]);render();
   main.querySelectorAll('input,select').forEach((e,i)=>{e.value=inputs[i][0];e.checked=inputs[i][1]});
   if(selected)running();if(tab==='search')results();if($('#filter')?.value)$('#filter').dispatchEvent(new Event('input',{bubbles:true}));break;
 }
 case 'tab':go(arg);break;
 case 'settings':settings();break;
 case 'reset':confirmAction(t('Discard demo changes?','Demo-Änderungen verwerfen?'),t('Reset','Zurücksetzen'),()=>{
   db=seed();persist();removed=null;day=today;month=today.slice(0,7);report=db.clients[0].id;metric=0;go('entry');toast(t('Demo reset','Demo zurückgesetzt'));
 });break;
 case 'previous':case 'following':{
   const m=$('#when').type==='month';changeDate(shift(m?month:day,act==='previous'?-1:1,m));break;
 }
 case 'today':changeDate($('#when').type==='month'?today.slice(0,7):today);break;
 case 'yesterday':changeDate(shift(today,-1));break;
 case 'pick':case 'edit':{
   const e=act==='edit'?get(id):null;
   if(e&&locked(e.d))return;
   tab='entry';editId=e?.id||0;selected=e?.c||id;if(e)day=e.d;
   render();window.scrollTo(0,0);break;
 }
 case 'change':go('entry');break;
 case 'cancel':if(modal.open)modal.close();else go('entry');break;
 case 'save':case 'savePrint':save(act==='savePrint');break;
 case 'print':printRows([get(id)]);break;
 case 'printAll':printRows(daily());break;
 case 'delete':{
   const rec=get(id);if(!rec||locked(rec.d))return;
   removed=rec;db.entries=db.entries.filter(e=>e.id!==id);persist();
   if(editId===id)go('entry');else if(selected)refreshList();else render();
   toast(t('Delivery deleted','Eintrag gelöscht'),btn('undo',t('Undo','Rückgängig')));break;
 }
 case 'undo':if(removed&&!locked(removed.d)){db.entries.push(removed);persist();if(selected)refreshList();else render();removed=null;toast(t('Restored','Wiederhergestellt'))}else toast(t('Month closed','Monat abgeschlossen'));break;
 case 'csv':csv();break;
 case 'xlsx':exportFiles(id);break;
 case 'zip':exportFiles(0);break;
 case 'metric':metric=id;render();break;
 case 'jump':month=arg;render();break;
 case 'show':report=id;go('month');break;
 case 'lock':{
   const closed=locked(month);
   const count=warnings(monthly()).length;
   confirmAction(monthName(month)+(count&&!closed?' · '+count+t(' warnings',' Hinweise'):'')+' · '+(closed?t('Reopen?','Wieder öffnen?'):t('Block changes to deliveries?','Einträge sperren?')),closed?t('Reopen','Öffnen'):t('Close month','Abschliessen'),()=>{
     if(closed)db.locked=db.locked.filter(m=>m!==month);else db.locked.push(month);
     persist();render();
   });break;
 }
 case 'example':$('#query').value=item(id);results();break;
 case 'new':manage(0);break;
 case 'manage':manage(id);break;
 }
});
main.addEventListener('input',({target:e})=>{
 if(e.id==='filter')$('#hits').innerHTML=picker(db.clients.filter(c=>match(c,e.value)),$('#hits').dataset.kind);
 if(e.hasAttribute('data-item'))running();
 if(tab==='search'&&e.id!=='when')results();
});
main.addEventListener('change',({target:e})=>{
 if(e.id==='when')changeDate(e.value);
 if(e.id==='report'){report=Number(e.value);render()}
});
main.addEventListener('keydown',ev=>{
 if(ev.key==='Enter'&&ev.target.id==='filter')$('#hits button')?.click();
});
render();
