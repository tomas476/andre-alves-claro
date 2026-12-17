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
function mede(){document.querySelectorAll('form.form-av').forEach(function(f){var cl=f.className,bs=f.querySelectorAll('.av-voltar,.av-continuar');f.style.minHeight='';f.className='form-av';bs.forEach(function(b){b.style.display='none'});var h=f.offsetHeight;f.className=cl;bs.forEach(function(b){b.style.display=''});if(h>0&&innerWidth>=700)f.style.minHeight=h+'px'})}
function corre(){document.querySelectorAll('form.form-av').forEach(liga3);document.querySelectorAll('form.form-av').forEach(liga);mede()}
var n=0,i=setInterval(function(){corre();if(++n>40)clearInterval(i)},300);addEventListener('load',corre);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(mede,200)});
})();
