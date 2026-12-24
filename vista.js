// Imóveis: botão de vista (fotos grandes / lista) e, sem resultados, botão de WhatsApp por baixo da mensagem.
// Monta logo que o React hidrata os filtros (ou 400 ms depois do load) e volta a montar se o React refizer a página (observador + repetição de 300 em 300 ms durante 12 s).
(function(){var K='aa-vista',d=document.documentElement,en=/^en/i.test(d.lang||'')||/\/en\//.test(location.pathname),guardada=null;
try{guardada=localStorage.getItem(K)}catch(e){}
d.dataset.vista=guardada=='lista'?'lista':'grelha';
var T=en?{grupo:'View type',grelha:'Large photos',lista:'As a list',g:'Photos',l:'List',zap:'Message me on WhatsApp',msg:'Hello André, I am looking for a property I could not find on your website.'}
:{grupo:'Tipo de vista',grelha:'Fotos grandes',lista:'Em lista',g:'Fotos',l:'Lista',zap:'Falar comigo no WhatsApp',msg:'Olá André, procuro um imóvel que não encontrei no seu site.'};
var WA='<svg viewBox="0 0 24 24" class="wa-ico" aria-hidden="true" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.22 8.23Zm4.51-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z"></path></svg>';
function ic(t){return t=='grelha'?'<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="7" height="7" rx="1.5"/><rect x="11" y="2" width="7" height="7" rx="1.5"/><rect x="2" y="11" width="7" height="7" rx="1.5"/><rect x="11" y="11" width="7" height="7" rx="1.5"/></svg>':'<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="3" width="5" height="4" rx="1"/><rect x="9" y="4" width="9" height="2" rx="1"/><rect x="2" y="13" width="5" height="4" rx="1"/><rect x="9" y="14" width="9" height="2" rx="1"/></svg>'}
function vista(f){if(f.querySelector('.vista'))return;
var g=document.createElement('div');g.className='vista';g.setAttribute('role','group');g.setAttribute('aria-label',T.grupo);
[['grelha',T.grelha,T.g],['lista',T.lista,T.l]].forEach(function(o){var b=document.createElement('button');b.type='button';b.dataset.v=o[0];b.innerHTML=ic(o[0])+'<span>'+o[2]+'</span>';b.setAttribute('aria-label',o[1]);b.setAttribute('aria-pressed',d.dataset.vista==o[0]);
b.onclick=function(){d.dataset.vista=o[0];try{localStorage.setItem(K,o[0])}catch(e){}g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v==o[0])})};g.appendChild(b)});
f.appendChild(g)}
// O React mostra <p class="vazio"> no lugar da lista quando os filtros não dão nenhum imóvel. O botão vai dentro dele: sai com ele.
function zap(){var p=document.querySelector('.carteira__filtros~p.vazio');if(!p||p.querySelector('.vazio__zap'))return;
var a=document.createElement('a');a.className='btn btn--azul vazio__zap';a.href='https://wa.me/351916848943?text='+encodeURIComponent(T.msg);a.target='_blank';a.rel='noopener';a.setAttribute('data-cta','imoveis-vazio-whatsapp');a.innerHTML=WA+' '+T.zap;p.appendChild(a)}
function garante(){var f=document.querySelector('.carteira__filtros');if(!f)return;vista(f);zap()}
function arranca(){var espera=0,n=0;garante();
if(window.MutationObserver)new MutationObserver(function(){if(espera)return;espera=1;requestAnimationFrame(function(){espera=0;garante()})}).observe(document.body,{childList:true,subtree:true});
var t=setInterval(function(){garante();if(++n>=40)clearInterval(t)},300)}
var partiu=0;function parte(){if(!partiu){partiu=1;arranca()}}
function hidratado(){var f=document.querySelector('.carteira__filtros');return !!f&&Object.keys(f).some(function(k){return k.lastIndexOf('__reactFiber',0)===0})}
(function espera(){if(partiu)return;if(hidratado())setTimeout(parte,60);else setTimeout(espera,30)})();
if(document.readyState=='complete')setTimeout(parte,400);else addEventListener('load',function(){setTimeout(parte,400)})})();
