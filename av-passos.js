/* Formulário de avaliação: o passo 1 passa a duas páginas (1. tipo de imóvel; 2. zona e tipologia). */
(function(){
function liga(f){if(f.dataset.avp)return;f.dataset.avp=1;f.classList.add('av-a');
 var c=f.querySelector(':scope>.form-corpo');if(!c)return;var dois=c.querySelector('.form-corpo--2');if(!dois)return;
 var v=document.createElement('button');v.type='button';v.className='av-voltar';v.innerHTML='<span aria-hidden="true">←</span> <span class="av-voltar__t">Mudar o tipo de imóvel</span>';
 v.onclick=function(){f.classList.add('av-a');f.classList.remove('av-b')};c.insertBefore(v,dois);
 c.addEventListener('change',function(e){var t=e.target;if(!t||t.type!=='radio')return;var g=t.closest('fieldset');if(!g||g.parentElement!==c)return;
  var nome=(t.closest('label')||{}).textContent||'';v.querySelector('.av-voltar__t').textContent=nome.trim()+' · mudar';
  setTimeout(function(){f.classList.remove('av-a');f.classList.add('av-b');var r=f.getBoundingClientRect();if(r.top<0)scrollBy({top:r.top-90,behavior:'smooth'})},220)});
}
function liga3(f){var cs=f.querySelectorAll(':scope>.form-corpo');var c=cs[2];if(!c||c.dataset.avp)return;var dois=c.querySelector(':scope>.form-corpo--2');if(!dois)return;c.dataset.avp=1;c.classList.add("av-c3");f.classList.add("c-a");
 var seg=document.createElement('button');seg.type='button';seg.className='av-continuar';seg.innerHTML='Continuar <span aria-hidden="true">→</span>';
 var v=document.createElement('button');v.type='button';v.className='av-voltar av-voltar--c';v.innerHTML='<span aria-hidden="true">←</span> <span class="av-voltar__t">Mudar a visita</span>';
 c.insertBefore(v,c.firstChild);c.appendChild(seg);
 seg.onclick=function(){var r=c.querySelector('fieldset input:checked');v.querySelector('.av-voltar__t').textContent=(r?((r.closest('label')||{}).textContent||'').trim()+' · mudar':'Mudar a visita');f.classList.remove('c-a');f.classList.add('c-b');var x=dois.querySelector('input');x&&setTimeout(function(){x.focus({preventScroll:true})},360)};
 v.onclick=function(){f.classList.add('c-a');f.classList.remove('c-b')};
}
/* o cartão guarda a altura do formulário original, para o fundo da secção não mudar */
function mede(){document.querySelectorAll('form.form-av').forEach(function(f){if(innerWidth<700){f.style.minHeight='';return}var k=f.cloneNode(true);k.className='form-av';k.removeAttribute('id');k.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;min-height:0;width:'+f.getBoundingClientRect().width+'px';k.querySelectorAll('.av-voltar,.av-continuar').forEach(function(b){b.remove()});k.querySelectorAll('.form-av__garantia').forEach(function(g){g.style.display='flex'});k.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id')});f.parentNode.appendChild(k);var h=k.offsetHeight;k.remove();if(h>0&&f.dataset.avh!=h){f.dataset.avh=h;f.style.minHeight=h+'px'}})}
function lado(){var a=document.querySelector('#cena-vender+#avaliar>.contentor');if(!a||a.querySelector('.av-lado'))return;var en=(document.documentElement.lang||'').slice(0,2)==='en';var d=document.createElement('div');d.className='av-lado';d.innerHTML=en?'<p class="av-lado__rotulo">Selling?</p><h3 class="av-lado__t">Do you have a property <em>to sell?</em></h3><p class="av-lado__p">Tell me about your home. I will tell you what it is worth and how I would sell it.</p>':'<p class="av-lado__rotulo">Vender</p><h3 class="av-lado__t">Tem algum imóvel <em>para vender?</em></h3><p class="av-lado__p">Diga-me que casa tem. Eu digo-lhe quanto vale e como a vendia.</p>';a.insertBefore(d,a.firstChild)}
function corre(){lado();document.querySelectorAll('form.form-av').forEach(liga3);document.querySelectorAll('form.form-av').forEach(liga)}
var n=0,i=setInterval(function(){corre();if(++n>40)clearInterval(i)},300);addEventListener('load',function(){corre();mede()});setTimeout(mede,600);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(mede,200)});
})();
