'use strict';
const de = new URLSearchParams(location.search).get('lang') === 'de';
const t = (en,german)=>de?german:en;
const wash = document.body.className === 'laundry';
const el = id=>document.getElementById(id);
const title = wash?t('Laundry delivery note','Lieferschein für die Wäscherei'):'Probefahrt';
document.documentElement.lang=t('en','de-CH');
document.title=title+' · Demo';
el('locale').href=t('?lang=de','?lang=en');
el('locale').textContent=t('DE','EN');
document.querySelector('header a').href=t('/','/de/')+'#'+document.body.className;
const groups = ['Hotel Demo','Bistro Demo','Studio Demo'];
const vehicles = ['Alto GT','Vela Touring','Nord E'];
const drivers = ['Alex Muster','Sam Beispiel','Kim Demo'];
const articles = [t('Towels','Handtücher'),t('Sheets','Bettlaken'),t('Aprons','Schürzen')];
const options = (id,label,items)=>`<label>${label}<select id="${id}">${items.map(x=>`<option>${x}</option>`).join('')}</select></label>`;
const when=t('Date','Datum');
const customer=t('Customer','Kunde');
const vehicle=t('Vehicle','Fahrzeug');
const driver=t('Driver','Fahrer/in');
const from=t('Start','Von'),to=t('Return','Bis');
const fields=wash?`
  ${options('group',customer,groups)}
  <div class="row"><label>${when}<input id="date" required type="date"></label>
  <label>${t('Weight','Gewicht')} (kg)<input required type="number" id="kg" min="0" max="9999" step="0.1" value="24.5"></label></div>
  <section>${articles.map((label,i)=>`<div class="counter"><label for="qty${i}">${label}</label>
    <button type="button" data-step="-1" aria-label="${label} −1">−</button>
    <input type="number" min="0" max="9999" required id="qty${i}" value="${[32,14,6][i]}">
    <button type="button" data-step="1" aria-label="${label} +1">+</button></div>`).join('')}</section>`:`
  ${options('vehicle',vehicle,vehicles)}
  ${options('driver',driver,drivers)}
  <label>${when}<input type="date" id="date" required></label>
  <div class="row"><label>${from}<input required id="start" type="time" value="10:00"></label>
  <label>${to}<input required id="end" type="time" value="10:45"></label></div>
  <section><button type="button" id="approve" aria-pressed="false">${t('Add sample signature','Musterunterschrift einfügen')}</button></section>`;
document.querySelector('main').innerHTML=`
<h1>${title}</h1>
<p>${wash?t('Adjust the quantities, then print the delivery note or export the data.','Mengen anpassen, dann den Lieferschein drucken oder die Daten exportieren.'):t('Choose a vehicle and driver, add a sample signature and print the test drive form.','Fahrzeug und Fahrer auswählen, Musterunterschrift einfügen und Formular drucken.')}</p>
<div class="grid"><form autocomplete="off">
<div class="row"><h2>${wash?t('Delivery details','Lieferdetails'):t('Test drive details','Angaben zur Fahrt')}</h2><button type="reset" id="reset">${t('Reset','Zurücksetzen')}</button></div>
${fields}<p id="msg" role="status"></p></form>
<aside><div class="art"><div class="row"><b>${wash?t('DELIVERY NOTE','LIEFERSCHEIN'):'PROBEFAHRT'}</b><span>DEMO / 001</span></div>
<img alt="" src="/assets/${wash?'linen':'drive'}.svg"></div>
<div class="paper"><h2 id="subject"></h2><section id="doc"></section><div id="sign"></div>
<footer>${wash?'<button id="export">CSV ↓</button>':''}<button class="primary" id="print">${t('Print / Save PDF','Drucken / PDF speichern')}</button></footer></div></aside></div>
<div class="note">${t('Interactive sample with fictional data. Changes stay on this page.','Interaktives Beispiel mit fiktiven Daten. Änderungen bleiben auf dieser Seite.')}</div>`;
const form=document.querySelector('form');
const now=new Date();
el('date').defaultValue=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const val=id=>el(id).value;
let signed=false;
function refresh(){
  const rows=[];
  const date=val('date').split('-').reverse().join('.');
  let message='';
  if(wash){
    el('subject').textContent=val('group');
    const counts=articles.map((_,i)=>Number(val('qty'+i)));
    rows.push([when,date],[t('Weight','Gewicht'),val('kg')+' kg'],...articles.map((a,i)=>[a,counts[i]]),[t('Total pieces','Stückzahl'),counts.reduce((a,b)=>a+b,0)]);
    if(!counts.some(Boolean)&&Number(val('kg'))===0)message=t('Enter a weight or an item count.','Gewicht oder Stückzahl eingeben.');
  }else{
    el('subject').textContent=val('vehicle');
    const minutes=id=>el(id).valueAsNumber/60000;
    const duration=minutes('end')-minutes('start');
    if(duration<=0)message=t('Return must be later than start on the same day.','Die Rückgabe muss am selben Tag nach dem Start liegen.');
    rows.push([driver,val('driver')],[t('Plate','Kontrollschild'),'ZH DEMO 0'+(el('vehicle').selectedIndex+1)],[when,date],[t('Time','Uhrzeit'),val('start')+' – '+val('end')],[t('Duration','Dauer'),duration>0?duration+' min':'—']);
    el('sign').textContent=val('driver');
    el('approve').textContent=signed?t('Remove sample signature','Musterunterschrift entfernen'):t('Add sample signature','Musterunterschrift einfügen');
    el('approve').setAttribute('aria-pressed',String(signed));
    document.body.classList.toggle('signed',signed);
  }
  if(!form.checkValidity())message=t('Complete the fields with valid values.','Bitte gültige Werte eingeben.');
  el('msg').textContent=message;
  el('doc').replaceChildren();
  for(const [label,value] of rows){
    const line=document.createElement('div');
    line.className='line';
    const left=document.createElement('span'),right=document.createElement('b');
    left.textContent=label;right.textContent=value;
    line.append(left,right);el('doc').append(line);
  }
  document.querySelectorAll('footer button').forEach(b=>b.disabled=Boolean(message));
}
form.onsubmit=e=>e.preventDefault();
form.oninput=()=>{signed=false;refresh()};
form.onreset=()=>{signed=false;queueMicrotask(refresh)};
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
  const input=b.parentElement.querySelector('input');
  input.stepUp(Number(b.dataset.step));refresh();
});
if(wash){
 el('export').onclick=()=>{
   const headers=[customer,when,'kg',...articles];
   const row=['group','date','kg','qty0','qty1','qty2'].map(val);
   const url=URL.createObjectURL(new Blob(['\uFEFF'+headers.join(';')+'\r\n'+row.join(';')+'\r\n'],{type:'text/csv;charset=utf-8'}));
   const link=document.createElement('a');link.href=url;link.download='Laundry-'+val('date')+'.csv';link.click();
   setTimeout(()=>URL.revokeObjectURL(url),2000);
 };
}else el('approve').onclick=()=>{signed=!signed;refresh()};
el('print').onclick=()=>{refresh();if(!el('msg').textContent)window.print()};
refresh();
