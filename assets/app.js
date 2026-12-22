(function(){
'use strict';
var DAYS=['nedelja','ponedeljak','utorak','sreda','četvrtak','petak','subota'];
var EVENTS=[
 {id:'e1',y:2026,m:12,d:25,title:'Rođendanska žurka',time:'23:00',note:'Proslava rođendana kluba',tag:'Istaknuto'},
 {id:'e2',y:2026,m:12,d:26,title:'Klupsko veče · DJ set',time:'23:00',note:'Subotnja noć uz DJ-a'},
 {id:'e3',y:2026,m:12,d:31,title:'Doček Nove godine 2027',time:'23:00',note:'Novogodišnja noć u Porti',tag:'Doček'},
 {id:'e4',y:2027,m:1,d:2,title:'Praznična noć · DJ set',time:'23:00',note:'Nastavak praznične atmosfere'},
 {id:'e5',y:2027,m:1,d:8,title:'Petak uveče',time:'23:00',note:'Petak uz DJ set'},
 {id:'e6',y:2027,m:1,d:9,title:'Subotnji DJ set',time:'23:00',note:'Subotnja noć u klubu'},
 {id:'e7',y:2027,m:1,d:15,title:'Petak uveče',time:'23:00',note:'Petak uz DJ set'},
 {id:'e8',y:2027,m:1,d:16,title:'Subotnji DJ set',time:'23:00',note:'Subotnja noć u klubu'},
 {id:'e9',y:2027,m:1,d:22,title:'Petak uveče',time:'23:00',note:'Petak uz DJ set'},
 {id:'e10',y:2027,m:1,d:23,title:'Subotnji DJ set',time:'23:00',note:'Subotnja noć u klubu'},
 {id:'e11',y:2027,m:1,d:29,title:'Petak uveče',time:'23:00',note:'Petak uz DJ set'},
 {id:'e12',y:2027,m:1,d:30,title:'Subotnji DJ set',time:'23:00',note:'Subotnja noć u klubu'}
];
function pad(n){return (n<10?'0':'')+n;}
function label(e){var dt=new Date(e.y,e.m-1,e.d);return pad(e.d)+'.'+pad(e.m)+'. '+DAYS[dt.getDay()]+' · '+e.title;}
function shortDate(e){return pad(e.d)+'.'+pad(e.m)+'.';}

/* mobile menu */
var burger=document.getElementById('burger'),nav=document.getElementById('nav');
function setMenu(open){nav.classList.toggle('is-open',open);burger.setAttribute('aria-expanded',open?'true':'false');burger.setAttribute('aria-label',open?'Zatvori meni':'Otvori meni');}
burger.addEventListener('click',function(){setMenu(!nav.classList.contains('is-open'));});
nav.addEventListener('click',function(ev){if(ev.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape')setMenu(false);});
window.addEventListener('resize',function(){if(window.innerWidth>900)setMenu(false);});

/* calendar months */
function renderMonth(elId,y,m){
  var el=document.getElementById(elId),html='';
  ['Pon','Uto','Sre','Čet','Pet','Sub','Ned'].forEach(function(w){html+='<div class="wd">'+w+'</div>';});
  var first=(new Date(y,m-1,1).getDay()+6)%7;
  var n=new Date(y,m,0).getDate();
  for(var i=0;i<first;i++)html+='<div class="day"></div>';
  for(var d=1;d<=n;d++){
    var e=EVENTS.filter(function(x){return x.y===y&&x.m===m&&x.d===d;})[0];
    html+=e?'<button type="button" class="day ev" data-ev="'+e.id+'" aria-label="'+label(e)+'">'+d+'</button>':'<div class="day">'+d+'</div>';
  }
  el.innerHTML=html;
}
renderMonth('m-dec',2026,12);renderMonth('m-jan',2027,1);

/* event list */
var list=document.getElementById('events');
list.innerHTML=EVENTS.map(function(e){
  var dt=new Date(e.y,e.m-1,e.d);
  return '<li class="ev-row" data-ev="'+e.id+'" data-month="'+(e.m===12?'dec':'jan')+'">'
   +'<div class="ev-date"><b>'+shortDate(e)+'</b><span>'+DAYS[dt.getDay()].slice(0,3)+'</span></div>'
   +'<div class="ev-info"><h3>'+e.title+(e.tag?'<span class="ev-tag">'+e.tag+'</span>':'')+'</h3>'
   +'<p><span><svg><use href="#i-clock"/></svg>'+DAYS[dt.getDay()]+', od '+e.time+'</span><span><svg><use href="#i-note"/></svg>'+e.note+'</span></p></div>'
   +'<button type="button" class="btn btn-line btn-sm" data-reserve="'+e.id+'">Rezerviši za ovo veče</button></li>';
}).join('');

var months=document.querySelectorAll('.month');
document.querySelectorAll('.flt').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.flt').forEach(function(x){x.classList.toggle('is-on',x===b);});
    var f=b.dataset.filter;
    list.querySelectorAll('.ev-row').forEach(function(r){r.hidden=!(f==='all'||r.dataset.month===f);});
    months.forEach(function(mo){mo.classList.toggle('is-dim',!(f==='all'||mo.dataset.month===f));});
  });
});

/* event select */
var sel=document.getElementById('fEvent');
sel.innerHTML='<option value="">Izaberite veče</option>'+EVENTS.map(function(e){return '<option value="'+e.id+'">'+label(e)+'</option>';}).join('');

function reserveFor(id){
  sel.value=id;
  document.getElementById('confirm').hidden=true;
  document.getElementById('rezervacija').scrollIntoView({behavior:'smooth',block:'start'});
}
list.addEventListener('click',function(ev){var b=ev.target.closest('[data-reserve]');if(b)reserveFor(b.dataset.reserve);});
document.querySelectorAll('.month-grid').forEach(function(g){
  g.addEventListener('click',function(ev){
    var b=ev.target.closest('.day.ev');if(!b)return;
    var row=list.querySelector('.ev-row[data-ev="'+b.dataset.ev+'"]');
    if(row&&row.hidden){document.querySelector('.flt[data-filter="all"]').click();}
    list.querySelectorAll('.ev-row').forEach(function(r){r.classList.toggle('is-hot',r===row);});
    document.querySelectorAll('.day.ev').forEach(function(x){x.classList.toggle('is-hot',x.dataset.ev===b.dataset.ev);});
    if(row)row.scrollIntoView({behavior:'smooth',block:'center'});
  });
});

/* floor plan */
var tables=[];
function addRect(id,name,x,y,w,h,busy){tables.push({id:id,name:name,shape:'r',x:x,y:y,w:w,h:h,busy:!!busy});}
function addCirc(id,name,cx,cy,r,busy){tables.push({id:id,name:name,shape:'c',cx:cx,cy:cy,r:r,busy:!!busy});}
// VIP separei along the top wall
addRect('VIP 1','VIP separe 1',40,70,110,70,false);
addRect('VIP 2','VIP separe 2',185,70,110,70,true);
addRect('VIP 3','VIP separe 3',345,70,110,70,false);
addRect('VIP 4','VIP separe 4',490,70,110,70,false);
// central booths around dance floor
addRect('S 5','Centralni separe 5',40,215,90,64,false);
addRect('S 6','Centralni separe 6',40,300,90,64,true);
addRect('S 7','Centralni separe 7',510,215,90,64,false);
addRect('S 8','Centralni separe 8',510,300,90,64,false);
// high tables
addCirc('V1','Visoko sedenje V1',185,372,24,false);
addCirc('V2','Visoko sedenje V2',455,372,24,false);
addCirc('V3','Visoko sedenje V3',185,250,24,true);
addCirc('V4','Visoko sedenje V4',455,250,24,false);
// bar tables
for(var i=0;i<6;i++){addCirc('B'+(i+1),'Barski sto B'+(i+1),62+i*103,470,22,i===4);}

var plan=document.getElementById('plan');
var svg='<defs><pattern id="floor" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(176,24,50,.10)" stroke-width="1"/></pattern></defs>'
 +'<rect x="8" y="8" width="624" height="504" fill="url(#floor)" stroke="rgba(176,24,50,.55)" stroke-width="2"/>'
 +'<rect x="222" y="196" width="196" height="176" fill="rgba(142,18,38,.16)" stroke="rgba(176,24,50,.45)" stroke-dasharray="0"/>'
 +'<text class="zone" x="320" y="290" style="fill:#e8b9c2;font-size:14px">PODIJUM</text>'
 +'<rect x="236" y="24" width="168" height="34" fill="#1a0a0e" stroke="rgba(176,24,50,.55)"/><text class="zone" x="320" y="42">DJ PULT</text>'
 +'<rect x="40" y="408" width="560" height="22" fill="#1a0a0e" stroke="rgba(176,24,50,.55)"/><text class="zone" x="320" y="420">ŠANK</text>'
 +'<text class="zone" x="320" y="160" style="font-size:11px">VIP ZONA</text>';
tables.forEach(function(t){
  var cls='tbl '+(t.busy?'busy':'free');
  var shape=t.shape==='r'?'<rect x="'+t.x+'" y="'+t.y+'" width="'+t.w+'" height="'+t.h+'" rx="2"/>':'<circle cx="'+t.cx+'" cy="'+t.cy+'" r="'+t.r+'"/>';
  var tx=t.shape==='r'?t.x+t.w/2:t.cx, ty=t.shape==='r'?t.y+t.h/2:t.cy;
  svg+='<g class="'+cls+'" data-id="'+t.id+'" tabindex="'+(t.busy?'-1':'0')+'" role="button" aria-pressed="false" aria-label="'+t.name+(t.busy?', rezervisano':', slobodno')+'">'+shape+'<text x="'+tx+'" y="'+ty+'"'+(t.shape==='c'?' style="font-size:13px"':'')+'>'+t.id+'</text></g>';
});
plan.innerHTML=svg;

var chosen=null;
var fTable=document.getElementById('fTable'),planSel=document.getElementById('planSel');
function pick(id){
  var t=tables.filter(function(x){return x.id===id;})[0];
  if(!t||t.busy)return;
  chosen=t;
  plan.querySelectorAll('.tbl').forEach(function(g){
    var tb=tables.filter(function(x){return x.id===g.dataset.id;})[0];
    var on=g.dataset.id===id;
    g.classList.toggle('sel',on);
    if(!tb.busy){g.classList.toggle('free',!on);}
    g.setAttribute('aria-pressed',on?'true':'false');
  });
  fTable.value=t.name;planSel.textContent='Izabrano: '+t.name;
  document.getElementById('confirm').hidden=true;
}
plan.addEventListener('click',function(ev){var g=ev.target.closest('.tbl');if(g)pick(g.dataset.id);});
plan.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){var g=ev.target.closest('.tbl');if(g){ev.preventDefault();pick(g.dataset.id);}}});

/* form */
var form=document.getElementById('resForm'),err=document.getElementById('formErr'),confirm=document.getElementById('confirm');
form.addEventListener('submit',function(ev){
  ev.preventDefault();
  var e=EVENTS.filter(function(x){return x.id===sel.value;})[0];
  var guests=parseInt(document.getElementById('fGuests').value,10);
  var name=document.getElementById('fName').value.trim();
  var phone=document.getElementById('fPhone').value.trim();
  var msg='';
  if(!e)msg='Izaberite veče ili datum.';
  else if(!chosen)msg='Izaberite sto na planu kluba.';
  else if(!(guests>=1))msg='Unesite broj gostiju.';
  else if(name.length<2)msg='Unesite ime i prezime.';
  else if(phone.replace(/\D/g,'').length<6)msg='Unesite broj telefona.';
  if(msg){err.textContent=msg;err.hidden=false;confirm.hidden=true;return;}
  err.hidden=true;
  var rows=[['Veče',label(e)],['Sto',chosen.name],['Broj gostiju',String(guests)],['Ime',name],['Telefon',phone]];
  document.getElementById('confirmList').innerHTML=rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1].replace(/</g,'&lt;')+'</dd>';}).join('');
  var text='Zdravo, želim da rezervišem sto u Porta Clubu.\nVeče: '+label(e)+'\nSto: '+chosen.name+'\nBroj gostiju: '+guests+'\nIme: '+name+'\nTelefon: '+phone;
  document.getElementById('waLink').href='https://wa.me/381693750889?text='+encodeURIComponent(text);
  confirm.hidden=false;
  confirm.scrollIntoView({behavior:'smooth',block:'nearest'});
});
form.addEventListener('input',function(){err.hidden=true;});
sel.addEventListener('change',function(){confirm.hidden=true;});
})();
