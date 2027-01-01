(function(root){'use strict';
const PRICES=[
{id:'vincristine',name:'Vincristine',vial:1,price:400},
{id:'cisplatin',name:'Cisplatin',vial:50,price:512.5},
{id:'lomustine',name:'Lomustine',vial:40,pack:6,price:12000},
{id:'cyclophosphamide',name:'Cyclophosphamide',vial:500,price:200},
{id:'mesna',name:'MESNA',vial:400,price:200}];
const DRUGS=[
{id:'vincristine',name:'Vincristine',rate:1.5,phase:'both',days:[1,8,15],times:1,diluent:'PNSS',volume:50},
{id:'cisplatin',name:'Cisplatin',rate:75,phase:'A',days:[1],times:1,diluent:'PNSS',volume:1000},
{id:'lomustine',name:'Lomustine',rate:75,phase:'A',days:[1],times:1,diluent:'Oral',volume:0},
{id:'cyclophosphamide',name:'Cyclophosphamide',rate:1000,phase:'B',days:[1,2],times:1,diluent:'D5NSS',volume:500},
{id:'mesna',name:'MESNA',rate:360,phase:'B',days:[1,2],times:3,diluent:'',volume:0}];
const fmt=n=>new Intl.NumberFormat('en-PH',{maximumFractionDigits:4}).format(n);
const money=n=>'Php '+new Intl.NumberFormat('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
function date(s){const d=new Date(s+'T12:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s)throw Error('Enter a valid date.');return d;}
function dateText(s){return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(date(s));}
function plus(s,n){const d=date(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}

function phase(c){return c%3===0?'B':'A';}
function dayLabel(days,times=1){return (days.length===1?'Day ':'Days ')+days.join(', ')+(times===3?' (3 doses/day)':'');}
function calculate(v){
if(!Number.isInteger(+v.cycles)||+v.cycles<1||+v.cycles>100)throw Error('Enter a whole-number cycle count from 1 to 100.');
for(const k of ['intervalA','intervalB'])if(!Number.isInteger(+v[k])||+v[k]<1||+v[k]>365)throw Error('Enter whole-number cycle lengths from 1 to 365 days.');
let height;if(v.heightUnit==='ftin'){const ft=Number(v.heightFt),inch=Number(v.heightIn);if(v.heightFt===''||v.heightIn===''||!Number.isInteger(ft)||ft<0||!Number.isFinite(inch)||inch<0||inch>=12)throw Error('Enter whole feet and inches from 0 to less than 12.');height=(ft*12+inch)*2.54;}else height=Number(v.height);
const weight=Number(v.weight)*(v.weightUnit==='lb'?0.45359237:1);if(!Number.isFinite(height)||height<=0||!Number.isFinite(weight)||weight<=0)throw Error('Enter valid positive height and weight.');
const bsa=Math.round(.007184*Math.pow(height,.725)*Math.pow(weight,.425)*100)/100;
const drugs=DRUGS.map(d=>{const rate=Number(v.rates[d.id]),p=v.prices[d.id];
if(!p||!Number.isFinite(rate)||rate<=0||![p.vial,p.price].every(Number.isFinite)||p.vial<=0||p.price<0||(d.id==='lomustine'&&(!Number.isInteger(p.pack)||p.pack<1)))throw Error('Enter valid doses, preparation strengths and prices.');
const raw=bsa*rate;const dose=d.id==='lomustine'?Math.floor(raw/40+1e-10)*40:d.id==='vincristine'?Math.min(2,Math.round(raw*10000)/10000):['cisplatin','cyclophosphamide','mesna'].includes(d.id)?Math.round(raw/10)*10:Math.round(raw*10000)/10000;
if(!Number.isFinite(dose)||dose<=0)throw Error('Calculated dose must be greater than zero. Check dose and preparation settings.');
if(d.id==='lomustine'&&Math.abs(dose/p.vial-Math.round(dose/p.vial))>1e-8)throw Error('The lomustine capsule strength must supply the calculated dose in whole capsules.');
const count=Math.ceil(dose/p.vial-1e-10),boxCount=d.id==='lomustine'?Math.ceil(count/p.pack):0;
const unitCost=Math.round((d.id==='lomustine'?boxCount:count)*p.price*100)/100;
return {...d,...p,rate,dose,count,boxCount,unitCost,rateUnit:'mg/m²',doseText:fmt(dose)+' mg'+(d.id==='lomustine'?' ('+count+' caps)':''),preparation:fmt(p.vial)+(d.id==='lomustine'?' mg/cap; '+p.pack+' caps/box':' mg/vial'),priceText:money(p.price)+(d.id==='lomustine'?'/box':'/vial')};});
let next=v.start;const schedule=Array.from({length:+v.cycles},(_,i)=>{const cycle=i+1,regimen=phase(cycle),start=next;next=plus(start,Number(regimen==='A'?v.intervalA:v.intervalB));const entries=drugs.filter(d=>d.phase==='both'||d.phase===regimen).map(d=>{const days=d.id==='vincristine'&&regimen==='B'?[1,8]:d.days,adminCount=days.length*d.times;return {...d,days,dayLabel:dayLabel(days,d.times),adminCount,cost:Math.round(d.unitCost*adminCount*100)/100,dates:days.map(day=>plus(start,day-1))};});return {cycle,date:start,phase:'Regimen '+regimen,regimen,entries,cost:Math.round(entries.reduce((a,d)=>a+d.cost,0)*100)/100};});
for(const d of drugs){d.adminCount=schedule.reduce((a,s)=>a+(s.entries.find(e=>e.id===d.id)?.adminCount||0),0);d.total=Math.round(d.unitCost*d.adminCount*100)/100;d.totalCountText=d.id==='lomustine'?d.boxCount*d.adminCount+' boxes':String(d.count*d.adminCount)+' vials';}
const concurrent={cycle:0,phase:'Concomitant RT',entries:[{...drugs[0],days:[],dayLabel:'Weekly during RT',adminCount:1,cost:drugs[0].unitCost}],cost:drugs[0].unitCost};
return {...v,height,weight,bsa,drugs,schedule,concurrent,total:Math.round(schedule.reduce((a,s)=>a+s.cost,0)*100)/100};}
root.ACNS={DRUGS,PRICES,fmt,money,dateText,plus,calculate,dayLabel};if(typeof module!=='undefined')module.exports=root.ACNS;
})(typeof window==='undefined'?globalThis:window);
