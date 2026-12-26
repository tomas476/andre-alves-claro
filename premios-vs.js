/* Prémios em fila de logótipos (21/12/2026), pedido do André (referência VS Brothers):
   logótipo verdadeiro de cada prémio RE/MAX, o nome, os anos e a meta que bateu. Tudo à vista, sem deslizar. */
(function(){
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  var ORDEM=['balao','gold','cem','executive','presidente','golden','estrela'];
  var NOME={balao:'Balão de Prata',gold:'Gold',cem:'100% Club',executive:'Executive',presidente:'Presidente',golden:'Golden Club',estrela:'Estrela'};
  var META=en?{balao:'Over €250k billed in his career',gold:'Over €175k billed in one year',cem:'Over €100k billed in one year',executive:'Over €75k billed in one year',presidente:'Over €50k billed in one year',golden:'Over €40k billed in 3 months',estrela:'Over €35k billed in one year'}
            :{balao:'Mais de 250 mil € faturados na carreira',gold:'Mais de 175 mil € faturados num ano',cem:'Mais de 100 mil € faturados num ano',executive:'Mais de 75 mil € faturados num ano',presidente:'Mais de 50 mil € faturados num ano',golden:'Mais de 40 mil € faturados em 3 meses',estrela:'Mais de 35 mil € faturados num ano'};
  var CURTA=en?{balao:'€250k+ career',gold:'€175k+ a year',cem:'€100k+ a year',executive:'€75k+ a year',presidente:'€50k+ a year',golden:'€40k+ in 3 months',estrela:'€35k+ a year'}
            :{balao:'+250 mil € na carreira',gold:'+175 mil € num ano',cem:'+100 mil € num ano',executive:'+75 mil € num ano',presidente:'+50 mil € num ano',golden:'+40 mil € em 3 meses',estrela:'+35 mil € num ano'};
  function monta(){
    var e=document.querySelector('#premios .premios__escada')||document.querySelector('#premios .pv-1');
    if(!e||document.querySelector('#premios .pvs'))return;
    var anos={},src={};
    [].forEach.call(document.querySelectorAll('#premios .premios__escada>li.premio:not(.premio--proximo)'),function(li){
      var ano=((li.querySelector('.premio__ano')||{}).textContent||'').trim();
      [].forEach.call(li.querySelectorAll('.premio__nomes img'),function(im){
        var s=im.getAttribute('src')||'',k=(s.match(/premios\/([a-z-]+)\.svg/)||[])[1];
        if(!k||!NOME[k])return;(anos[k]=anos[k]||[]).push(ano);src[k]=s;
      });
    });
    var ks=ORDEM.filter(function(k){return anos[k];});
    if(!ks.length)return;
    var pv=document.createElement('div');pv.className='pvs';
    pv.innerHTML='<ul class="pvs__lista">'+ks.map(function(k){
      var s=src[k].replace('golden.svg','golden-limpo.svg');
      return '<li class="pvs__p pvs__p--'+k+'"><span class="pvs__logo"><img src="'+s+'" alt="" width="120" height="70" decoding="async"></span>'
        +'<b class="pvs__nome">'+NOME[k]+'</b><span class="pvs__anos">'+anos[k].join(' · ')+'</span><span class="pvs__meta"><span class="pvs__longa">'+META[k]+'</span><span class="pvs__curta">'+CURTA[k]+'</span></span></li>';
    }).join('')+'</ul>';
    e.replaceWith(pv);
    var d=document.querySelector('#premios .premios__deslize');if(d)d.remove();
  }
  var t=0,id=setInterval(function(){t++;monta();if(t>40)clearInterval(id);},250);
  if(document.readyState!=='loading')monta();else document.addEventListener('DOMContentLoaded',monta);
})();
