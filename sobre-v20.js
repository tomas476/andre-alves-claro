/* Página «Sobre» (23/12/2026), pedidos do Tomás:
   1. os prémios com os mesmos logótipos, anos e metas da página inicial, num cartão da cor do fundo com toques de vermelho RE/MAX;
   2. «Da terra para a terra» com as fotos dos outdoors na estrada (nunca o painel recortado), com setas. */
(function(){
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  var BASE=((document.currentScript&&document.currentScript.src||'').match(/^https?:\/\/[^/]+(\/[^?#]*\/)sobre-v20\.js/)||[])[1]||'/';
  var P=en?[['balao','Balão de Prata','2025','Over €250k billed in his career','€250k+ career'],['gold','Gold','2026','Over €175k billed in one year','€175k+ a year'],['cem','100% Club','2025 · 2026','Over €100k billed in one year','€100k+ a year'],['executive','Executive','2024','Over €75k billed in one year','€75k+ a year'],['presidente','Presidente','2023','Over €50k billed in one year','€50k+ a year'],['golden','Golden Club','2024 · 2025 · 2026','Over €40k billed in 3 months','€40k+ in 3 months'],['estrela','Estrela','2022','Over €35k billed in one year','€35k+ a year']]
    :[['balao','Balão de Prata','2025','Mais de 250 mil € faturados na carreira','+250 mil € na carreira'],['gold','Gold','2026','Mais de 175 mil € faturados num ano','+175 mil € num ano'],['cem','100% Club','2025 · 2026','Mais de 100 mil € faturados num ano','+100 mil € num ano'],['executive','Executive','2024','Mais de 75 mil € faturados num ano','+75 mil € num ano'],['presidente','Presidente','2023','Mais de 50 mil € faturados num ano','+50 mil € num ano'],['golden','Golden Club','2024 · 2025 · 2026','Mais de 40 mil € faturados em 3 meses','+40 mil € em 3 meses'],['estrela','Estrela','2022','Mais de 35 mil € faturados num ano','+35 mil € num ano']];
  var Z=['Porto de Mós','Turquel','Alcobaça'];
  var T=en?{r:'Billboards on the road',a:'Previous billboard',s:'Next billboard',alt:'André Alves billboard in the centre of '}:{r:'Outdoors no centro da localidade',a:'Outdoor anterior',s:'Outdoor seguinte',alt:'Outdoor do André Alves no centro de '};
  var CSS='.provas .provas__grelha .pvs{display:block;grid-area:auto;grid-column:1/-1;margin:0;border-radius:22px;position:relative;background:radial-gradient(60% 70% at 100% 0,#dc1c2e1f,#dc1c2e00 70%),radial-gradient(50% 60% at 0 100%,#dc1c2e14,#dc1c2e00 70%);border:1px solid #dc1c2e38;box-shadow:none}'
    +'.provas .pvs:before{content:"";position:absolute;top:-2px;left:50%;width:56px;height:3px;margin-left:-28px;border-radius:3px;background:var(--vermelho)}.provas .pvs .pvs__meta{text-wrap:balance}'
    +'.provas .pvs .pvs__logo img{filter:brightness(0) saturate(100%) invert(11%) sepia(37%) saturate(3900%) hue-rotate(212deg) brightness(92%) contrast(104%);opacity:1}.provas .pvs .pvs__nome{color:var(--tinta)}.provas .pvs .pvs__anos{color:var(--vermelho)}.provas .pvs .pvs__meta{color:var(--tinta-2)}@media(min-width:900px){.provas .pvs .pvs__p+.pvs__p{border-left-color:#dc1c2e2e}}'
    +'.provas .pvs__lista{border:0;background:none}'
    +'@media(max-width:899px){.provas .provas__foto{display:none}.comunidade .comunidade__foto--painel.od{margin:20px 0 6px}}'
    +'.comunidade .od{margin:0;min-width:0;background:none;border:0;box-shadow:none;overflow:visible;border-radius:0;aspect-ratio:auto;height:auto}'
    +'.od__fila{list-style:none;margin:0;padding:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;border-radius:18px;box-shadow:0 24px 50px -24px #0009}.od__fila::-webkit-scrollbar{display:none}'
    +'.od__fila li{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}.od__fila img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:0}'
    +'.od__pe{display:flex;align-items:center;gap:10px;margin-top:16px;color:#fff}.od__pe b{font:500 1.35rem/1.2 var(--f-display),Didot,serif;margin-right:auto}.od__n{font:600 .8rem/1 var(--f-texto),sans-serif;letter-spacing:.08em;color:#ffffffb3;margin-right:6px}'
    +'.od__b{width:48px;height:48px;border-radius:50%;border:1px solid #ffffff4d;background:none;color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .2s,color .2s}.od__b--s{background:#fff;color:var(--noite)}@media(hover:hover){.od__b:hover{background:#fff;color:var(--noite)}}.od__b:focus-visible{outline:2px solid #fff;outline-offset:3px}';
  function seta(e){return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+(e?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';}
  function estilo(){if(document.getElementById('s20'))return;var s=document.createElement('style');s.id='s20';s.textContent=CSS;document.head.appendChild(s);}
  function premios(){
    var l=document.querySelector('.provas .premios__lista');if(!l)return;estilo();
    var d=document.createElement('div');d.className='pvs';
    d.innerHTML='<ul class="pvs__lista">'+P.map(function(p){return '<li class="pvs__p pvs__p--'+p[0]+'"><span class="pvs__logo"><img src="'+BASE+'premios/'+(p[0]==='golden'?'golden-limpo':p[0])+'.svg" alt="" width="120" height="70" decoding="async"></span><b class="pvs__nome">'+p[1]+'</b><span class="pvs__anos">'+p[2]+'</span><span class="pvs__meta"><span class="pvs__longa">'+p[3]+'</span><span class="pvs__curta">'+p[4]+'</span></span></li>';}).join('')+'</ul>';
    l.replaceWith(d);
  }
  function outdoors(){
    var f=document.querySelector('.comunidade__foto--painel:not(.od)');if(!f)return;estilo();
    var d=document.createElement('figure');d.className='comunidade__foto comunidade__foto--painel od';d.setAttribute('role','group');d.setAttribute('aria-label',T.r);
    d.innerHTML='<ul class="od__fila" tabindex="0">'+Z.map(function(z,i){var u=BASE+'fotos/outdoor-v19-'+(i+1);return '<li><picture><source type="image/webp" srcset="'+u+'-800.webp 800w, '+u+'-1400.webp 1400w" sizes="(min-width:900px) 560px, 92vw"><img src="'+u+'-800.jpg" alt="'+T.alt+z+'" width="800" height="533" loading="lazy" decoding="async"></picture></li>';}).join('')+'</ul>'
      +'<figcaption class="od__pe"><b aria-live="polite">'+Z[0]+'</b><span class="od__n">1 / '+Z.length+'</span><button type="button" class="od__b" aria-label="'+T.a+'">'+seta(1)+'</button><button type="button" class="od__b od__b--s" aria-label="'+T.s+'">'+seta(0)+'</button></figcaption>';
    f.replaceWith(d);
    var u=d.querySelector('.od__fila'),b=d.querySelectorAll('.od__b'),i=0,n=Z.length;
    function mostra(){d.querySelector('b').textContent=Z[i];d.querySelector('.od__n').textContent=(i+1)+' / '+n;}
    var trava=0;function vai(k){i=(k+n)%n;trava=performance.now()+900;u.scrollTo({left:i*u.clientWidth,behavior:'smooth'});mostra();}
    b[0].addEventListener('click',function(){vai(i-1);});b[1].addEventListener('click',function(){vai(i+1);});
    var t;u.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){if(performance.now()<trava)return;var k=Math.round(u.scrollLeft/u.clientWidth);if(k!==i){i=k;mostra();}},90);},{passive:true});
    addEventListener('resize',function(){u.scrollTo({left:i*u.clientWidth,behavior:'instant'});});
  }
  function monta(){premios();outdoors();}
  var t=0,id=setInterval(function(){t++;monta();if(t>40)clearInterval(id);},250);
  if(document.readyState!=='loading')monta();else document.addEventListener('DOMContentLoaded',monta);
})();
