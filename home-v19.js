/* v19 (21/12/2026), áudio do André de 21/12: outdoors na página inicial com a zona de cada um,
   valores «Honestidade. Confiança. Profissionalismo.» e «Quem confiou, recomenda» (referência VS Brothers).
   As opiniões entram quando o André as mandar: até lá os cartões dizem que estão por chegar. */
(function(){
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  var me=document.currentScript&&document.currentScript.src||'';
  var BASE=(me.match(/^https?:\/\/[^/]+(\/[^?#]*\/)home-v19\.js/)||[])[1]||'/';
  var WA='https://wa.me/351916848943?text='+encodeURIComponent(en?'Hello André, I saw your website and would like to talk.':'Olá André, vi o seu site e gostava de falar consigo.');
  var T=en?{
    oK:'Outdoors',oT:'On the road, every day.',oP:'If you live around here, you have probably already seen me.',
    z:[['Porto de Mós','Owner specialist'],['Turquel','Owner specialist'],['Alcobaça','Your home is my priority']],
    oC:'Talk to André',
    vK:'Values',vT:'Honesty. Trust. Professionalism.',vP:'Three words at the door of every deal.',
    v:[['Honesty','The real value of your home, explained with numbers.'],['Trust','You know what is happening at every step, until the deed.'],['Professionalism','A plan, photos, video and campaigns made for each home.']],
    vC:'Value my home',
    rK:'Client reviews',rT:'Those who trusted me, recommend me.',rN:'Review on its way from André',rC:'Value my home'
  }:{
    oK:'Outdoors',oT:'Na estrada, todos os dias.',oP:'Se vive por aqui, provavelmente já me viu.',
    z:[['Porto de Mós','Especialista em proprietários'],['Turquel','Especialista em proprietários'],['Alcobaça','A sua casa é a minha prioridade']],
    oC:'Falar com o André',
    vK:'Valores',vT:'Honestidade. Confiança. Profissionalismo.',vP:'Três palavras à porta de cada negócio.',
    v:[['Honestidade','O valor real da sua casa, explicado com números.'],['Confiança','Sabe o que se passa em cada passo, até à escritura.'],['Profissionalismo','Um plano, fotos, vídeo e campanhas feitos para cada casa.']],
    vC:'Avaliar a minha casa',
    rK:'Opiniões de clientes',rT:'Quem confiou, recomenda.',rN:'Opinião por chegar do André',rC:'Avaliar a minha casa'
  };
  var OP=[['Sempre com simpatia, muito profissionalismo e acima de tudo honestidade e clareza em todo o processo.','Albertina'],['O André é quem merece a medalha neste processo!','Cristiana'],['Fácil trato para com as pessoas e extrema competência.','Maria Lucinda'],['Disponibilizei o meu apartamento para visitas durante apenas 1 tarde.','Patrícia Dos Santos']];
  var CL=en?'Client':'Cliente';
  var AV=BASE+(en?'en/sell/#avaliar':'vender/#avaliar');
  function foto(k,alt){
    return '<picture><source type="image/webp" srcset="'+BASE+'fotos/outdoor-v19-'+k+'-800.webp 800w, '+BASE+'fotos/outdoor-v19-'+k+'-1400.webp 1400w" sizes="(min-width:900px) 33vw, 100vw">'
      +'<img src="'+BASE+'fotos/outdoor-v19-'+k+'-800.jpg" alt="'+alt+'" width="800" height="533" loading="lazy" decoding="async"></picture>';
  }
  function seta(){return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';}
  /* Opiniões em fila (23/12/2026): abaixo de 1100 px os cartões andam sozinhos para o lado, sem fim.
     Arrasta-se com o dedo; ao tocar param e retomam 2,5 s depois. No computador as 4 já cabem lado a lado. */
  function filaMonta(ul){
    var st=document.createElement('style');
    st.textContent='.v19-rev__copia{display:none!important}@media(min-width:1100px){.v19-rev>.contentor{max-width:none;width:auto;margin-inline:0;padding-inline:clamp(28px,2.8vw,64px)}.v19-rev .v19-rev__g{gap:clamp(18px,1.5vw,28px)}.v19-rev .v19-rev__c{padding:clamp(30px,2.6vw,48px);border-radius:24px;gap:36px;min-height:clamp(280px,22vw,400px)}.v19-rev .v19-rev__c blockquote p{font-size:clamp(1.4rem,.7rem + 1.05vw,2rem);line-height:1.34;text-wrap:pretty}.v19-rev .v19-rev__q{padding-top:22px}.v19-rev .v19-rev__q b{font-size:1.08rem}.v19-rev .v19-rev__q span{font-size:.74rem}}@media(max-width:1099px){.v19-rev{overflow-x:clip}.v19-rev .v19-rev__g{display:flex;gap:14px;margin-inline:calc(50% - 50vw);padding-inline:var(--rev-m,20px);overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}'
      +'.v19-rev .v19-rev__g::-webkit-scrollbar{display:none}.v19-rev .v19-rev__c{flex:0 0 min(78vw,330px)}.v19-rev .v19-rev__copia{display:flex!important}}';
    document.head.appendChild(st);
    var n=ul.children.length,i,c;
    for(i=0;i<n;i++){c=ul.children[i].cloneNode(true);c.classList.add('v19-rev__copia');c.setAttribute('aria-hidden','true');ul.appendChild(c);}
    var mq=matchMedia('(max-width:1099px)'),pos=0,volta=0,pausa=0,dedo=false,vis=false,raf=0,antes=0;
    function mede(){
      var h=ul.parentNode.querySelector('h2');ul.style.setProperty('--rev-m',Math.round(h.getBoundingClientRect().left)+'px');
      volta=mq.matches?ul.children[n].offsetLeft-ul.children[0].offsetLeft:0;if(!mq.matches)ul.scrollLeft=0;pos=ul.scrollLeft;
    }
    function passo(t){
      raf=0;if(!vis||!mq.matches||!volta)return;
      var dt=Math.min(50,t-antes);antes=t;
      if(dedo||t<pausa)pos=ul.scrollLeft;
      else{pos+=dt*.034;if(pos>=volta)pos-=volta;ul.scrollLeft=pos;}
      raf=requestAnimationFrame(passo);
    }
    function anda(){if(!raf&&vis&&mq.matches){antes=performance.now();raf=requestAnimationFrame(passo);}}
    function larga(){dedo=false;pausa=performance.now()+2500;}
    ul.addEventListener('touchstart',function(){dedo=true;},{passive:true});
    ul.addEventListener('touchend',larga);ul.addEventListener('touchcancel',larga);
    ul.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY))larga();},{passive:true});
    var x0=0,s0=0,rato=false;
    ul.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||!mq.matches)return;rato=dedo=true;x0=e.clientX;s0=ul.scrollLeft;ul.setPointerCapture(e.pointerId);e.preventDefault();});
    ul.addEventListener('pointermove',function(e){if(!rato)return;var a=s0-(e.clientX-x0);if(a<0){a+=volta;s0+=volta;}else if(a>=volta){a-=volta;s0-=volta;}ul.scrollLeft=a;});
    function solta(){if(rato){rato=false;larga();}}
    ul.addEventListener('pointerup',solta);ul.addEventListener('pointercancel',solta);
    new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;anda();},{threshold:0}).observe(ul);
    addEventListener('resize',function(){mede();anda();});
    mede();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mede);
  }
  /* Fotos penduradas num fio (molde «Polaroid Line Carousel», passado a JS simples para o build estático).
     Arrastar o fio, tocar numa foto ou usar as setas; balançam com a velocidade e assentam. */
  var PL_CSS='.pl-root{position:relative;width:auto;margin-inline:calc(50% - 50vw);margin-top:clamp(10px,2vw,24px);overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:pan-y;outline:none;cursor:grab;color:var(--noite)}'
   +'.pl-root[data-drag="1"]{cursor:grabbing}.pl-root:focus-visible{box-shadow:inset 0 0 0 2px var(--noite);border-radius:12px}'
   +'.pl-string{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}'
   +'.pl-card{position:absolute;left:0;top:0;width:var(--pl-cw);transform-origin:50% 0;will-change:transform}'
   +'.pl-print{margin-top:10px;background:#fbfaf7;padding:9px 9px 0;box-shadow:0 1px 2px rgba(0,0,0,.12),0 22px 34px -16px rgba(10,31,77,.45);transition:transform .5s cubic-bezier(.2,.7,.2,1),filter .5s ease}'
   +'.pl-card[data-on="0"] .pl-print{transform:scale(.9);filter:saturate(.7) brightness(.96)}'
   +'.pl-shot{position:relative;aspect-ratio:4/3;overflow:hidden;background:#d9d5cc}'
   +'.pl-shot img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;pointer-events:none}'
   +'.pl-note{height:44px;display:flex;align-items:center;justify-content:center;padding:0 6px;font:italic 500 16px/1.1 var(--f-display),Georgia,serif;color:#3b3833;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
   +'.pl-peg{position:absolute;left:50%;top:0;width:10px;height:26px;margin-left:-5px;border-radius:2px;background:linear-gradient(90deg,#c9a67a,#e3c9a1 45%,#b8915f);box-shadow:0 2px 3px rgba(0,0,0,.25)}'
   +'.pl-peg:after{content:"";position:absolute;left:4px;top:8px;width:2px;height:7px;background:rgba(80,60,30,.45);border-radius:1px}'
   +'.pl-bar{position:relative;margin-top:clamp(8px,1.5vw,18px);display:flex;align-items:center;gap:clamp(12px,2vw,24px);cursor:default}'
   +'.pl-cap{flex:1;min-width:0;overflow:hidden;padding-bottom:.15em}.pl-cap>*{display:block;animation:pl-in .55s cubic-bezier(.2,.8,.2,1) both}'
   +'.pl-title{font:500 clamp(20px,2.2vw,28px)/1.15 var(--f-display),Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
   +'.pl-sub{margin-top:4px;font:400 14px/1.4 var(--f-texto),system-ui,sans-serif;color:var(--tinta-2)}'
   +'.pl-count{font:600 12px/1 var(--f-texto),system-ui,sans-serif;letter-spacing:.14em;color:var(--tinta-2)}.pl-count b{color:var(--noite);font-weight:600}'
   +'.pl-btn{appearance:none;flex:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(10,31,77,.2);background:transparent;color:var(--noite);display:grid;place-items:center;cursor:pointer;transition:background .2s,color .2s}'
   +'.pl-btn:hover{background:var(--noite);color:#fff}.pl-btn:focus-visible{outline:2px solid var(--noite);outline-offset:2px}'
   +'.pl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'
   +'@keyframes pl-in{from{transform:translateY(100%);opacity:0}to{transform:none;opacity:1}}'
   +'@media(max-width:599px){.pl-count{display:none}.pl-sub{font-size:13px}}';
  function plMonta(root,S0,opt){
    if(root.getAttribute('data-pl'))return;root.setAttribute('data-pl','1');
    opt=opt||{};var sag=opt.sag||40,swing=opt.swing==null?1:opt.swing,autoplay=opt.autoplay||4500,n=S0.length;
    if(!document.getElementById('pl-css')){var st=document.createElement('style');st.id='pl-css';st.textContent=PL_CSS;document.head.appendChild(st);}
    function clamp(v,a,b){return Math.min(b,Math.max(a,v));}
    function pad(x){return x<10?'0'+x:''+x;}
    root.className+=' pl-root';root.tabIndex=0;root.setAttribute('role','region');root.setAttribute('aria-roledescription','carousel');root.setAttribute('aria-label',opt.label||'Outdoors');
    root.innerHTML='<svg class="pl-string" aria-hidden="true"><path fill="none" stroke="#8a7f72" stroke-width="1.5" stroke-linecap="round"/></svg>'
      +S0.map(function(s,i){return '<div class="pl-card" data-i="'+i+'" data-on="'+(i?0:1)+'"><div class="pl-print"><div class="pl-shot"><img src="'+s.img+'" alt="'+s.alt+'" draggable="false" loading="lazy" decoding="async"></div><div class="pl-note">'+s.note+'</div></div><div class="pl-peg"></div></div>';}).join('')
      +'<div class="pl-bar"><div class="pl-cap" aria-hidden="true"></div><span class="pl-count" aria-hidden="true"></span>'
      +'<button type="button" class="pl-btn" data-d="-1" aria-label="'+(opt.prev||'Anterior')+'"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="currentColor" stroke-width="1.6"/></svg></button>'
      +'<button type="button" class="pl-btn" data-d="1" aria-label="'+(opt.next||'Seguinte')+'"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg></button></div>'
      +'<div class="pl-sr" aria-live="polite"></div>';
    var path=root.querySelector('.pl-string path'),cards=[].slice.call(root.querySelectorAll('.pl-card')),cap=root.querySelector('.pl-cap'),cnt=root.querySelector('.pl-count'),sr=root.querySelector('.pl-sr');
    var W=1200,H=600,CW=300,SP=324,off=0,vel=0,target=0,A=[],AV=[],drag=null,last=0,active=-1,raf=0,visible=false,prev=performance.now();
    function mede(){var r=root.getBoundingClientRect();W=r.width;CW=Math.round(Math.max(200,Math.min(opt.cw||400,W*(W<600?.68:.27))));H=Math.round(Math.max(36,W*.03)+sag*1.3+CW*.75+64+48);root.style.height=H+'px';SP=CW*1.08;root.style.setProperty('--pl-cw',CW+'px');off=target=Math.max(0,active)*SP;}
    function ativa(k){if(k===active)return;active=k;cards.forEach(function(c,i){c.setAttribute('data-on',i===k?'1':'0');if(i===k)c.removeAttribute('aria-hidden');else c.setAttribute('aria-hidden','true');});
      var s=S0[k];cap.innerHTML='<span class="pl-title">'+s.title+'</span><span class="pl-sub">'+s.sub+'</span>';cnt.innerHTML='<b>'+pad(k+1)+'</b> / '+pad(n);sr.textContent=(k+1)+' / '+n+': '+s.title;}
    function goTo(i){target=clamp(i,0,n-1)*SP;}
    function frame(now){raf=0;if(!visible)return;var dt=Math.min(.033,(now-prev)/1000);prev=now;var y0=Math.max(36,W*.03),lv;
      if(drag&&drag.moved){lv=drag.v*1000;}else{var b=off,k=70,c=2*Math.sqrt(k);vel=vel+(k*(target-off)-c*vel)*dt;off=off+vel*dt;lv=-(off-b)/Math.max(dt,1e-3);}
      var near=clamp(Math.round(off/SP),0,n-1);
      for(var i=0;i<n;i++){var el=cards[i],x=W/2+i*SP-off;if(x<-CW*1.5||x>W+CW*1.5){el.style.visibility='hidden';continue;}el.style.visibility='visible';
        var a=A[i]||0,w=AV[i]||0;w=w+(-38*a-4.2*w+lv*.0034*swing)*dt;a=clamp(a+w*dt,-.6,.6);if(swing)a+=Math.sin(now/1300+i*1.7)*.0009*swing;A[i]=a;AV[i]=w;
        var t=clamp(x/W,0,1),y=y0+4*sag*t*(1-t)-6;el.style.transform='translate('+(x-CW/2).toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+a.toFixed(4)+'rad)';el.style.zIndex=String(i===near?n+1:n-Math.abs(i-near));}
      path.setAttribute('d','M0 '+y0+' Q'+W/2+' '+(y0+2*sag)+' '+W+' '+y0);ativa(near);raf=requestAnimationFrame(frame);}
    new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible&&!raf){prev=performance.now();raf=requestAnimationFrame(frame);}},{threshold:0}).observe(root);
    if(window.ResizeObserver)new ResizeObserver(mede).observe(root);else addEventListener('resize',mede);
    var bar=root.querySelector('.pl-bar');root.parentNode.insertBefore(bar,root.nextSibling);
    mede();ativa(0);
    setInterval(function(){if(document.hidden||drag||!visible||performance.now()-last<autoplay)return;goTo(active>=n-1?0:active+1);},autoplay);
    root.addEventListener('pointerdown',function(e){if(e.target.closest('.pl-bar'))return;last=performance.now();drag={x:e.clientX,off:off,lx:e.clientX,lt:e.timeStamp,v:0,moved:false};});
    root.addEventListener('pointermove',function(e){var d=drag;if(!d)return;var dx=e.clientX-d.x;if(!d.moved&&Math.abs(dx)>5){d.moved=true;root.setAttribute('data-drag','1');try{root.setPointerCapture(e.pointerId);}catch(_){}}
      if(!d.moved)return;var dt=Math.max(1,e.timeStamp-d.lt);d.v=.7*((e.clientX-d.lx)/dt)+.3*d.v;d.lx=e.clientX;d.lt=e.timeStamp;var max=(n-1)*SP,o=d.off-dx;if(o<0)o*=.35;if(o>max)o=max+(o-max)*.35;off=o;});
    function up(e){var d=drag;drag=null;last=performance.now();if(!d)return;if(d.moved){root.setAttribute('data-drag','0');vel=-d.v*1000;goTo(clamp(Math.round((off-d.v*180)/SP),0,n-1));return;}
      var c=e.target.closest&&e.target.closest('[data-i]');if(c)goTo(+c.getAttribute('data-i'));}
    root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
    [].forEach.call(bar.querySelectorAll('.pl-btn'),function(b){b.addEventListener('click',function(){last=performance.now();goTo((Math.round(target/SP)+(+b.getAttribute('data-d'))+n)%n);});});
    root.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){last=performance.now();goTo(active+1);}else if(e.key==='ArrowLeft'){last=performance.now();goTo(active-1);}else return;e.preventDefault();});
  }
  /* «A equipa» (23/12/2026): a secção #quem-sou passa a mostrar o André e o André Lopes lado a lado.
     O Lopes é assistente do André (palavras dele no grupo, 7 e 23/12). Sem mais factos até ele os mandar. */
  var EQ=en?{k:'RE/MAX in Alcobaça',t:'The <em>team.</em>',
    r:['RE/MAX agent since the age of 18','Assistant to André Alves'],
    p:['Born and raised in Turquel. He started in real estate at 18 and has lived and breathed it ever since.','He works side by side with André.'],
    c:'Talk to us on WhatsApp',h:'André’s story',a:'André Lopes, assistant to André Alves, in a dark RE/MAX blazer and red tie, smiling'}
   :{k:'RE/MAX em Alcobaça',t:'A <em>equipa.</em>',
    r:['Consultor RE/MAX desde os 18 anos','Assistente do André Alves'],
    p:['Nasceu e cresceu em Turquel. Entrou no imobiliário aos 18 anos e desde então respira imobiliário.','Trabalha lado a lado com o André.'],
    c:'Falar connosco no WhatsApp',h:'A história do André',a:'André Lopes, assistente do André Alves, de blazer RE/MAX escuro e gravata vermelha, a sorrir'};
  function equipaMonta(quem){
    var g=quem.querySelector('.quem__grelha');if(!g||quem.querySelector('.eq'))return;
    if(!document.getElementById('eq-css')){var st=document.createElement('style');st.id='eq-css';
      st.textContent='html{overflow-x:clip}#imoveis .onde{display:none}.quem .quem__grelha{display:none}.eq__t em{display:inline}.eq__g{list-style:none;margin:clamp(22px,3vw,40px) 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,5vw,80px)}'
        +'.eq__g li{min-width:0}.quem .eq__g .quem__retrato{width:100%;max-width:500px;margin:0 auto;order:0}.eq__n{margin:clamp(8px,1.4vw,18px) 0 0;font:500 clamp(1.5rem,1.1rem + 1.8vw,2.6rem)/1.04 var(--f-display),Didot,serif;letter-spacing:-.015em;color:var(--azul);font-style:italic}'
        +'.eq__r{margin:8px 0 0;font:600 clamp(.86rem,.8rem + .2vw,1rem)/1.35 var(--f-texto),sans-serif;color:var(--tinta)}.eq__p{margin:10px 0 0;max-width:38ch;text-wrap:pretty;font-size:clamp(.94rem,.88rem + .3vw,1.12rem);line-height:1.5;color:var(--tinta-2)}'
        +'@media(min-width:900px){.eq__x{max-width:440px;margin-inline:auto;text-align:center}.eq__p{margin-inline:auto;text-wrap:balance}.eq .quem__acoes{justify-content:center;margin-top:44px}.eq__cab{text-align:center}.eq__cab .rotulo{justify-content:center}}';
      document.head.appendChild(st);}
    var f1=g.querySelector('.quem__retrato').cloneNode(true),f2=f1.cloneNode(true),L=BASE+'fotos/lopes-equipa-',tam='(min-width:900px) 500px, 46vw';
    [].forEach.call(f1.querySelectorAll('source'),function(x){x.setAttribute('sizes',tam);});
    f2.querySelector('.quem__anel').style.setProperty('--recorte','url('+L+'640.webp)');
    f2.querySelector('picture').innerHTML='<source type="image/webp" srcset="'+[480,640,791,1186].map(function(w){return L+w+'.webp '+w+'w';}).join(', ')+'" sizes="'+tam+'"><img src="'+L+'640.png" alt="'+EQ.a+'" width="791" height="817" loading="lazy" decoding="async">';
    var wa=g.querySelector('.quem__acoes a.btn').cloneNode(true),h=g.querySelector('.quem__acoes a.link').cloneNode(true);
    wa.lastChild.nodeValue=EQ.c;h.textContent=EQ.h;
    var d=document.createElement('div');d.className='contentor eq';
    d.innerHTML='<div class="eq__cab"><p class="rotulo"><span class="riscos"><i></i></span>'+EQ.k+'</p><h2 class="quem__titulo eq__t" id="eq-t">'+EQ.t+'</h2></div><ul class="eq__g">'
      +['André Alves','André Lopes'].map(function(n,i){return '<li><div class="eq__f"></div><div class="eq__x"><h3 class="eq__n">'+n+'</h3><p class="eq__r">'+EQ.r[i]+'</p><p class="eq__p">'+EQ.p[i]+'</p></div></li>';}).join('')+'</ul><div class="quem__acoes"></div>';
    var fs=d.querySelectorAll('.eq__f');fs[0].appendChild(f1);fs[1].appendChild(f2);
    var ac=d.querySelector('.quem__acoes');ac.appendChild(wa);ac.appendChild(h);
    g.before(d);quem.setAttribute('aria-labelledby','eq-t');
  }
  function monta(){
    var quem=document.getElementById('quem-sou'),imo=document.getElementById('imoveis');
    if(!quem||!imo||document.getElementById('outdoors'))return;
    var o=document.createElement('section');o.className='v19 v19-out';o.id='outdoors';o.setAttribute('aria-labelledby','out-t');equipaMonta(quem);
    o.innerHTML='<div class="contentor"><p class="v19__k">'+T.oK+'</p><h2 class="v19__t" id="out-t">'+T.oT+'</h2><p class="v19__p">'+T.oP+'</p>'
      +'<div id="pl-out"></div>'
      +'<div class="v19__acoes"><a class="btn" href="'+WA+'" target="_blank" rel="noopener" data-cta="outdoors-whatsapp">'+T.oC+'</a></div></div>';
    var v=document.createElement('section');v.className='v19 v19-val';v.id='valores';v.setAttribute('aria-labelledby','val-t');
    v.innerHTML='<div class="contentor v19-val__g"><div><p class="v19__k">'+T.vK+'</p><h2 class="v19-val__t" id="val-t">'+T.vT.replace(/\. /g,'.<br>')+'</h2><p class="v19__p">'+T.vP+'</p>'
      +'<div class="v19__acoes"><a class="btn" href="'+AV+'" data-cta="valores-avaliar">'+T.vC+'</a></div></div>'
      +'<ol class="v19-val__l">'+T.v.map(function(x,i){return '<li><span class="n">0'+(i+1)+'</span><div><b>'+x[0]+'</b><p>'+x[1]+'</p></div></li>';}).join('')+'</ol></div>';
    var r=document.createElement('section');r.className='v19 v19-rev';r.id='opinioes';r.setAttribute('aria-labelledby','rev-t');
    r.innerHTML='<div class="contentor"><p class="v19__k">'+T.rK+'</p><h2 class="v19__t" id="rev-t">'+T.rT+'</h2>'
      +'<ul class="v19-rev__g">'+OP.map(function(o){return '<li class="v19-rev__c"><blockquote><p>«'+o[0]+'»</p></blockquote><div class="v19-rev__q"><b>'+o[1]+'</b><span>'+CL+'</span></div></li>';}).join('')+'</ul>'
      +'<div class="v19__acoes"><a class="btn" href="'+AV+'" data-cta="opinioes-avaliar">'+T.rC+'</a></div></div>';
    quem.after(o);plMonta(document.getElementById('pl-out'),T.z.reduce(function(a,z,i){var k=i+1,c='«'+z[1]+'»';if(i!==1)a.push({img:BASE+'fotos/painel-'+k+'-1400.webp',alt:(en?'André Alves billboard in ':'Outdoor do André Alves em ')+z[0],note:z[0],title:z[0],sub:c});a.push({img:BASE+'fotos/outdoor-v19-'+k+'-1400.webp',alt:(en?'The billboard on the road in ':'O outdoor na estrada em ')+z[0],note:z[0]+(en?', on the road':', na estrada'),title:z[0]+(en?', on the road':', na estrada'),sub:c});if(i===2)a.push({img:BASE+'fotos/outdoor-v19-5-1400.webp',alt:(en?'The billboard up close in ':'O outdoor de perto em ')+z[0],note:z[0]+(en?', up close':', de perto'),title:z[0]+(en?', up close':', de perto'),sub:c});return a;},[]),{label:'Outdoors',prev:en?'Previous':'Anterior',next:en?'Next':'Seguinte'});o.after(v);imo.before(r);filaMonta(r.querySelector('.v19-rev__g'));
  }
  var t=0,id=setInterval(function(){t++;monta();if(t>40)clearInterval(id);},250);
  if(document.readyState!=='loading')monta();else document.addEventListener('DOMContentLoaded',monta);
})();
