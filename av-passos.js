/* Formulário de avaliação: o passo 1 passa a duas páginas (1. tipo de imóvel; 2. zona e tipologia). */
(function(){
var EN=(document.documentElement.lang||'').slice(0,2)==='en';
/* nome e consentimento repetem as frases do formulário (erroNome e erroConsentimento do dicionário do React) */
var T=EN?{tipo:'Change the property type',visita:'Change the visit',mudar:'change',seguir:'Continue',tel:'Enter a valid phone number, for example +351 912 345 678.',nome:'Please write your name.',consentimento:'I need your consent to reply.'}
 :{tipo:'Mudar o tipo de imóvel',visita:'Mudar a visita',mudar:'mudar',seguir:'Continuar',tel:'Escreva um número de telefone válido, por exemplo 912 345 678.',nome:'Escreva o seu nome.',consentimento:'Precisamos do seu consentimento para responder.'};
function liga(f){if(f.dataset.avp)return;f.dataset.avp=1;f.classList.add('av-a');
 var c=f.querySelector(':scope>.form-corpo');if(!c)return;var dois=c.querySelector('.form-corpo--2');if(!dois)return;
 var v=document.createElement('button');v.type='button';v.className='av-voltar';v.innerHTML='<span aria-hidden="true">←</span> <span class="av-voltar__t">'+T.tipo+'</span>';
 v.onclick=function(){f.classList.add('av-a');f.classList.remove('av-b')};c.insertBefore(v,dois);
 c.addEventListener('change',function(e){var t=e.target;if(!t||t.type!=='radio')return;var g=t.closest('fieldset');if(!g||g.parentElement!==c)return;
  var nome=(t.closest('label')||{}).textContent||'';v.querySelector('.av-voltar__t').textContent=nome.trim()+' · '+T.mudar;
  setTimeout(function(){f.classList.remove('av-a');f.classList.add('av-b');var r=f.getBoundingClientRect();if(r.top<0)scrollBy({top:r.top-90,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})},220)});
}
function liga3(f){var cs=f.querySelectorAll(':scope>.form-corpo');var c=cs[2];if(!c||c.dataset.avp)return;var dois=c.querySelector(':scope>.form-corpo--2');if(!dois)return;c.dataset.avp=1;c.classList.add("av-c3");f.classList.add("c-a");
 var seg=document.createElement('button');seg.type='button';seg.className='av-continuar';seg.innerHTML=T.seguir+' <span aria-hidden="true">→</span>';
 var v=document.createElement('button');v.type='button';v.className='av-voltar av-voltar--c';v.innerHTML='<span aria-hidden="true">←</span> <span class="av-voltar__t">'+T.visita+'</span>';
 c.insertBefore(v,c.firstChild);c.appendChild(seg);
 seg.onclick=function(){var r=c.querySelector('fieldset input:checked');v.querySelector('.av-voltar__t').textContent=(r?((r.closest('label')||{}).textContent||'').trim()+' · '+T.mudar:T.visita);f.classList.remove('c-a');f.classList.add('c-b');var x=dois.querySelector('input');x&&setTimeout(function(){x.focus({preventScroll:true})},360)};
 v.onclick=function(){f.classList.add('c-a');f.classList.remove('c-b')};
}
/* Telemóvel: valida antes do React, na fase de captura. Portugal: 9 dígitos a começar por 9, 2 ou 3, com ou sem +351 ou 00351. Outros países: + (ou 00) e 9 a 15 dígitos, porque o React recusa menos de 9. Não passam letras, um só dígito repetido nem números curtos. */
function telOk(v){var m=/^(\+|00)?(\d+)$/.exec(String(v==null?'':v).replace(/[\s().\-\u2010-\u2015\u200b-\u200f\u202a-\u202e\u2060]/g,''));if(!m)return false;
 var d=m[2],um=/^(\d)\1*$/;
 if(d.slice(0,3)==='351'&&(m[1]||d.length===12))d=d.slice(3);else if(m[1])return d.length>=9&&d.length<=15&&!um.test(d);
 return /^[923]\d{8}$/.test(d)&&!um.test(d)}
/* o erro usa a marcação que o formulário já tem: o p.erro apontado por aria-describedby e aria-invalid no campo */
function erroDe(x){var id=x.getAttribute('aria-describedby');return id&&x.form?x.form.querySelector('[id="'+id+'"]'):null}
function marca(x,t){var p=erroDe(x);x.setAttribute('aria-invalid','true');x.setAttribute('data-av-erro','1');if(p&&p.textContent!==t)p.innerHTML=t.replace(/\+?\d[\d ]*\d/,'<span style="white-space:nowrap">$&</span>')}
function limpa(x){var p=erroDe(x);x.removeAttribute('data-av-erro');x.removeAttribute('aria-invalid');if(p)p.textContent=''}
function trava(f){var x=f.querySelector('input[name="telefone"]');if(!x||telOk(x.value))return false;
 var n=f.querySelector('input[name="nome"]'),c=f.querySelector('input[name="consentimento"]'),foco=x;
 marca(x,T.tel);if(c&&!c.checked)marca(c,T.consentimento);if(n&&n.value.trim().length<2){marca(n,T.nome);foco=n}
 foco.focus();return true}
addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('form.form-av button[type="submit"]');if(b&&b.form&&trava(b.form))e.preventDefault()},true);
addEventListener('submit',function(e){var f=e.target;if(f&&f.matches&&f.matches('form.form-av')&&trava(f)){e.preventDefault();e.stopImmediatePropagation()}},true);
/* o erro do telemóvel só sai quando o número fica válido; os outros saem ao mexer no campo, como no React */
function solta(e){var x=e.target;if(x&&x.hasAttribute&&x.hasAttribute('data-av-erro')&&(x.name!=='telefone'||telOk(x.value)))limpa(x)}
addEventListener('input',solta,true);addEventListener('change',solta,true);
/* o cartão guarda a altura do formulário original, para o fundo da secção não mudar */
function mede(){document.querySelectorAll('form.form-av').forEach(function(f){if(innerWidth<700){f.style.minHeight='';return}var k=f.cloneNode(true);k.className='form-av';k.removeAttribute('id');k.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;min-height:0;width:'+f.getBoundingClientRect().width+'px';k.querySelectorAll('.av-voltar,.av-continuar').forEach(function(b){b.remove()});k.querySelectorAll('.form-av__garantia').forEach(function(g){g.style.display='flex'});k.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id')});f.parentNode.appendChild(k);var h=k.offsetHeight;k.remove();if(h>0&&f.dataset.avh!=h){f.dataset.avh=h;f.style.minHeight=h+'px'}})}
function lado(){var a=document.querySelector('#cena-vender+#avaliar>.contentor');if(!a||a.querySelector('.av-lado'))return;var d=document.createElement('div');d.className='av-lado';d.innerHTML=EN?'<p class="av-lado__rotulo">Selling?</p><h3 class="av-lado__t">Do you have a property <em>to sell?</em></h3><p class="av-lado__p">Tell me about your home. I will tell you what it is worth and how I would sell it.</p>':'<p class="av-lado__rotulo">Vender</p><h3 class="av-lado__t">Tem algum imóvel <em>para vender?</em></h3><p class="av-lado__p">Diga-me que casa tem. Eu digo-lhe quanto vale e como a vendia.</p>';a.insertBefore(d,a.firstChild)}
function corre(){lado();document.querySelectorAll('form.form-av').forEach(liga3);document.querySelectorAll('form.form-av').forEach(liga)}
/* se o React já hidratou o formulário quando este script chega (o carregador das páginas espera por isso), liga-se logo, para o formulário nunca se ver por dividir; se ainda não hidratou, fica para a repetição, como antes */
function hidratado(f){return !!f&&Object.keys(f).some(function(k){return k.lastIndexOf('__reactFiber',0)===0})}
if(hidratado(document.querySelector('form.form-av'))){corre();mede()}
var n=0,i=setInterval(function(){corre();if(++n>40){clearInterval(i);vigia()}},300);addEventListener('load',function(){corre();mede()});setTimeout(mede,600);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(mede,200)});
/* acabados os 12 s da repetição, um formulário novo que apareça («Avaliar outra casa», ou o React a refazer a página) volta a ser ligado */
var mt=0;function vigia(){if(!window.MutationObserver)return;new MutationObserver(function(){if(mt||!document.querySelector('form.form-av:not([data-avp])'))return;mt=setTimeout(function(){mt=0;corre();mede()},30)}).observe(document.documentElement,{childList:true,subtree:true})}
})();
