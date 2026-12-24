/* Simuladores (24/12/2026): os campos numéricos não aceitam o sinal de menos, nem ao escrever nem ao colar.
   Nenhum campo precisa de negativos (o próprio simulador já conta as taxas abaixo de 0 como 0), e um valor negativo
   dava resultados negativos (dinheiro no início, imposto do selo).
   Os campos são do React: a correção faz-se com o setter nativo. Dentro do próprio evento input, na fase de captura,
   o React ainda vai ler o valor já limpo; fora dele dispara-se um evento input para o estado acompanhar.
   A meio de uma composição do teclado (IME) não se mexe no valor, senão o teclado repete o que já escreveu:
   limpa-se quando a composição acaba.
   Os ouvintes ficam na janela, por isso sobrevivem a qualquer reconstrução da página pelo React. */
(function(){
  if(window.__simV24)return;window.__simV24=1;
  var CAMPOS='input[type="number"],input[inputmode="numeric" i],input[inputmode="decimal" i]';
  var MENOS=/[\-\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g,TEM=/[\-\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/;
  var poe=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
  function campo(el){return el&&el.nodeType===1&&el.matches(CAMPOS)&&el.closest('.sim')?el:null}
  function sem(t){return t.replace(MENOS,'')}
  function limpa(el,avisa){
    var v=el.value;
    if(!TEM.test(v))return;
    var a=null,b=null;
    try{a=el.selectionStart;b=el.selectionEnd}catch(e){}
    poe.call(el,sem(v));
    if(a!==null&&document.activeElement===el)try{el.setSelectionRange(sem(v.slice(0,a)).length,sem(v.slice(0,b)).length)}catch(e){}
    if(avisa)el.dispatchEvent(new Event('input',{bubbles:true}));
  }
  window.addEventListener('beforeinput',function(e){
    var d=e.data;
    if(campo(e.target)&&e.cancelable&&typeof d==='string'&&d&&!sem(d))e.preventDefault();
  },true);
  window.addEventListener('input',function(e){
    var el=campo(e.target);
    if(el&&!e.isComposing&&e.inputType!=='insertCompositionText')limpa(el,false);
  },true);
  ['compositionend','change','focusout'].forEach(function(t){
    window.addEventListener(t,function(e){var el=campo(e.target);if(el)limpa(el,true)},true);
  });
})();
