/* Max Bus: вибір і плавність у стилі iOS. Лише вигляд і поведінка полів, дані й логіка сторінок не змінюються. */
/* Max Bus: вибір часу, дати і зі списку — барабани в нижньому аркуші, як в iOS. Значення пишеться в те саме поле, логіка сторінки не змінюється. */
(function(){
var H=40,V=5,MON=['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
var css='.ip-p{position:fixed;z-index:2147483000;border-radius:14px;background:light-dark(#fbfbfd,#262628);box-shadow:0 0 0 .5px var(--line),0 12px 40px rgb(0 0 0/.2);color:var(--ink);transform-origin:top center;animation:ipIn .18s cubic-bezier(.2,.9,.3,1)}'+
'.ip-p.up{transform-origin:bottom center}@keyframes ipIn{from{opacity:0;transform:scale(.92)}}'+
'.ip-w{position:relative;display:flex;gap:2px;padding:8px}'+
''+
'.ip-c{position:relative;flex:1;min-width:0;height:'+H*V+'px;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;outline:none;overscroll-behavior:contain;-webkit-mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent)}'+
'.ip-c::-webkit-scrollbar{display:none}.ip-c:focus,.ip-c:focus-visible{outline:none!important;box-shadow:none}'+
'.ip-c div{height:'+H+'px;line-height:'+H+'px;text-align:center;font-size:20px;scroll-snap-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px;font-variant-numeric:tabular-nums;cursor:pointer}'+
'.ip-c .sp{scroll-snap-align:none;cursor:default}.ip-c.wide div{font-size:17px}'+
'input.ip-on,select.ip-on{cursor:pointer;caret-color:transparent}input.ip-on::-webkit-calendar-picker-indicator{display:none}'+
'.ip-on.ip-act{box-shadow:0 0 0 2px var(--a)!important}'+
'.ip-cw{position:relative;flex:1;min-width:0;display:flex;gap:4px}.ip-cw::before{content:"";position:absolute;left:0;right:0;top:'+H*2+'px;height:'+H+'px;border-radius:9px;background:var(--soft);pointer-events:none}.ip-cw:has(.ip-tr)::before{right:18px}'+
'.ip-w{gap:6px}.ip-cw .ip-c{flex:1}'+
'.ip-tr{width:14px;flex:none;position:relative;margin:6px 0;cursor:pointer;touch-action:none}.ip-tr::before{content:"";position:absolute;left:5px;width:4px;top:0;bottom:0;border-radius:2px;background:var(--soft)}'+
'.ip-th{position:absolute;left:2px;width:10px;height:44px;border-radius:5px;background:light-dark(rgb(0 0 0/.32),rgb(255 255 255/.38));cursor:grab}.ip-tr.on .ip-th{cursor:grabbing;background:var(--a)}'+
'@media(pointer:fine){.ip-c{cursor:grab}.ip-c.drag{cursor:grabbing;scroll-snap-type:none}}'+
'.ip-cal{padding:14px 12px 8px;user-select:none;-webkit-user-select:none}'+
'.ip-ch{display:flex;align-items:center;justify-content:space-between;padding:0 4px 10px}.ip-ch b{font-size:17px;font-weight:600;letter-spacing:-.01em}'+
'.ip-ch span{display:flex;gap:2px}.ip-ch button{width:36px;height:36px;min-height:36px;padding:0;border-radius:50%;background:none!important;color:var(--hi);font-size:26px;line-height:1;display:grid;place-items:center}.ip-ch button:hover{background:var(--soft)!important}'+
'.ip-wd,.ip-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center}'+
'.ip-wd span{font-size:12px;font-weight:600;color:var(--mute);padding:4px 0 6px;text-transform:uppercase}'+
'.ip-g button{justify-self:center;width:38px;height:38px;min-height:38px;padding:0;margin:1px 0;border-radius:50%;background:none!important;color:var(--ink);font-size:17px;font-variant-numeric:tabular-nums;font-weight:400}'+
'.ip-g button:hover{background:var(--soft)!important}.ip-g button.o{color:var(--mute);opacity:.45}'+
'.ip-g button.t{color:var(--hi);font-weight:600}.ip-g button.s{background:var(--hi)!important;color:#fff!important;font-weight:600}'+
'.ip-g button:focus-visible{outline:none!important}.ip-g button:focus-visible:not(.s){background:var(--soft)!important}'+
'.ip-cf{display:flex;justify-content:space-between;border-top:.5px solid var(--line);margin-top:8px;padding-top:4px}.ip-cf button{background:none!important;color:var(--hi);font-size:16px;font-weight:500;min-height:40px;padding:0 8px}.ip-cf button[hidden]{display:none}'+
'@media(prefers-reduced-motion:reduce){.ip-p{animation:none}}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
var pad=function(n){return String(n).padStart(2,'0')};
function col(items,sel,wide){var c=document.createElement('div');c.className='ip-c'+(wide?' wide':'');c.tabIndex=0;c.setAttribute('role','listbox');
  c.innerHTML='<div class="sp"></div><div class="sp"></div>'+items.map(function(t,i){return '<div role="option" data-i="'+i+'"></div>'}).join('')+'<div class="sp"></div><div class="sp"></div>';
  var ds=c.querySelectorAll('[data-i]');items.forEach(function(t,i){ds[i].textContent=t});
  c.idx=function(){return Math.max(0,Math.min(items.length-1,Math.round(c.scrollTop/H)))};
  c.go=function(i,sm){c.scrollTo({top:i*H,behavior:sm?'smooth':'auto'})};
  c.addEventListener('click',function(e){var d=e.target.closest('[data-i]');if(d)c.go(+d.dataset.i,true)});
  c.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();c.go(Math.max(0,Math.min(items.length-1,c.idx()+(e.key==='ArrowDown'?1:-1))),true)}});
  var dy=null,st0=0,moved=false;
  c.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;if(e.offsetX>c.clientWidth)return;dy=e.clientY;st0=c.scrollTop;moved=false;c._pid=e.pointerId;e.preventDefault()});
  c.addEventListener('pointermove',function(e){if(dy===null)return;var d=e.clientY-dy;if(!moved&&Math.abs(d)>3){moved=true;c.classList.add('drag');try{c.setPointerCapture(c._pid)}catch(x){}}if(moved)c.scrollTop=st0-d});
  var up=function(){if(dy===null)return;dy=null;if(moved){c.classList.remove('drag');c.go(c.idx(),true)}};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('click',function(e){if(moved){e.stopImmediatePropagation();moved=false}},true);
  c.addEventListener('wheel',function(){clearTimeout(c._wt);c._wt=setTimeout(function(){c.go(c.idx(),true)},120)},{passive:true});
  var wr=document.createElement('div');wr.className='ip-cw';wr.appendChild(c);
  if(items.length>3){var tr=document.createElement('div');tr.className='ip-tr';tr.setAttribute('aria-hidden','true');var th=document.createElement('div');th.className='ip-th';tr.appendChild(th);wr.appendChild(tr);
    var max=function(){return Math.max(1,c.scrollHeight-c.clientHeight)},room=function(){return Math.max(1,tr.clientHeight-th.offsetHeight)};
    var pos=function(){th.style.top=(c.scrollTop/max()*room())+'px'};c.addEventListener('scroll',pos,{passive:true});c._pos=pos;
    var drag=false,off=0;
    var setY=function(y){var r=tr.getBoundingClientRect();var t=Math.max(0,Math.min(room(),y-r.top-off));c.scrollTop=t/room()*max()};
    tr.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();drag=true;tr.classList.add('on');c.classList.add('drag');
      off=e.target===th?e.clientY-th.getBoundingClientRect().top:th.offsetHeight/2;try{tr.setPointerCapture(e.pointerId)}catch(x){}setY(e.clientY)});
    tr.addEventListener('pointermove',function(e){if(drag)setY(e.clientY)});
    var end=function(){if(!drag)return;drag=false;tr.classList.remove('on');c.classList.remove('drag');c.go(c.idx(),true)};
    tr.addEventListener('pointerup',end);tr.addEventListener('pointercancel',end)}
  c._wrap=wr;c._sel=sel;return c}
var pop=null,skip=0;
function closePop(apply){if(!pop)return;var p=pop;pop=null;if(apply&&p.cols.length)p.ok(p.cols.map(function(c){return c.idx()}));p.el.classList.remove('ip-act');var bx=p.box;if(bx.animate&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){bx.style.pointerEvents='none';bx.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.96)'}],{duration:140,easing:'ease-in'}).onfinish=function(){bx.remove()}}else bx.remove();
  document.removeEventListener('pointerdown',p.out,true);document.removeEventListener('keydown',p.key,true);window.removeEventListener('resize',p.rs);window.removeEventListener('scroll',p.sc,true)}
function sheet(title,cols,onOk,el){closePop(true);var cust=!Array.isArray(cols)&&cols;if(cust)cols=[];
  var box=document.createElement('div');box.className='ip-p';box.setAttribute('role','dialog');box.setAttribute('aria-label',title||'Вибір');
  if(cust)box.appendChild(cust.node);else{var w=document.createElement('div');w.className='ip-w';cols.forEach(function(c){w.appendChild(c._wrap||c)});box.appendChild(w)}
  (el.closest('dialog[open]')||document.body).appendChild(box);
  var r=el.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.innerHeight;
  var bw=cust?Math.min(vw-16,cust.w):Math.min(vw-16,Math.max(r.width,cols.length*96,cols.length===1?260:220)),left=Math.max(8,Math.min(r.left+(r.width-bw)/2,vw-bw-8));
  box.style.width=bw+'px';box.style.left=left+'px';var bh=cust?box.offsetHeight:H*V+16;
  if(r.bottom+6+bh<=vh-8||r.top-6-bh<8)box.style.top=Math.min(r.bottom+6,vh-bh-8)+'px';else{box.style.top=(r.top-6-bh)+'px';box.classList.add('up')}
  el.classList.add('ip-act');
  var p={el:el,box:box,cols:cols,ok:onOk};
  p.out=function(e){if(!box.contains(e.target)){var hit=el.contains(e.target);closePop(true);if(hit)skip=Date.now()}};
  p.key=function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closePop(false);el.focus()}else if(e.key==='Enter'){e.preventDefault();closePop(true);el.focus()}};
  p.rs=function(){closePop(true)};p.sc=function(e){if(!box.contains(e.target))closePop(true)};
  pop=p;setTimeout(function(){document.addEventListener('pointerdown',p.out,true);document.addEventListener('keydown',p.key,true);window.addEventListener('resize',p.rs);window.addEventListener('scroll',p.sc,true)},0);
  if(cust){cust.focus&&cust.focus();return}
  cols.forEach(function(c){c.go(c._sel);c._pos&&c._pos()});cols[0].focus({preventScroll:true});
  if(cols.length===1)cols[0].addEventListener('click',function(e){var d=e.target.closest('[data-i]');if(d&&+d.dataset.i===cols[0].idx())closePop(true)});
}
function label(el){var l=el.closest('label');if(l){var t=l.cloneNode(true);t.querySelectorAll('input,select,textarea,span.small').forEach(function(x){x.remove()});var s=t.textContent.trim();if(s)return s.split('\n')[0]}
  if(el.id){var f=document.querySelector('label[for="'+el.id+'"]');if(f)return f.textContent.trim()}
  var p=el.previousElementSibling;if(p&&/^(LABEL|SPAN|B)$/.test(p.tagName))return p.textContent.trim();return el.getAttribute('aria-label')||''}
function set(el,v){if(el.value===v)return;el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
function openTime(el){var v=(el.value||'').split(':'),h=+v[0]||(el.value?0:new Date().getHours()),m=+v[1]||0;
  var hs=[],ms=[];for(var i=0;i<24;i++)hs.push(pad(i));for(i=0;i<60;i+=5)ms.push(pad(i));
  var mi=Math.round(m/5)%12;sheet(label(el)||'Час',[col(hs,h),col(ms,mi)],function(r){set(el,hs[r[0]]+':'+ms[r[1]])},el)}
var MONN=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'],WD=['Пн','Вт','Ср','Чт','Пт','Сб','Нд'];
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function openDate(el){var sel=el.value?new Date(el.value+'T12:00'):null;if(sel&&isNaN(sel))sel=null;
  var cur=sel?new Date(sel):new Date();cur.setDate(1);var today=ymd(new Date()),focusK=sel?ymd(sel):today;
  var n=document.createElement('div');n.className='ip-cal';
  n.innerHTML='<div class="ip-ch"><b aria-live="polite"></b><span><button type="button" class="pv" aria-label="Попередній місяць">‹</button><button type="button" class="nx" aria-label="Наступний місяць">›</button></span></div><div class="ip-wd">'+WD.map(function(w){return '<span>'+w+'</span>'}).join('')+'</div><div class="ip-g" role="grid"></div><div class="ip-cf"><button type="button" class="cl">Очистити</button><button type="button" class="td">Сьогодні</button></div>';
  var g=n.querySelector('.ip-g'),t=n.querySelector('b');
  function draw(dir){var y=cur.getFullYear(),m=cur.getMonth();t.textContent=MONN[m]+' '+y;
    var first=(new Date(y,m,1).getDay()+6)%7,start=new Date(y,m,1-first),h='';
    for(var i=0;i<42;i++){var d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i),k=ymd(d),o=d.getMonth()!==m;
      if(i===35&&o)break;
      h+='<button type="button" role="gridcell" data-k="'+k+'" class="'+(o?'o ':'')+(k===today?'t ':'')+(sel&&k===ymd(sel)?'s':'')+'" tabindex="'+(k===focusK?0:-1)+'" aria-label="'+d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()+'">'+d.getDate()+'</button>'}
    g.innerHTML=h;
    if(dir&&g.animate&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))g.animate([{opacity:0,transform:'translateX('+(dir*24)+'px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.9,.3,1)'})}
  function move(k,fo){var d=new Date(k+'T12:00');focusK=k;var dir=0;if(d.getMonth()!==cur.getMonth()||d.getFullYear()!==cur.getFullYear()){dir=d>cur?1:-1;cur=new Date(d.getFullYear(),d.getMonth(),1)}draw(dir);if(fo){var b=g.querySelector('[data-k="'+k+'"]');b&&b.focus({preventScroll:true})}}
  function pick(k){set(el,k);closePop(false);el.focus({preventScroll:true})}
  n.querySelector('.pv').onclick=function(){cur=new Date(cur.getFullYear(),cur.getMonth()-1,1);draw(-1)};
  n.querySelector('.nx').onclick=function(){cur=new Date(cur.getFullYear(),cur.getMonth()+1,1);draw(1)};
  n.querySelector('.td').onclick=function(){pick(today)};
  n.querySelector('.cl').onclick=function(){if(el.required){move(today,true);return}set(el,'');closePop(false);el.focus({preventScroll:true})};
  if(el.required)n.querySelector('.cl').hidden=true;
  g.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b)pick(b.dataset.k)});
  g.addEventListener('keydown',function(e){var b=e.target.closest('[data-k]');if(!b)return;var st={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
    if(st){e.preventDefault();e.stopPropagation();var d=new Date(b.dataset.k+'T12:00');d.setDate(d.getDate()+st);move(ymd(d),true)}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();pick(b.dataset.k)}},true);
  var wy=0;n.addEventListener('wheel',function(e){e.preventDefault();wy+=e.deltaY;if(Math.abs(wy)>60){var s=wy>0?1:-1;wy=0;cur=new Date(cur.getFullYear(),cur.getMonth()+s,1);draw(s)}},{passive:false});
  var sx=null;n.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  n.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50){var s=dx<0?1:-1;cur=new Date(cur.getFullYear(),cur.getMonth()+s,1);draw(s)}},{passive:true});
  draw(0);
  sheet(label(el)||'Дата',{node:n,w:308,focus:function(){var b=g.querySelector('[tabindex="0"]');b&&b.focus({preventScroll:true})}},function(){},el)}
function openSel(el){var os=[].slice.call(el.options).filter(function(o){return !o.disabled&&!o.hidden});if(!os.length)return;
  var i=Math.max(0,os.findIndex(function(o){return o.selected}));
  sheet(label(el),[col(os.map(function(o){return o.textContent.trim()}),i,true)],function(r){set(el,os[r[0]].value)},el)}
function kind(el){if(!el||el.disabled||el.readOnly&&el.tagName!=='INPUT')return '';if(el.tagName==='SELECT'&&!el.multiple&&!(el.size>1))return 'sel';
  if(el.tagName==='INPUT'&&(el.type==='time'||el.type==='date'))return el.type;return ''}
function open(el){if(Date.now()-skip<500)return;var k=kind(el);if(k==='time')openTime(el);else if(k==='date')openDate(el);else if(k==='sel')openSel(el)}
function mark(){document.querySelectorAll('select,input[type=time],input[type=date]').forEach(function(el){if(kind(el))el.classList.add('ip-on')})}
document.addEventListener('mousedown',function(e){var el=e.target.closest&&e.target.closest('select,input[type=time],input[type=date]');if(el&&kind(el)&&e.button===0){e.preventDefault();el.focus({preventScroll:true});open(el)}},true);
var tx=0,ty=0;document.addEventListener('touchstart',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY},{capture:true,passive:true});
document.addEventListener('touchend',function(e){var t=e.changedTouches[0];if(Math.abs(t.clientX-tx)>10||Math.abs(t.clientY-ty)>10)return;var el=e.target.closest&&e.target.closest('select,input[type=time],input[type=date]');if(el&&kind(el)){e.preventDefault();el.focus({preventScroll:true});open(el)}},{capture:true,passive:false});
document.addEventListener('click',function(e){var el=e.target.closest&&e.target.closest('input[type=time],input[type=date]');if(el&&kind(el))e.preventDefault()},true);
document.addEventListener('keydown',function(e){var el=e.target;if(kind(el)&&(e.key===' '||e.key==='Enter'||(el.tagName==='SELECT'&&(e.key==='ArrowDown'&&e.altKey)))){e.preventDefault();open(el)}},true);
/* Діалог не фокусує поле дати/часу/списку сам: інакше iOS одразу відкриває свій вибір. */
if(window.HTMLDialogElement){var sm=HTMLDialogElement.prototype.showModal;HTMLDialogElement.prototype.showModal=function(){var r=sm.apply(this,arguments),a=document.activeElement;
  if(a&&this.contains(a)&&kind(a)){if(!this.hasAttribute('tabindex'))this.setAttribute('tabindex','-1');this.focus({preventScroll:true});if(document.activeElement===a)a.blur()}return r}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mark);else mark();
new MutationObserver(mark).observe(document.documentElement,{childList:true,subtree:true});
})();
/* Max Bus: плавність як в iOS — перемикач вкладок, що їздить, м'яка поява блоків, вікон і зміна місяця. */
(function(){
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var E='cubic-bezier(.2,.9,.3,1)';
var css='html{scroll-behavior:smooth}'+
'button,.chip,select,input,textarea,.c,.ti,.kpi,.card{transition:background-color .25s '+E+',color .25s '+E+',box-shadow .25s '+E+',transform .18s '+E+',opacity .25s '+E+',border-color .25s '+E+'}'+
'.tabs{position:relative;isolation:isolate}.tabs .seg-ind{position:absolute;z-index:-1;top:2px;bottom:2px;left:0;border-radius:8px;background:var(--card);box-shadow:0 1px 3px rgb(0 0 0/.12),0 0 0 .5px rgb(0 0 0/.04);transition:transform .38s '+E+',width .38s '+E+';pointer-events:none}'+
'.tabs.has-ind button[aria-selected=true]{background:transparent!important;box-shadow:none!important}'+
'dialog[open]:not(.ip-d){animation:mbDlg .32s '+E+'}dialog[open]::backdrop{animation:mbFade .25s ease}'+
'@keyframes mbDlg{from{opacity:0;transform:translateY(16px) scale(.97)}}@keyframes mbFade{from{opacity:0}}'+
'.fab{transition:transform .25s '+E+',box-shadow .25s '+E+'}.fab:active{transform:scale(.92)}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);

/* перемикач вкладок з плашкою, що переїжджає */
function seg(t){if(!t.querySelector('[aria-selected]'))return;var ind=t.querySelector(':scope>.seg-ind');
  if(!ind){ind=document.createElement('span');ind.className='seg-ind';t.insertBefore(ind,t.firstChild);t.classList.add('has-ind');ind.style.transition='none'}
  var b=t.querySelector('[aria-selected=true]');if(!b||!b.offsetWidth){ind.style.opacity='0';return}
  ind.style.opacity='1';ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)';
  if(ind.style.transition==='none')requestAnimationFrame(function(){requestAnimationFrame(function(){ind.style.transition=''})})}
function allSeg(){document.querySelectorAll('.tabs').forEach(seg)}

/* м'яка поява */
function pop(el,dy){if(!el||!el.animate||!el.offsetHeight)return;el.animate([{opacity:0,transform:'translateY('+(dy||8)+'px)'},{opacity:1,transform:'none'}],{duration:300,easing:E})}
function fade(el){if(!el||!el.animate||!el.offsetHeight)return;el.animate([{opacity:.25},{opacity:1}],{duration:260,easing:'ease-out'})}
var ready=false;setTimeout(function(){ready=true},900);
var hid=function(el,old,attr){return attr==='hidden'?old!==null:/(^|\s)hide(\s|$)/.test(old||'')};
new MutationObserver(function(ms){var segs=new Set();ms.forEach(function(m){var el=m.target;
  if(m.attributeName==='aria-selected'){var t=el.closest&&el.closest('.tabs');if(t)segs.add(t);return}
  if(!ready||el.closest&&el.closest('.ip-p,dialog:not([open])'))return;
  var nowHidden=m.attributeName==='hidden'?el.hidden:el.classList.contains('hide');
  if(hid(el,m.oldValue,m.attributeName)&&!nowHidden&&el.id!=='gate'&&!el.classList.contains('gate'))pop(el)});
  segs.forEach(seg)}).observe(document.documentElement,{attributes:true,attributeOldValue:true,attributeFilter:['class','hidden','aria-selected'],subtree:true});

/* зміна вкладки, місяця чи людини: вміст плавно проявляється */
var SW='#cal,#wds,.kpis,.tw,#myList,#moneyBox';
function swap(){requestAnimationFrame(function(){document.querySelectorAll(SW).forEach(function(el){if(!el.closest('[hidden],.hide'))fade(el)})})}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tabs button,.mch button,#who [data-n],.tchips .chip,.seg button'))swap()},true);
document.addEventListener('change',function(e){if(e.target.matches&&e.target.matches('select,input[type=date]'))swap()},true);

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',allSeg);else allSeg();
addEventListener('load',allSeg);addEventListener('resize',allSeg);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(allSeg);
})();
