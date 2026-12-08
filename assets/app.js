(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
var head=$('header.top');
function onScroll(){head&&head.classList.toggle('scrolled',window.scrollY>24)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
var bg=$('.burger');
if(bg){bg.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o?'true':'false')});
$$('.mobile a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');if(bg)bg.setAttribute('aria-expanded','false')})})}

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
if(m.h)h+='<time>'+m.h+'</time>';el.innerHTML=h;ms.insertBefore(el,ty);
var qr=null;if(m.pay){qr=document.createElement('div');qr.className='m qr';qr.innerHTML='<span>Pix</span><span>Boleto</span><span>Cartão</span>';ms.insertBefore(qr,ty)}
requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('show');if(qr)setTimeout(function(){qr.classList.add('show')},260)})});
while(ms.scrollHeight>ms.clientHeight+4&&$$('.m',ms).length>2){var f=$('.m',ms);if(f===el)break;f.remove()}}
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

/* formulário de contato: o WhatsApp só abre com tudo preenchido */
var LS='nxc_lead',store={get:function(){try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){return {}}},set:function(v){try{localStorage.setItem(LS,JSON.stringify(v))}catch(e){}}};
function digits(v){return (v||'').replace(/\D/g,'')}
function maskPhone(v){var d=digits(v);if(d.indexOf('55')===0&&d.length>11)d=d.slice(2);d=d.slice(0,11);
if(d.length>7)return '('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7);if(d.length>2)return '('+d.slice(0,2)+') '+d.slice(2);if(d.length)return '('+d;return ''}
var DDD=/^(1[1-9]|2[12478]|3[1-5789]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])$/;
var V={nome:function(v){var p=v.trim().split(/\s+/).filter(function(x){return x.length>1});return p.length>=2&&v.trim().length>=5},
whats:function(v){var d=digits(v);return d.length===11&&DDD.test(d.slice(0,2))&&d.charAt(2)==='9'||d.length===10&&DDD.test(d.slice(0,2))&&/[2-5]/.test(d.charAt(2))},
empresa:function(v){return v.trim().length>=2},ramo:function(v){return !!v},clientes:function(v){return !!v}};
var FIELDS=['nome','whats','empresa','ramo','clientes'];
function initForm(f){
var inp={};FIELDS.forEach(function(n){inp[n]=$('[name='+n+']',f)});var ok=$('[name=ok]',f),btn=$('.submit',f),bar=$('.prog i',f),cnt=$('[data-n]',f),done=$('.done',f),touched={};
function valid(n){return V[n](inp[n].value)}
function show(n){var g=inp[n].closest('.fg'),v=valid(n);g.classList.toggle('bad',!v);g.classList.toggle('good',v&&!!inp[n].value)}
function state(){var c=0;FIELDS.forEach(function(n){if(valid(n))c++});if(ok.checked)c++;
if(cnt)cnt.textContent=c;if(bar)bar.style.width=(c/6*100)+'%';btn.disabled=c<6;return c===6}
FIELDS.forEach(function(n){var e=inp[n].tagName==='SELECT'?'change':'input';
inp[n].addEventListener(e,function(){if(n==='whats')inp[n].value=maskPhone(inp[n].value);if(touched[n])show(n);state()});
inp[n].addEventListener('blur',function(){touched[n]=true;if(inp[n].value||n==='nome')show(n)})});
ok.addEventListener('change',function(){ok.closest('.chk').classList.remove('bad');state()});
var sv=store.get();FIELDS.slice(0,3).forEach(function(n){if(sv[n]&&!inp[n].value)inp[n].value=n==='whats'?maskPhone(sv[n]):sv[n]});
state();
function msg(d){var pg=location.pathname.replace(/\/$/,'').split('/').pop()||'início';
return 'Olá! Vim pelo site da NX Cobrança ('+pg+') e quero conhecer a plataforma.\n\n*Nome:* '+d.nome+'\n*WhatsApp:* '+d.whats+'\n*Empresa:* '+d.empresa+'\n*Ramo:* '+d.ramo+'\n*Clientes cobrados por mês:* '+d.clientes}
f.addEventListener('submit',function(e){e.preventDefault();
var bad=false;FIELDS.forEach(function(n){touched[n]=true;show(n);if(!valid(n))bad=true});
if(!ok.checked){ok.closest('.chk').classList.add('bad');bad=true}
if(bad||!state()){var first=$('.fg.bad input,.fg.bad select',f);if(first)first.focus();return}
var d={};FIELDS.forEach(function(n){d[n]=inp[n].value.trim()});
store.set({nome:d.nome,whats:d.whats,empresa:d.empresa});
var url='https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(msg(d));
if(f.dataset.hook){try{var b=JSON.stringify(Object.assign({origem:location.href,quando:new Date().toISOString()},d));if(navigator.sendBeacon)navigator.sendBeacon(f.dataset.hook,new Blob([b],{type:'text/plain'}));else fetch(f.dataset.hook,{method:'POST',body:b,keepalive:true,mode:'no-cors'})}catch(x){}}
$('[data-nm]',f).textContent=d.nome.split(/\s+/)[0];
var a=$('[data-open-wa]',f);a.href=url;
f.classList.add('sent');done.hidden=false;
var w=window.open(url,'_blank','noopener');if(!w){/* bloqueado: o botão manual continua disponível */}});
var ed=$('[data-edit]',f);if(ed)ed.addEventListener('click',function(){f.classList.remove('sent');done.hidden=true;inp.nome.focus()})}
$$('[data-lead-form]').forEach(initForm);

/* qualquer CTA que levaria ao WhatsApp passa antes pelo formulário */
var modal=$('#lead-modal'),lastFocus=null;
function inView(el){var r=el.getBoundingClientRect();return r.top<innerHeight*.85&&r.bottom>innerHeight*.15}
function openModal(){if(!modal)return;lastFocus=document.activeElement;modal.hidden=false;document.body.classList.add('lm-open');var f=$('input:not([type=checkbox]),select',modal);setTimeout(function(){f&&f.focus({preventScroll:true})},60)}
function closeModal(){if(!modal||modal.hidden)return;modal.hidden=true;document.body.classList.remove('lm-open');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.addEventListener('click',function(e){
var cl=e.target.closest('[data-close]');if(cl){closeModal();return}
var t=e.target.closest('[data-lead]');if(!t)return;e.preventDefault();
document.body.classList.remove('menu-open');
var hf=$('#lead [data-lead-form]');
if(hf&&!hf.classList.contains('sent')){
 var sec=$('#lead');
 if(inView(hf)){var i=$('input',hf);if(i)i.focus({preventScroll:true});hf.classList.remove('pulse');void hf.offsetWidth;hf.classList.add('pulse');return}
 var top=sec.getBoundingClientRect().top+scrollY;
 if(Math.abs(scrollY-top)<2600){sec.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});setTimeout(function(){var i2=$('input',hf);i2&&i2.focus({preventScroll:true});hf.classList.remove('pulse');void hf.offsetWidth;hf.classList.add('pulse')},reduce?0:650);return}}
openModal()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});

/* carrosseis do celular: marcadores que acompanham o arrasto */
(function(){var sel='.grid.g3,.grid.g4:not(.segs),.plans,.steps';
function setup(el){if(el.dataset.dots)return;el.dataset.dots='1';var n=el.children.length;if(n<2)return;
var d=document.createElement('div');d.className='dots';d.setAttribute('aria-hidden','true');for(var i=0;i<n;i++)d.appendChild(document.createElement('i'));
el.insertAdjacentElement('afterend',d);var dots=d.children;
function up(){var k=el.children[0],w=k.getBoundingClientRect().width+parseFloat(getComputedStyle(el).columnGap||14);var i=Math.round(el.scrollLeft/w);if(el.scrollLeft+el.clientWidth>=el.scrollWidth-4)i=n-1;for(var j=0;j<n;j++)dots[j].className=j===i?'on':''}
el.addEventListener('scroll',function(){requestAnimationFrame(up)},{passive:true});up()}
Array.prototype.forEach.call(document.querySelectorAll(sel),setup)})();

/* celular: setas e fade deixam claro que a faixa arrasta para o lado */
(function(){if(!window.matchMedia||!matchMedia('(max-width:640px)').matches)return;
var chev='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
function make(el,kind){var w=document.createElement('div');w.className='sw '+kind;el.parentNode.insertBefore(w,el);w.appendChild(el);
var r=document.createElement('button'),l=document.createElement('button');r.type=l.type='button';r.className='sw-b sw-r';l.className='sw-b sw-l';r.innerHTML=chev;l.innerHTML=chev;r.setAttribute('aria-label','Ver mais');l.setAttribute('aria-label','Voltar');w.appendChild(l);w.appendChild(r);
function up(){var max=el.scrollWidth-el.clientWidth;w.classList.toggle('has-l',el.scrollLeft>10);w.classList.toggle('has-r',el.scrollLeft<max-10);if(el.scrollLeft>10)w.classList.add('moved')}
function go(dir){el.scrollBy({left:dir*el.clientWidth*.75,behavior:'smooth'})}
r.addEventListener('click',function(){go(1)});l.addEventListener('click',function(){go(-1)});
el.addEventListener('scroll',function(){requestAnimationFrame(up)},{passive:true});up();setTimeout(up,400)}
Array.prototype.forEach.call(document.querySelectorAll('.ichips'),function(e){make(e,'sw-chips')});
Array.prototype.forEach.call(document.querySelectorAll('.grid.g3,.grid.g4:not(.segs),.plans,.steps'),function(e){if(e.children.length>1)make(e,'sw-cards')})})();
})();
