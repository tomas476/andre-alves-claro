/* Prémios: escada em miniatura (17/12/2026). Tudo à vista, sem deslizar para o lado; tocar num ano abre um cartão pequeno. */
(function(){
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  function monta(){
    var e=document.querySelector('#premios .premios__escada');
    if(!e||document.querySelector('#premios .pv-1'))return;
    var dados=[].map.call(e.querySelectorAll(':scope>li.premio'),function(li){
      return{ano:(li.querySelector('.premio__ano')||{}).textContent||'',
        g:li.classList.contains('premio--golden'),prox:li.classList.contains('premio--proximo'),
        p:[].map.call(li.querySelectorAll('.premio__nomes>li'),function(x){var im=x.querySelector('img');
          return{ic:im?im.getAttribute('src'):'',nome:(x.querySelector('b')||{}).textContent||'',val:(x.querySelector('span')||{}).textContent||''};})};
    });
    if(!dados.length)return;
    var IC=function(s){return '<img src="'+s+'" alt="" class="pv-ic" width="20" height="20" decoding="async">';};
    var esc=function(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
    var cls=function(a){return a.prox?'prox':a.g?'g':'';};
    var pv=document.createElement('div');pv.className='pv pv-1';
    pv.innerHTML='<div class="deg">'+dados.map(function(a,i){
      return '<button type="button" class="d '+cls(a)+'" data-a="'+i+'" style="--h:'+(14+i*13)+'px" aria-label="'+esc(a.ano+': '+a.p.map(function(p){return p.nome;}).join(', '))+'">'
        +'<span class="ano">'+esc(a.ano)+'</span><span class="ics">'+a.p.map(function(p){return IC(p.ic);}).join('')+'</span>'
        +'<span class="nms">'+a.p.map(function(p){return '<span class="nm">'+esc(p.nome)+'</span>';}).join('')+'</span><span class="bar"></span></button>';
    }).join('')+'</div><p class="toque">'+(en?'Tap a year to see the awards.':'Toque num ano para ver os prémios.')+'</p>';
    e.replaceWith(pv);
    var d=document.querySelector('#premios .premios__deslize');if(d)d.remove();
    function fecha(){var c=pv.querySelector('.pv-card');if(c)c.remove();}
    pv.addEventListener('click',function(ev){
      if(ev.target.closest('.pv-card .x')){fecha();return;}
      if(ev.target.closest('.pv-card'))return;
      var b=ev.target.closest('[data-a]');if(!b)return;
      var a=dados[+b.getAttribute('data-a')];fecha();
      var c=document.createElement('div');c.className='pv-card';c.setAttribute('role','dialog');c.setAttribute('aria-label',a.ano);
      c.innerHTML='<button type="button" class="x" aria-label="'+(en?'Close':'Fechar')+'">×</button><span class="ano">'+esc(a.ano)+'</span><div class="lst">'
        +a.p.map(function(p){return '<div class="aw">'+IC(p.ic)+'<div><span class="nm">'+esc(p.nome)+'</span><span class="vl">'+esc(p.val)+'</span></div></div>';}).join('')+'</div>';
      pv.appendChild(c);
    });
    document.addEventListener('click',function(ev){if(!ev.target.closest('#premios .pv-1'))fecha();});
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape')fecha();});
  }
  var t=0,id=setInterval(function(){t++;monta();if(t>40)clearInterval(id);},250);
  if(document.readyState!=='loading')monta();else document.addEventListener('DOMContentLoaded',monta);
})();
