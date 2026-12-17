/* VENDE fica 1 segundo inteiro à vista antes de passar a VENDIDO (a troca corre no tempo, não no scroll). */
(function(){
function liga(w){if(w.dataset.t!=null)return;w.dataset.t='';w.style.setProperty('--t','0');var est=0,raf=0,tm=0;
 function corre(){var t0=performance.now();est=2;(function f(n){var t=Math.min(1,(n-t0)/750),e=1-Math.pow(1-t,2.2);w.style.setProperty('--t',e.toFixed(4));if(t<1)raf=requestAnimationFrame(f);else est=3})(t0)}
 function ve(){var p=parseFloat(getComputedStyle(w).getPropertyValue('--p'))||0;
  if(est===0&&p>=.3){est=1;tm=setTimeout(corre,1000)}
  else if(p<.08&&est){clearTimeout(tm);cancelAnimationFrame(raf);est=0;w.style.setProperty('--t','0')}}
 addEventListener('scroll',ve,{passive:true});setInterval(ve,250);ve()}
var n=0,i=setInterval(function(){document.querySelectorAll('.palavra').forEach(liga);if(++n>40)clearInterval(i)},300);
})();
