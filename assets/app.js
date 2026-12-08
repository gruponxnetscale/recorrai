(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
var head=$('header.top');
function onScroll(){head&&head.classList.toggle('scrolled',window.scrollY>24)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
var bg=$('.burger');
if(bg){bg.addEventListener('click',function(){document.body.classList.toggle('menu-open')});
$$('.mobile a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open')})})}

/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.14,rootMargin:'0px 0px -6% 0px'});
$$('[data-r],.steps').forEach(function(el){io.observe(el)});

/* contadores */
function fmt(n,dec){return n.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,t=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
if(reduce){el.textContent=pre+fmt(t,dec)+suf;return}
var s=performance.now(),d=1600;(function f(n){var p=Math.min(1,(n-s)/d),v=t*(1-Math.pow(1-p,3));el.textContent=pre+fmt(v,dec)+suf;if(p<1)requestAnimationFrame(f)})(s)})},{threshold:.5});
$$('[data-count]').forEach(function(el){co.observe(el)});

/* tilt do notebook do hero */
var vis=$('.hero-vis'),nb=vis&&$('.nb',vis);
if(vis&&nb&&!reduce&&window.matchMedia('(hover:hover)').matches){
vis.addEventListener('pointermove',function(e){var r=vis.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;nb.style.transform='rotateY('+(x*10)+'deg) rotateX('+(-y*8)+'deg) translateZ(0)'});
vis.addEventListener('pointerleave',function(){nb.style.transform=''})}

/* tour da plataforma */
var tour=$('[data-tour]');
if(tour){
var tabs=$$('.tab',tour),imgs=$$('.shots img',tour),ct=$('.cap h4',tour),cp=$('.cap p',tour),cur=0,timer;
function go(i){cur=i;tabs.forEach(function(t,k){t.classList.toggle('on',k===i);if(k===i){void t.offsetWidth}});imgs.forEach(function(m,k){m.classList.toggle('on',k===i)});ct.textContent=tabs[i].dataset.t;cp.textContent=tabs[i].dataset.d}
function loop(){clearInterval(timer);timer=setInterval(function(){go((cur+1)%tabs.length)},5500)}
tabs.forEach(function(t,i){t.addEventListener('click',function(){go(i);loop()})});
tour.addEventListener('mouseenter',function(){clearInterval(timer);tour.classList.add('paused')});
tour.addEventListener('mouseleave',function(){if(!reduce){loop();tour.classList.remove('paused')}});
go(0);if(!reduce){var ti=new IntersectionObserver(function(es){es[0].isIntersecting?loop():clearInterval(timer)},{threshold:.3});ti.observe(tour)}}

/* régua por perfil */
var rg=$('[data-regua]');
if(rg){
var D={
novo:{n:'Cliente novo',t:'Régua para cliente novo',d:'Um relacionamento positivo desde o início: lembretes suaves que incentivam o pagamento sem pressionar e passam uma boa primeira impressão.',
 s:[['Emissão',['e']],['2 dias antes',['e']],['No dia',['e','w'],1],['+2 dias',['e']],['+4 dias',['w']],['+7 dias',['e']],['+10 dias',['w']],['+15 dias',['e']],['+20 dias',['w']],['+30 dias',['e']]]},
bom:{n:'Bom pagador',t:'Régua para bom pagador',d:'Uma cadência amigável e flexível, que respeita o histórico de pontualidade e mantém a confiança do cliente.',
 s:[['Emissão',['e']],['2 dias antes',['e']],['No dia',['e','w'],1],['+2 dias',['w']]]},
duv:{n:'Quem atrasa',t:'Régua para pagador duvidoso',d:'Abordagem mais assertiva, com cadência frequente, para garantir o pagamento e reduzir o risco de inadimplência.',
 s:[['Emissão',['e']],['7 dias antes',['w']],['2 dias antes',['e']],['No dia',['e','w'],1],['+2 dias',['w']],['+7 dias',['e']],['+15 dias',['w']],['+20 dias',['e']],['+30 dias',['w']],['+45 dias',['e']],['+60 dias',['w']],['+75 dias',['e']],['+90 dias',['w']]]},
mau:{n:'Quem enrola',t:'Régua para mau pagador',d:'Cobrança estruturada e direta, com comunicação clara sobre a importância de regularizar, até as etapas de negativação e protesto.',
 s:[['Emissão',['e']],['2 dias antes',['e']],['No dia',['e','w'],1],['+2 dias',['e']],['+4 dias',['w']],['+7 dias',['e']],['+10 dias',['w']],['+15 dias',['e']],['+30 dias',['n:Negativação']],['+40 dias',['n:Protesto']]]}
};
var IC={e:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
w:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.3A8.5 8.5 0 1 1 21 12Z"/></svg>'};
var box=$('.nodes',rg),fill=$('.fill',rg),h3=$('h3',rg),dp=$('.regua-box>p',rg),pfs=$$('.pf',rg);
function render(k){var p=D[k];h3.textContent=p.t;dp.textContent=p.d;box.innerHTML='';fill.style.width='0';
p.s.forEach(function(s){var el=document.createElement('div'),neg=s[1][0].indexOf('n:')===0;el.className='node'+(s[2]?' zero':'')+(neg?' neg':'');
var pills=s[1].map(function(c){if(c.indexOf('n:')===0)return '<span class="pill-c pc-n">'+c.slice(2)+'</span>';return '<span class="pill-c '+(c==='e'?'pc-e':'pc-w')+'">'+IC[c]+(c==='e'?'E-mail':'WhatsApp')+'</span>'}).join('');
el.innerHTML='<div class="when">'+s[0]+'</div><div class="dot"></div><div class="ch">'+pills+'</div>';box.appendChild(el)});
var nodes=$$('.node',box);nodes.forEach(function(n,i){setTimeout(function(){n.classList.add('show')},reduce?0:120+i*110)});
setTimeout(function(){fill.style.width='calc('+(box.scrollWidth-20)+'px)'},reduce?0:150)}
pfs.forEach(function(b){b.addEventListener('click',function(){pfs.forEach(function(x){x.classList.toggle('on',x===b)});render(b.dataset.p)})});
var ro=new IntersectionObserver(function(es){if(es[0].isIntersecting){render('novo');ro.disconnect()}},{threshold:.25});ro.observe(rg)}

/* chat animado */
var ch=$('[data-chat]');
if(ch){
var ms=ch,ty=$('.typing',ch),script=JSON.parse(ch.dataset.chat),playing=false,timers=[];
function clear(){timers.forEach(clearTimeout);timers=[];$$('.m',ms).forEach(function(m){m.remove()});ty.classList.remove('on')}
function add(m){var el=document.createElement('div');el.className='m '+m.k;
var h='';if(m.w)h+='<span class="who">'+m.w+'</span>';
if(m.k==='sys')h+='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>'+m.t;else h+=m.t;
if(m.pay)h+='<div class="pay"><span>Pix</span><span>Boleto</span><span>Cartão</span></div>';
if(m.h)h+='<time>'+m.h+'</time>';el.innerHTML=h;ms.insertBefore(el,ty);requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('show')})});
while(ms.scrollHeight>ms.clientHeight+4&&$('.m',ms)&&$$('.m',ms).length>2){var f=$('.m',ms);if(f===el)break;f.remove()}}
function play(){if(playing)return;playing=true;clear();var t=300;
script.forEach(function(m){if(m.k==='n'){timers.push(setTimeout(function(){ty.classList.add('on')},t));t+=1500}
timers.push(setTimeout(function(){ty.classList.remove('on');add(m)},t));t+=m.k==='c'?1700:(m.k==='sys'?1200:2300)});
timers.push(setTimeout(function(){playing=false},t))}
if(reduce){script.forEach(add)}else{var co2=new IntersectionObserver(function(es){if(es[0].isIntersecting){play();co2.disconnect()}},{threshold:.4});co2.observe(ch)}
var rb=$('[data-replay]');if(rb)rb.addEventListener('click',function(){playing=false;play()})}

/* calculadora */
var cal=$('[data-calc]');
if(cal){
var inC=$('#c-cli'),inR=$('#c-taxa'),inT=$('#c-tick'),oC=$('#o-cli'),oR=$('#o-taxa'),oT=$('#o-tick'),res=$('#r-par'),pl=$('#r-plano'),pp=$('#r-preco');
var PL=[[300,'Até 300 clientes','R$ 297'],[1000,'Até 1.000 clientes','R$ 497'],[2500,'Até 2.500 clientes','R$ 797'],[5000,'Até 5.000 clientes','R$ 1.297'],[Infinity,'Acima de 5.000 clientes','Sob consulta']];
function pct(i){i.style.setProperty('--p',((i.value-i.min)/(i.max-i.min)*100)+'%')}
var cur2=0;function upd(){[inC,inR,inT].forEach(pct);oC.textContent=fmt(+inC.value,0);oR.textContent=fmt(+inR.value,0)+'%';oT.textContent='R$ '+fmt(+inT.value,0);
var v=+inC.value*(+inR.value/100)*(+inT.value);animTo(v);var p=PL.find(function(x){return +inC.value<=x[0]});pl.textContent=p[1];pp.textContent=p[2]}
function animTo(v){var s=cur2,st=performance.now();if(reduce){res.textContent='R$ '+fmt(v,0);cur2=v;return}(function f(n){var k=Math.min(1,(n-st)/500),e=1-Math.pow(1-k,3);res.textContent='R$ '+fmt(s+(v-s)*e,0);if(k<1)requestAnimationFrame(f);else cur2=v})(st)}
[inC,inR,inT].forEach(function(i){i.addEventListener('input',upd)});upd()}

/* formulário -> WhatsApp */
var fm=$('[data-wa-form]');
if(fm){fm.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(fm),t='Olá! Quero conhecer a NX Cobrança.%0A%0A';
['nome','empresa','clientes','mensagem'].forEach(function(k){var v=(d.get(k)||'').toString().trim();if(v){var l={nome:'Nome',empresa:'Empresa',clientes:'Clientes cobrados',mensagem:'Dúvida'}[k];t+=l+': '+encodeURIComponent(v)+'%0A'}});
window.open('https://wa.me/'+fm.dataset.wa+'?text='+t,'_blank','noopener')})}
})();
