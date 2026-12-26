/* Prémios, «vitrine de troféus» (24/12/2026). Melhora o que o premios-vs.js (início) e o sobre-v20.js (Sobre) montam:
   a fila .pvs ganha entrada ao descer, régua de anos, legenda, luz que segue o rato e prémios que se destacam;
   a lista «Primeiros lugares no Grupo INN» passa a quadro de classificações.
   Os três números do início já contam sozinhos (componente Contador do site): aqui não se mexe neles.
   Se o React ou os scripts da casa refizerem a fila, tudo o que aparecer sem a marca data-p21 é melhorado outra vez. */
(function(){
  'use strict';
  if(window.__p21)return;window.__p21=1;
  var D=document,H=D.documentElement,T0=performance.now();
  var en=(H.lang||'').toLowerCase().indexOf('en')===0;
  var T=en?{grupo:'Awards by year',ano:'Awards in ',dica:'Pick a year to see the awards from that year.',e:' and '}
          :{grupo:'Prémios por ano',ano:'Prémios de ',dica:'Escolha um ano para ver os prémios desse ano.',e:' e '};
  var mq=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null;
  var IOk='IntersectionObserver' in window;
  var PASSO=420,concluido={},gx=null,gy=0;
  function rm(){return !!(mq&&mq.matches);}
  /* última posição do rato na página; este registo corre depois dos da vitrine, que assim veem a posição anterior */
  window.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){gx=e.clientX;gy=e.clientY;}},{passive:true});

  var CSS=[
  '.p21-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}',

  /* ---------- vitrine: cartão ---------- */
  '%R{--p21-e:cubic-bezier(.22,1,.36,1);--p21-tx:#fff;--p21-tx2:#ffffffc7;--p21-fio:#ffffff21;--p21-ac:#ff8a92;--p21-no:#a9c6ff;--p21-no0:#3b5088;--p21-cartao:#ffffff14;--p21-halo:#a9c6ff40;--p21-luz:#a9c6ff30;--p21-orla:#d5e3ffe0;--p21-foco:#fff;--p21-sombra:#000c;',
  'position:relative;isolation:isolate;display:block;box-sizing:border-box;width:100%;padding:18px 8px 8px;border:1px solid #ffffff26;border-radius:24px;background:linear-gradient(180deg,#ffffff14,#ffffff07 46%,#ffffff0b);box-shadow:inset 0 1px 0 #ffffff21,0 40px 64px -48px #000d;color:var(--p21-tx);font-family:var(--f-texto),"Hanken Grotesk",system-ui,sans-serif;transition:opacity .7s,transform 1s var(--p21-e)}',
  '%S{--p21-tx:var(--tinta,#0b1530);--p21-tx2:var(--tinta-2,#4b5367);--p21-fio:#dc1c2e2b;--p21-ac:var(--vermelho,#dc1c2e);--p21-no:var(--azul,#003da5);--p21-no0:#dcc3c7;--p21-cartao:#ffffffc7;--p21-halo:#fffffff2;--p21-luz:#ffffffc9;--p21-orla:#dc1c2e99;--p21-foco:var(--azul,#003da5);--p21-sombra:#7a1b2a61;',
  'margin:0;border-color:#dc1c2e3b;border-radius:24px;background:radial-gradient(60% 70% at 100% 0,#dc1c2e1f,#dc1c2e00 70%),radial-gradient(50% 60% at 0 100%,#dc1c2e14,#dc1c2e00 70%),linear-gradient(180deg,#ffffff8f,#ffffff2e);box-shadow:inset 0 1px 0 #fff,0 40px 64px -48px #7a1b2a80,0 12px 26px -20px #0b153033}',
  '%S::before{content:none}',
  '@media(min-width:900px){%R{padding:28px 22px 18px}}',

  /* ---------- camadas: luz do rato, orla e fio vermelho ---------- */
  '%R .p21-luz,%R .p21-orla{position:absolute;z-index:-1;border-radius:inherit;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .5s}',
  '%R .p21-luz{inset:0}',
  '%R .p21-orla{inset:-1px;padding:1px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}',
  '%R .p21-luz i,%R .p21-orla i{position:absolute;left:0;top:0;border-radius:50%;transform:translate3d(var(--p21-x,-999px),var(--p21-y,-999px),0);will-change:transform}',
  '%R .p21-luz i{width:680px;height:680px;margin:-340px 0 0 -340px;background:radial-gradient(closest-side,var(--p21-luz),transparent)}',
  '%R .p21-orla i{width:460px;height:460px;margin:-230px 0 0 -230px;background:radial-gradient(closest-side,var(--p21-orla),transparent)}',
  '%R[data-rato] .p21-luz,%R[data-rato] .p21-orla{opacity:1}',
  '%R .p21-fio{position:absolute;top:-1px;left:22%;right:22%;height:2px;border-radius:2px;background:linear-gradient(90deg,#dc1c2e00,var(--vermelho,#dc1c2e) 24%,var(--vermelho,#dc1c2e) 76%,#dc1c2e00);pointer-events:none;transition:transform 1.1s var(--p21-e) .2s}',
  '@media(min-width:900px){%R .p21-fio{left:34%;right:34%}}',

  /* ---------- régua de anos e legenda ---------- */
  '%R button{-webkit-appearance:none;appearance:none;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-transform:none;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
  '%R .p21-topo{display:grid;justify-items:center;gap:4px;margin:0 6px;padding:0 0 14px;border-bottom:1px solid var(--p21-fio);transition:opacity .6s .25s,transform .9s var(--p21-e) .25s}',
  '%R .p21-regua{position:relative;display:grid;grid-template-columns:repeat(var(--p21-n,5),minmax(0,1fr));width:100%;max-width:620px}',
  '%R .p21-trilho{position:absolute;top:17px;left:calc(50%/var(--p21-n,5));right:calc(50%/var(--p21-n,5));height:2px;margin-top:-1px;border-radius:2px;background:var(--p21-fio);overflow:hidden;pointer-events:none}',
  '%R .p21-trilho i{position:absolute;inset:0;background:linear-gradient(90deg,var(--p21-no),var(--p21-ac));transform-origin:0 50%;transform:scaleX(var(--p21-prog,1));transition:transform .55s var(--p21-e),opacity .35s}',
  '%R[data-m=premio] .p21-trilho i{opacity:0}',
  '%R[data-m=todos] .p21-trilho i{opacity:.55}',
  '%R .p21-ano{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:11px;min-height:58px;padding:11px 0 12px;box-sizing:border-box;border-radius:14px}',
  '%R .p21-ano__no{position:relative;flex:none;width:12px;height:12px;border-radius:50%;background:var(--p21-no0);transition:transform .45s var(--p21-e)}',
  '%R .p21-ano__no::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--p21-no);opacity:0;transform:scale(.4);transition:opacity .3s,transform .45s var(--p21-e)}',
  '%R .p21-ano__no i{position:absolute;z-index:1;inset:-1px;border-radius:50%;background:var(--vermelho,#dc1c2e);box-shadow:0 0 0 4px #dc1c2e3d;opacity:0;transform:scale(.4);transition:opacity .25s,transform .45s var(--p21-e)}',
  '%R .p21-ano.p21-feito .p21-ano__no::after{opacity:1;transform:none}',
  '%R .p21-ano.p21-on .p21-ano__no{transform:scale(1.25)}',
  '%R .p21-ano.p21-on .p21-ano__no i{opacity:1;transform:none}',
  '%R .p21-ano__t{position:relative;font:500 1.16rem/1 var(--f-display),Didot,serif;font-variant-numeric:lining-nums;letter-spacing:.01em;color:var(--p21-tx);opacity:.84;transition:opacity .3s,transform .45s var(--p21-e)}',
  '%R:not([data-m=todos]) .p21-ano:not(.p21-on) .p21-ano__t{opacity:.5}',
  '%R .p21-ano.p21-on .p21-ano__t{opacity:1;transform:scale(1.14)}',
  '%R .p21-ano__t::after{content:"";position:absolute;left:50%;bottom:-8px;width:20px;height:2px;margin-left:-10px;border-radius:2px;background:var(--vermelho,#dc1c2e);transform:scaleX(0);transition:transform .4s var(--p21-e)}',
  '%R .p21-ano[aria-pressed=true] .p21-ano__t::after{transform:none}',
  '%R .p21-legenda{display:grid;place-items:center;min-height:2.75em;margin:0;padding:0 6px;max-width:64ch;font:400 .875rem/1.375 var(--f-texto),"Hanken Grotesk",sans-serif;color:var(--p21-tx2);text-align:center;text-wrap:balance}',
  '%R .p21-legenda span{display:block}',
  '%R .p21-legenda b{font-weight:600;color:var(--p21-tx)}',
  '%R .p21-ano:focus-visible,%R .p21-b:focus-visible{outline:2px solid var(--p21-foco);outline-offset:2px}',
  '@media(min-width:900px){%R .p21-topo{gap:8px;margin:0 8px;padding-bottom:20px}%R .p21-ano__t{font-size:1.3rem}%R .p21-legenda{min-height:1.375em;font-size:.95rem}}',

  /* ---------- os seis prémios ---------- */
  '%R .pvs__lista{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:0;padding:0;border:0;border-radius:0;background:none}',
  '%R .pvs__p{position:relative;display:flex;min-width:0;margin:0;padding:0;gap:0;border:0;text-align:center;transition:opacity .6s var(--p21-d,0ms),transform .9s var(--p21-e) var(--p21-d,0ms)}',
  /* colunas pela largura da própria vitrine (2, 3 ou 6), porque na Sobre ela é mais estreita do que o ecrã */
  '@supports (container-type:inline-size){%R{container:p21/inline-size}',
  '@container p21 (max-width:559.98px){%R .pvs__p:nth-child(even){border-left:1px solid var(--p21-fio)}%R .pvs__p:nth-child(n+3){border-top:1px solid var(--p21-fio)}}',
  '@container p21 (min-width:560px) and (max-width:959.98px){%R .pvs__lista{grid-template-columns:repeat(3,minmax(0,1fr))}%R .pvs__p:not(:nth-child(3n+1)){border-left:1px solid var(--p21-fio)}%R .pvs__p:nth-child(n+4){border-top:1px solid var(--p21-fio)}}',
  '@container p21 (min-width:960px){%R .pvs__lista{grid-template-columns:repeat(6,minmax(0,1fr))}%R .pvs__p+.pvs__p{border-left:1px solid var(--p21-fio)}}}',
  '@supports not (container-type:inline-size){@media(max-width:899px){%R .pvs__p:nth-child(even){border-left:1px solid var(--p21-fio)}%R .pvs__p:nth-child(n+3){border-top:1px solid var(--p21-fio)}}@media(min-width:900px){%R .pvs__lista{grid-template-columns:repeat(6,minmax(0,1fr))}%R .pvs__p+.pvs__p{border-left:1px solid var(--p21-fio)}}}',
  '@media(min-width:900px){%R .pvs__lista{margin-top:6px}}',
  '@container p21 (min-width:1100px){%R .pvs__lista{grid-template-columns:repeat(7,minmax(0,1fr))}}','@container p21 (min-width:560px) and (max-width:1099.98px){%R .pvs__lista{grid-template-columns:repeat(12,minmax(0,1fr))}%R .pvs__lista .pvs__p{grid-column:span 3;border:0}%R .pvs__lista .pvs__p:nth-child(n+5){grid-column:span 4;border-top:1px solid var(--p21-fio)}%R .pvs__lista .pvs__p:not(:first-child):not(:nth-child(5)){border-left:1px solid var(--p21-fio)}}','@container p21 (max-width:559.98px){%R.pvs .pvs__lista{grid-template-columns:repeat(3,minmax(0,1fr))}%R.pvs .pvs__lista .pvs__p{border:0}%R.pvs .pvs__lista .pvs__p--balao{order:1}%R.pvs .pvs__lista .pvs__p--cem{order:2}%R.pvs .pvs__lista .pvs__p--executive{order:3}%R.pvs .pvs__lista .pvs__p--presidente{order:4}%R.pvs .pvs__lista .pvs__p--golden{order:5}%R.pvs .pvs__lista .pvs__p--estrela{order:6}%R.pvs .pvs__lista .pvs__p--gold{order:7;grid-column:1/-1}%R.pvs .pvs__lista :is(.pvs__p--cem,.pvs__p--executive,.pvs__p--golden,.pvs__p--estrela){border-left:1px solid var(--p21-fio)}%R.pvs .pvs__lista :is(.pvs__p--presidente,.pvs__p--golden,.pvs__p--estrela,.pvs__p--gold){border-top:1px solid var(--p21-fio)}%R.pvs .pvs__lista .p21-b{padding:13px 2px 12px}%R.pvs .pvs__logo{height:42px;margin-bottom:5px}%R.pvs .pvs__logo img{max-height:42px;max-width:74px}%R.pvs .pvs__nome{font-size:.6875rem;letter-spacing:.03em;white-space:nowrap}%R.pvs .pvs__anos{gap:2px}%R.pvs .p21-et{padding:4px 4px 3px;font-size:.6875rem;letter-spacing:0}%R.pvs .pvs__meta{font-size:.75rem;line-height:1.3;max-width:11ch;opacity:.85}%R.pvs .pvs__longa{display:none}%R.pvs .pvs__curta{display:inline}%R.pvs .pvs__lista .pvs__p--gold .p21-b{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;column-gap:22px;text-align:left;padding:18px 8px 20px}%R.pvs .pvs__lista .pvs__p--gold .pvs__logo{grid-row:1/span 3;grid-column:1;width:112px;height:70px;margin:0}%R.pvs .pvs__lista .pvs__p--gold .pvs__logo img{max-width:112px;max-height:70px}%R.pvs .pvs__lista .pvs__p--gold :is(.pvs__nome,.pvs__anos,.pvs__meta){grid-column:2;margin:0;justify-content:flex-start}%R.pvs .pvs__lista .pvs__p--gold .pvs__nome{font-size:1.15rem;letter-spacing:.08em}%R.pvs .pvs__lista .pvs__p--gold .pvs__anos{margin:5px 0 6px}%R.pvs .pvs__lista .pvs__p--gold .p21-et{padding:5px 8px 4px;font-size:.75rem}%R.pvs .pvs__lista .pvs__p--gold .pvs__meta{max-width:19ch;font-size:.875rem;opacity:1}%R.pvs .pvs__lista .pvs__p--gold .pvs__longa{display:inline}%R.pvs .pvs__lista .pvs__p--gold .pvs__curta{display:none}}','@container p21 (max-width:331.98px){%R.pvs .pvs__anos{gap:1px}%R.pvs .pvs__p:not(.pvs__p--gold) .p21-et{padding:4px 3px 3px;font-size:.65rem}%R.pvs .pvs__nome{letter-spacing:0}}','%R .p21-b{position:relative;isolation:isolate;flex:1 1 auto;min-width:0;display:flex;flex-direction:column;align-items:center;gap:7px;box-sizing:border-box;margin:0 3px;padding:22px 4px 20px;border-radius:18px;text-align:center;transition:opacity .4s,transform .5s var(--p21-e)}',
  '%R .p21-b::before{content:"";position:absolute;z-index:-2;inset:6px 0;border-radius:inherit;background:var(--p21-cartao);box-shadow:inset 0 0 0 1px var(--p21-fio),inset 0 1px 0 #ffffff2e,0 26px 36px -26px var(--p21-sombra);opacity:0;transition:opacity .35s}',
  '%R .p21-halo{position:absolute;z-index:-1;left:50%;top:4px;width:140px;height:140px;margin-left:-70px;border-radius:50%;background:radial-gradient(closest-side,var(--p21-halo),transparent);opacity:0;transform:scale(.7);pointer-events:none;transition:opacity .5s,transform .8s var(--p21-e)}',
  '%R .pvs__logo{display:flex;align-items:flex-end;justify-content:center;width:100%;height:56px;margin:0 0 6px;overflow:hidden;transform-origin:50% 100%;transition:transform .5s var(--p21-e)}',
  '%R .pvs__logo img{transition:transform 1s var(--p21-e) calc(var(--p21-d,0ms) + .1s)}',
  '%R .pvs__nome{display:block;color:var(--p21-tx)}',
  '%R .pvs__anos{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin:2px 0 1px;letter-spacing:0;line-height:1;color:var(--p21-ac)}',
  '%R .p21-et{position:relative;display:inline-block;padding:5px 8px 4px;border-radius:999px;font:600 .75rem/1 var(--f-texto),"Hanken Grotesk",sans-serif;letter-spacing:.05em;font-variant-numeric:lining-nums tabular-nums;color:var(--p21-ac);transition:opacity .4s calc(var(--p21-d,0ms) + var(--p21-j,0)*70ms + .4s),transform .5s var(--p21-e) calc(var(--p21-d,0ms) + var(--p21-j,0)*70ms + .4s)}',
  '%R .p21-et::before{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px currentColor;opacity:.4}',
  '%R .p21-et::after{content:attr(data-a);position:absolute;inset:0;display:grid;place-items:center;padding-top:1px;border-radius:inherit;background:var(--vermelho,#dc1c2e);color:#fff;opacity:0;transform:scale(.86);transition:opacity .25s,transform .4s var(--p21-e)}',
  '%R .p21-et.p21-on::after{opacity:1;transform:none}',
  /* células justas (seis colunas apertadas, telemóveis estreitos): as três etiquetas do Golden Club têm de caber numa linha */
  '@container p21 (max-width:331.98px){%R .pvs__anos{gap:3px}%R .p21-et{padding:5px 6px 4px;font-size:.6875rem;letter-spacing:.02em}}',
  '@container p21 (min-width:960px) and (max-width:1059.98px){%R .pvs__anos{gap:3px}%R .p21-et{padding:5px 6px 4px;font-size:.6875rem;letter-spacing:.02em}}',
  '@container p21 (max-width:289.98px){%R .p21-et{padding:5px 5px 4px}}',
  '%R .pvs__meta{display:block;max-width:19ch;margin:1px auto 0;font-size:.8125rem;line-height:1.38;color:var(--p21-tx);opacity:.74;text-wrap:balance;transition:opacity .3s}',
  '%R .pvs__longa{display:inline}%R .pvs__curta{display:none}',
  '@media(max-width:359px){%R .pvs__longa{display:none}%R .pvs__curta{display:inline}}',
  '@media(min-width:900px){%R .p21-b{margin:0 5px;padding:24px 6px 22px}%R .pvs__logo{height:78px;margin-bottom:8px}%R .pvs__meta{font-size:.82rem;max-width:18ch}}',

  /* estados: aceso, esbatido, destacado */
  '%R[data-m=ano] .pvs__p:not(.p21-on) .p21-b{opacity:.3}',
  '%R[data-m=intro] .pvs__p:not(.p21-on) .p21-b{opacity:.44}',
  '%R[data-m=premio] .pvs__p:not(.p21-on) .p21-b{opacity:.5}',
  '%R:not([data-m=todos]) .pvs__p.p21-on .p21-halo{opacity:1;transform:none}',
  '%R .pvs__p.p21-ativo .p21-b{transform:translateY(-6px)}',
  '%R .pvs__p.p21-ativo .p21-b::before,%R .p21-b[aria-pressed=true]::before{opacity:1}',
  '%R .p21-b[aria-pressed=true]::before{box-shadow:inset 0 0 0 1.5px var(--p21-ac),inset 0 1px 0 #ffffff2e,0 26px 36px -26px var(--p21-sombra)}',
  '%R .pvs__p.p21-ativo .pvs__logo{transform:translate3d(calc(var(--p21-px,0)*5px),calc(var(--p21-py,0)*3px),0) scale(1.07)}',
  '%R:not([data-m=todos]) .pvs__p.p21-ativo .p21-halo{transform:translate3d(calc(var(--p21-px,0)*14px),calc(var(--p21-py,0)*10px),0)}',
  '%R .pvs__p.p21-ativo .pvs__meta,%R:not([data-m=todos]) .pvs__p.p21-on .pvs__meta{opacity:1}',

  /* entrada ao descer */
  '%R[data-e=antes]{opacity:0;transform:translateY(28px)}',
  '%R[data-e=antes] .p21-fio{transform:scaleX(0)}',
  '%R[data-e=antes] .p21-topo{opacity:0;transform:translateY(12px)}',
  '%R[data-e] .pvs__p:not(.p21-v){opacity:0;transform:translateY(26px)}',
  '%R[data-e] .pvs__p:not(.p21-v) .pvs__logo img{transform:translateY(104%)}',
  '%R[data-e] .pvs__p:not(.p21-v) .p21-et{opacity:0;transform:translateY(6px) scale(.9)}',

  /* ---------- quadro de classificações (Grupo INN) ---------- */
  '%Q{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:0;margin:14px 0 0;padding:0;border:0;list-style:none}',
  '%Q::before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:var(--noite,#0a1f4d);transform-origin:0 50%;transition:transform 1.1s cubic-bezier(.22,1,.36,1)}',
  '%Q[data-e=antes]::before{transform:scaleX(0)}',
  '%Q>li{position:relative;margin:0;padding:0;border:0;border-bottom:1px solid #0b15301c;font-size:1rem;font-weight:400;line-height:1.3;transition:opacity .6s var(--p21-d,0ms),transform .8s cubic-bezier(.22,1,.36,1) var(--p21-d,0ms)}',
  '%Q[data-e]>li:not(.p21-v){opacity:0;transform:translateY(16px)}',
  '%Q>li::before{content:"";position:absolute;top:4px;bottom:4px;left:-10px;right:-10px;width:auto;height:auto;border-radius:14px;background:#ffffffb3;box-shadow:0 14px 26px -20px #0b153047;opacity:0;transition:opacity .25s}',
  '@media(hover:hover) and (pointer:fine){%Q>li:hover::before{opacity:1}}',
  '%Q .p21q__in{position:relative;display:grid;grid-template-columns:3.5rem minmax(0,1fr) auto;align-items:center;column-gap:12px;min-height:62px;padding:9px 0;box-sizing:border-box}',
  '%Q .p21q__n{font:500 2.15rem/1 var(--f-display),Didot,serif;font-variant-numeric:lining-nums;letter-spacing:-.02em;color:var(--vermelho,#dc1c2e);white-space:nowrap}',
  '%Q .p21q__n i{font-style:normal;font-size:.82em}',
  '%Q .p21q__n sup{position:relative;top:.2em;margin-left:-1px;font-size:.4em;line-height:1;vertical-align:top;letter-spacing:.02em}',
  '%Q .p21q__d{font:500 .95rem/1.32 var(--f-texto),"Hanken Grotesk",sans-serif;color:var(--tinta,#0b1530);text-wrap:balance}',
  '%Q .p21q__q{justify-self:end;padding:8px 11px 7px;border-radius:999px;background:#ffffffb8;box-shadow:inset 0 0 0 1px #0b153014,0 8px 16px -12px #0b153059;font:600 .75rem/1 var(--f-texto),"Hanken Grotesk",sans-serif;letter-spacing:.03em;font-variant-numeric:lining-nums;color:var(--noite,#0a1f4d);white-space:nowrap}',
  '@media(min-width:900px){%Q .p21q__in{grid-template-columns:4rem minmax(0,1fr) auto;min-height:68px}%Q .p21q__n{font-size:2.5rem}}',
  '@media(min-width:1100px){%Q{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,3vw,48px);margin-top:0}}',
  /* linha estreita (telemóveis pequenos, colunas apertadas): a data desce para baixo da descrição */
  '@supports (container-type:inline-size){%Q>li{container:p21l/inline-size}@container p21l (max-width:339.98px){%Q .p21q__in{grid-template-columns:3.5rem minmax(0,1fr);row-gap:7px;padding:12px 0}%Q .p21q__n{grid-row:1/span 2}%Q .p21q__q{grid-column:2;justify-self:start}}}',
  /* Sobre entre 900 e 1099 px: o bloco ficava numa coluna de 260 px com a outra vazia ao lado; aqui o título já traz a linha de cima */
  '@media(min-width:900px) and (max-width:1099px){.provas .provas__grelha>div:has(>.certificados__lista.p21q[data-p21]){grid-column:1/-1}%Q{margin-top:0}%Q::before{content:none}}',

  /* Sobre entre 900 e 1099 px: o troféu grande da esquerda cresce com a altura da secção; com a vitrine mais alta passava por cima dela */
  '@media(min-width:900px) and (max-width:1099px){html body .provas .provas__foto.provas__foto::after{height:min(70%,780px)}}',

  '@media(prefers-reduced-motion:reduce){%R,%R *,%R *::before,%R *::after,%Q,%Q::before,%Q *,%Q *::before{transition:none!important;animation:none!important}}'
  ].join('\n').split('%R').join('.pvs.p21[data-p21]').split('%S').join('.provas .provas__grelha .pvs.p21[data-p21]').split('%Q').join('.provas .certificados__lista.p21q[data-p21]');

  function estilo(){if(D.getElementById('p21-css'))return;var s=D.createElement('style');s.id='p21-css';s.textContent=CSS;D.head.appendChild(s);}
  function el(t,c,h){var e=D.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
  function lista(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+T.e+a[a.length-1];}
  function igual(a,b){return a===b||(!!a&&!!b&&a.t===b.t&&a.v===b.v);}
  /* A cortina de carregamento (aa-transicao.js) tapa a página no arranque: as entradas só começam quando ela abre. */
  function tapada(){var a=window.aaT,c=a&&a.c;return !!(c&&c.isConnected&&!a.f)&&performance.now()-T0<8000;}
  function aoAbrir(f){
    if(!tapada()){f();return;}
    var feito=false,t;
    function vai(){if(feito)return;feito=true;clearInterval(t);window.removeEventListener('aa:destapar',vai);setTimeout(f,300);}
    window.addEventListener('aa:destapar',vai);
    t=setInterval(function(){if(!tapada())vai();},120);
  }
  function reactPassou(e){var k=Object.keys(e),i;for(i=0;i<k.length;i++)if(k[i].indexOf('__react')===0)return true;return false;}

  /* Mostra cada peça quando ela cruza o ecrã; as que chegam juntas entram em cascata. */
  function revela(itens,margem,passo,base,aoPrimeiro,aoFim){
    var falta=itens.length,prim=false,io;
    if(!IOk||rm()){itens.forEach(function(e){e.classList.add('p21-v');});if(aoPrimeiro)aoPrimeiro();if(aoFim)aoFim();return null;}
    io=new IntersectionObserver(function(es){
      var n=0;
      es.filter(function(x){return x.isIntersecting;}).sort(function(a,b){return itens.indexOf(a.target)-itens.indexOf(b.target);}).forEach(function(x){
        x.target.style.setProperty('--p21-d',(base+n++*passo)+'ms');x.target.classList.add('p21-v');io.unobserve(x.target);falta--;
      });
      if(n&&!prim){prim=true;if(aoPrimeiro)aoPrimeiro();}
      if(falta<=0){io.disconnect();if(aoFim)aoFim();}
    },{rootMargin:margem,threshold:0});
    itens.forEach(function(e){io.observe(e);});
    return io;
  }

  /* ---------- a vitrine ---------- */
  function vitrine(pv){
    var ul=pv.querySelector('.pvs__lista'),lis=ul?[].slice.call(ul.querySelectorAll(':scope > .pvs__p')):[];
    pv.setAttribute('data-p21','0');
    if(!lis.length)return;
    var P=[],porK={},anos=[];
    lis.forEach(function(li,i){
      var p={k:(li.className.match(/pvs__p--([a-z0-9-]+)/)||[])[1]||'p'+i,li:li,nome:txt(li.querySelector('.pvs__nome')),
        anos:txt(li.querySelector('.pvs__anos')).match(/\d{4}/g)||[],meta:txt(li.querySelector('.pvs__longa'))||txt(li.querySelector('.pvs__meta'))};
      p.anos.forEach(function(a){if(anos.indexOf(a)<0)anos.push(a);});
      P.push(p);porK[p.k]=p;
    });
    anos.sort();
    if(anos.length<2)return;
    estilo();
    var tema=pv.closest('.provas')?'rosa':'noite',chave='vitrine-'+tema;

    var luz=el('span','p21-luz','<i></i>'),orla=el('span','p21-orla','<i></i>'),fio=el('span','p21-fio'),topo=el('div','p21-topo'),regua=el('div','p21-regua'),leg=el('p','p21-legenda','<span></span>');
    [luz,orla,fio].forEach(function(e){e.setAttribute('aria-hidden','true');});
    regua.setAttribute('role','group');regua.setAttribute('aria-label',T.grupo);leg.setAttribute('aria-live','polite');
    regua.innerHTML='<span class="p21-trilho" aria-hidden="true"><i></i></span>'+anos.map(function(a){
      return '<button type="button" class="p21-ano" aria-pressed="false" data-a="'+a+'" aria-label="'+T.ano+a+'"><span class="p21-ano__no" aria-hidden="true"><i></i></span><span class="p21-ano__t">'+a+'</span></button>';
    }).join('');
    topo.appendChild(regua);topo.appendChild(leg);
    P.forEach(function(p){
      var b=el('button','p21-b'),h=el('span','p21-halo'),sa;
      b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('data-k',p.k);h.setAttribute('aria-hidden','true');b.appendChild(h);
      while(p.li.firstChild)b.appendChild(p.li.firstChild);
      p.li.appendChild(b);p.li.setAttribute('data-k',p.k);
      sa=b.querySelector('.pvs__anos');
      if(sa)sa.innerHTML=p.anos.map(function(a,j){return '<span class="p21-et" data-a="'+a+'" style="--p21-j:'+j+'">'+a+'</span>';}).join(' ');
      p.b=b;p.logo=b.querySelector('.pvs__logo');p.ets=[].slice.call(b.querySelectorAll('.p21-et'));
    });
    pv.insertBefore(topo,ul);pv.insertBefore(fio,topo);pv.insertBefore(orla,fio);pv.insertBefore(luz,orla);
    pv.style.setProperty('--p21-n',anos.length);
    pv.classList.add('p21');pv.setAttribute('data-t',tema);pv.setAttribute('data-p21','1');

    var botoes=[].slice.call(regua.querySelectorAll('.p21-ano')),legS=leg.firstChild,legH=null;
    var sel=null,prev=null,intro=-2,tm=[],ioE=null,ioT=null,tEsp=0,tPrim=0,querArrancar=false,arrancou=false;

    function legenda(m,v){
      var h,p;
      if(m==='ano')h='<b>'+esc(v)+':</b> '+esc(lista(P.filter(function(x){return x.anos.indexOf(v)>=0;}).map(function(x){return x.nome;})));
      else if(m==='premio'){p=porK[v];h='<b>'+esc(p.nome)+':</b> '+esc(lista(p.anos))+(p.meta?'. '+esc(p.meta):'');}
      else h=m==='espera'?'':esc(T.dica);
      if(h===legH)return;
      legS.innerHTML=h;
      if(legH!==null&&!rm()&&legS.animate)legS.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.22,1,.36,1)'});
      legH=h;
    }
    function pinta(){
      var a=prev||sel,m=a?a.t:intro>-2?'intro':'todos',ai=m==='ano'?anos.indexOf(a.v):m==='intro'?intro:-1,pk=m==='premio'?porK[a.v]:null;
      pv.setAttribute('data-m',m);
      P.forEach(function(p){
        var on=m==='ano'?p.anos.indexOf(a.v)>=0:m==='premio'?p===pk:m==='intro'&&p.anos.some(function(y){return anos.indexOf(y)<=ai;});
        p.li.classList.toggle('p21-on',on);
        p.li.classList.toggle('p21-ativo',p===pk);
        p.ets.forEach(function(e){e.classList.toggle('p21-on',p===pk||(ai>=0&&e.getAttribute('data-a')===anos[ai]));});
        p.b.setAttribute('aria-pressed',String(!!sel&&sel.t==='premio'&&sel.v===p.k));
      });
      botoes.forEach(function(b,i){
        b.classList.toggle('p21-on',pk?pk.anos.indexOf(anos[i])>=0:i===ai);
        b.classList.toggle('p21-feito',m==='todos'||(ai>=0&&i<=ai));
        b.setAttribute('aria-pressed',String(!!sel&&sel.t==='ano'&&sel.v===anos[i]));
      });
      pv.style.setProperty('--p21-prog',ai<0?(m==='intro'?0:1):ai/(anos.length-1));
      legenda(m==='intro'?(ai>=0?'ano':'espera'):m,m==='intro'?anos[ai]:a&&a.v);
    }

    /* percurso sozinho pelos anos, uma vez: os prémios acendem em acumulado */
    function passo(i){
      if(intro===-2)return;
      intro=i;pinta();
      if(rm())return;
      P.forEach(function(p){
        if(p.anos.indexOf(anos[i])>=0&&p.logo&&p.logo.animate)p.logo.animate([{transform:'scale(1)'},{transform:'scale(1.1)'},{transform:'scale(1)'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
      });
    }
    function arranca(){
      if(arrancou||intro===-2)return;
      arrancou=true;clearTimeout(tEsp);if(ioT){ioT.disconnect();ioT=null;}
      anos.forEach(function(a,i){tm.push(setTimeout(function(){passo(i);},i*PASSO));});
      tm.push(setTimeout(function(){fimIntro(true);},anos.length*PASSO+320));
    }
    function agenda(){var f=650-(performance.now()-tPrim);if(f>0)tm.push(setTimeout(arranca,f));else arranca();}
    function fimIntro(natural){
      if(intro===-2)return;
      intro=-2;tm.forEach(clearTimeout);tm=[];clearTimeout(tEsp);if(ioT){ioT.disconnect();ioT=null;}
      concluido[chave]=1;
      if(!natural){leg.setAttribute('aria-live','polite');return;}
      pinta();setTimeout(function(){leg.setAttribute('aria-live','polite');},600);
      if(sobre)aponta(D.elementFromPoint(mx,my),mx,my);
    }
    function limpa(){if(sel||prev){sel=null;prev=null;pinta();}}
    function escolhe(t,v){fimIntro();prev=null;sel=sel&&sel.t===t&&sel.v===v?null:{t:t,v:v};pinta();}

    pv.addEventListener('click',function(e){
      var a=e.target.closest('.p21-ano'),b=!a&&e.target.closest('.p21-b');
      if(a)escolhe('ano',a.getAttribute('data-a'));else if(b)escolhe('premio',b.getAttribute('data-k'));else limpa();
    });
    pv.addEventListener('keydown',function(e){
      var a=e.target.closest('.p21-ano'),i,j;
      if(e.key==='Escape'){limpa();return;}
      if(!a||!/^(Arrow(Left|Right)|Home|End)$/.test(e.key))return;
      i=botoes.indexOf(a);j=e.key==='Home'?0:e.key==='End'?botoes.length-1:i+(e.key==='ArrowRight'?1:-1);
      if(botoes[j]){e.preventDefault();botoes[j].focus();}
    });
    pv.addEventListener('focusin',function(e){
      var t=e.target,n=null;
      if(!t.matches||!t.matches(':focus-visible'))return;
      if(t.classList.contains('p21-ano'))n={t:'ano',v:t.getAttribute('data-a')};else if(t.classList.contains('p21-b'))n={t:'premio',v:t.getAttribute('data-k')};
      if(n){fimIntro();prev=n;pinta();}
    });
    pv.addEventListener('focusout',function(e){if(prev&&!pv.contains(e.relatedTarget)){prev=null;pinta();}});
    function fora(e){
      if(!pv.isConnected){D.removeEventListener('pointerdown',fora);return;}
      if(!pv.contains(e.target))limpa();
    }
    D.addEventListener('pointerdown',fora,{passive:true});

    /* rato: a luz segue o cursor; o prémio ou o ano debaixo dele acende */
    var raf=0,tx=0,ty=0,cx=0,cy=0,dentro=false,sobre=false,mx=0,my=0,ox=null,oy=0,alvo=null,ax=0,ay=0;
    function largaAlvo(){if(alvo){alvo.style.removeProperty('--p21-px');alvo.style.removeProperty('--p21-py');alvo=null;}}
    function luzPasso(){
      raf=0;cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;
      var x=cx.toFixed(1)+'px',y=cy.toFixed(1)+'px';
      luz.style.setProperty('--p21-x',x);luz.style.setProperty('--p21-y',y);orla.style.setProperty('--p21-x',x);orla.style.setProperty('--p21-y',y);
      if(alvo){alvo.style.setProperty('--p21-px',ax.toFixed(2));alvo.style.setProperty('--p21-py',ay.toFixed(2));}
      if(Math.abs(tx-cx)+Math.abs(ty-cy)>.5)raf=requestAnimationFrame(luzPasso);
    }
    function aponta(t,x,y){
      var a=t&&t.closest&&pv.contains(t)?t.closest('.p21-ano'):null,l=!a&&t&&t.closest&&pv.contains(t)?t.closest('.pvs__p'):null,n,r;
      if(l!==alvo)largaAlvo();
      if(l&&!rm()){r=l.getBoundingClientRect();alvo=l;ax=Math.max(-1,Math.min(1,((x-r.left)/r.width-.5)*2));ay=Math.max(-1,Math.min(1,((y-r.top)/r.height-.5)*2));if(!raf)raf=requestAnimationFrame(luzPasso);}
      n=a?{t:'ano',v:a.getAttribute('data-a')}:l?{t:'premio',v:l.getAttribute('data-k')}:null;
      if(igual(n,prev))return;
      if(n)fimIntro();else if(intro>-2)return;
      prev=n;pinta();
    }
    function rato(e){
      if(e.pointerType!=='mouse')return;
      var r;
      mx=e.clientX;my=e.clientY;sobre=true;
      if(!rm()){
        r=pv.getBoundingClientRect();tx=mx-r.left;ty=my-r.top;
        if(!dentro){dentro=true;cx=tx;cy=ty;pv.setAttribute('data-rato','1');}
        if(!raf)raf=requestAnimationFrame(luzPasso);
      }
      /* durante o percurso só um movimento a sério do rato o interrompe: quando a página desce por baixo do cursor parado,
         o browser avisa na mesma (pointerover), mas na posição de antes */
      if(intro>-2){
        if(ox===null){ox=gx===null?mx:gx;oy=gx===null?my:gy;}
        if(Math.abs(mx-ox)+Math.abs(my-oy)<8)return;
      }
      aponta(e.target,mx,my);
    }
    /* pointerover apanha o caso em que é a página que anda por baixo do cursor parado (roda do rato) */
    pv.addEventListener('pointermove',rato);pv.addEventListener('pointerover',rato);
    pv.addEventListener('pointerleave',function(e){
      if(e.pointerType!=='mouse')return;
      dentro=false;sobre=false;ox=null;largaAlvo();pv.removeAttribute('data-rato');
      if(prev){prev=null;pinta();}
    });

    /* entrada */
    function tudoVisto(){lis.forEach(function(li){li.classList.add('p21-v');});}
    if(rm()||!IOk||concluido[chave]){pv.setAttribute('data-e','fim');tudoVisto();pinta();return;}
    intro=-1;leg.setAttribute('aria-live','off');pv.setAttribute('data-e','antes');pinta();
    aoAbrir(function(){
      if(!pv.isConnected)return;
      ioE=new IntersectionObserver(function(es){
        if(!es.some(function(x){return x.isIntersecting;}))return;
        ioE.disconnect();
        pv.setAttribute('data-e','entra');
        revela(lis,'0px 0px -16% 0px',80,160,function(){
          tPrim=performance.now();
          if(intro===-2)return;
          tEsp=setTimeout(arranca,1500);
          if(querArrancar)agenda();
        },function(){setTimeout(function(){if(pv.isConnected)pv.setAttribute('data-e','fim');},1700);});
        ioT=new IntersectionObserver(function(es){
          if(!es.some(function(x){return x.isIntersecting;}))return;
          if(ioT){ioT.disconnect();ioT=null;}
          querArrancar=true;if(tPrim)agenda();
        },{rootMargin:'0px 0px -46% 0px',threshold:0});
        ioT.observe(lis[0]);
      },{rootMargin:'0px 0px -10% 0px',threshold:0});
      ioE.observe(pv);
    });
  }

  /* ---------- quadro de classificações ---------- */
  function quadro(ul){
    var lis=[].slice.call(ul.children).filter(function(e){return e.tagName==='LI';});
    ul.setAttribute('data-p21','0');
    if(!lis.length)return;
    var L=[];
    lis.forEach(function(li){
      var t=txt(li),m=t.match(/^(\d+)(\.[ºª°]|st|nd|rd|th)\s+(.+)$/),d,q='',c,y;
      if(!m)return;
      d=m[3];c=d.lastIndexOf(', ');
      if(c>0){q=d.slice(c+2);d=d.slice(0,c);}
      else if((y=d.match(/^(.*\S)\s+de\s+(\d{4})$/))){d=y[1];q=y[2];}
      L.push('<span class="p21-sr">'+esc(t)+'</span><span class="p21q__in" aria-hidden="true"><span class="p21q__n">'+m[1]+(m[2].charAt(0)==='.'?'<i>'+esc(m[2])+'</i>':'<sup>'+esc(m[2])+'</sup>')+'</span><span class="p21q__d">'+esc(d)+'</span>'+(q?'<span class="p21q__q">'+esc(q)+'</span>':'')+'</span>');
    });
    if(L.length!==lis.length)return;
    estilo();
    lis.forEach(function(li,i){li.innerHTML=L[i];});
    ul.classList.add('p21q');ul.setAttribute('data-p21','1');
    if(rm()||!IOk||concluido.quadro){ul.setAttribute('data-e','fim');lis.forEach(function(li){li.classList.add('p21-v');});return;}
    ul.setAttribute('data-e','antes');
    aoAbrir(function(){if(ul.isConnected)revela(lis,'0px 0px -10% 0px',70,120,function(){ul.setAttribute('data-e','entra');},function(){concluido.quadro=1;});});
  }

  function monta(){
    var l=D.querySelectorAll('.pvs:not([data-p21])'),i;
    for(i=0;i<l.length;i++){try{vitrine(l[i]);}catch(e){l[i].classList.remove('p21');l[i].removeAttribute('data-e');l[i].setAttribute('data-p21','0');}}
    l=D.querySelectorAll('.provas .certificados__lista:not([data-p21])');
    for(i=0;i<l.length;i++){
      /* esta lista é do React: só se mexe nela depois de o React a ter tomado (ou ao fim de 4 s, se ele não vier) */
      if(!reactPassou(l[i])&&performance.now()-T0<4000)continue;
      try{quadro(l[i]);}catch(e){l[i].classList.remove('p21q');l[i].removeAttribute('data-e');l[i].setAttribute('data-p21','0');}
    }
  }
  /* o MutationObserver corre logo a seguir a cada mudança, antes de o ecrã ser pintado: a fila antiga nunca chega a ver-se */
  var t=0,id=setInterval(function(){t++;monta();if(t>40)clearInterval(id);},300);
  if(window.MutationObserver)new MutationObserver(monta).observe(H,{childList:true,subtree:true});
  if(D.readyState!=='loading')monta();else D.addEventListener('DOMContentLoaded',monta);
})();
