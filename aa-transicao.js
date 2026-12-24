/* Cortina de carregamento e transição entre páginas com o monograma AA (24/12/2026), pedido do Fábio.
   Precisa do bloco docs/transicao-head.html no <head> de cada página: é esse bloco que tapa a página antes da
   primeira pintura. Este ficheiro destapa quando a página está pronta, faz entrar a cortina ao tocar num link
   interno, deixa as páginas do menu prontas na cache e trata das fotos: carregam 2 ecrãs à frente e nunca
   aparecem como caixa vazia. */
(function (w, d) {
  'use strict'
  if (w.aaTjs) return
  w.aaTjs = 1

  var h = d.documentElement
  var A = w.aaT || (w.aaT = {})
  var bloco = !!(A.c && d.getElementById('aa-c-css'))
  if (!bloco) A.f = 2
  A.j = 1

  var DES = 1560, MAX = 3500, ASSENTA = 200, SAIDA = 140, FIM = 180, ABRE = 720, DESISTE = 5000
  var reduz = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches)
  var poupa = !!(navigator.connection && navigator.connection.saveData)
  var IO = w.IntersectionObserver
  var destapado = !!A.f
  var saindo = 0, tVolta = 0, tRede = 0, rel = 0, tDes = 0, tReact = 0, nScripts = 0, tScript = 0, tPaira = 0, anims = []
  var pedidas = {}
  var nav = w.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null
  var ini = Date.now()
  var carga = d.readyState === 'complete' ? ini : 0

  /* ---------- fotos ---------- */

  var MONO = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 66 44'%3E%3Cg fill='none' stroke='%23003da5' opacity='.13'%3E%3Cpath d='M3 41.5 17 2.5' stroke-width='1.7'/%3E%3Cpath d='M16.2 2.5 30.6 41.5' stroke-width='5'/%3E%3Cpath d='M35 41.5 49 2.5' stroke-width='1.7'/%3E%3Cpath d='M48.2 2.5 62.6 41.5' stroke-width='5'/%3E%3C/g%3E%3Crect x='7.5' y='26.4' width='51' height='3.4' fill='%23dc1c2e' opacity='.13'/%3E%3C/svg%3E\")"
  var folha = d.createElement('style')
  folha.id = 'aa-f-css'
  folha.textContent = 'img.aa-f0{background:var(--palido,#edf1f8) ' + MONO + ' 50%/clamp(34px,22%,80px) auto no-repeat;color:transparent}'
  d.head.appendChild(folha)

  var vistos = new WeakSet(), descod = new WeakSet(), aDescod = new WeakSet()
  var porVer = new Set(), ecra = new Set(), cart = {}
  var ioEcra = null, ioFrente = null, agendado = 0

  /* Só as fotos opacas levam fundo: os recortes (.png) e os ícones (.svg) ficariam com uma caixa atrás. */
  function foto(i) { return /\/(imoveis|reels)\/|\/fotos\/(outdoor|painel|reel|certificados)-|\.jpe?g([?#]|$)/i.test(i.getAttribute('src') || '') }
  function adianta(i) { if (i && i.loading === 'lazy') i.loading = 'eager' }
  function seguinte(i) {
    var e = i.parentNode && i.parentNode.tagName === 'PICTURE' ? i.parentNode : i, s = e.nextElementSibling
    return !s ? null : s.tagName === 'IMG' ? s : s.tagName === 'PICTURE' ? s.querySelector('img') : null
  }
  function perto(i) {
    var r = i.getBoundingClientRect(), a = w.innerHeight
    return r.width > 0 && r.bottom > -a / 2 && r.top < a * 1.5
  }
  function carregou(e) {
    var i = e.currentTarget
    i.classList.remove('aa-f0')
    if (!destapado) { if (ecra.has(i)) descodifica(i); ja() }
    if (destapado && !reduz && i.animate && perto(i)) i.animate([{ opacity: 0 }, { opacity: getComputedStyle(i).opacity }], { duration: 300, easing: 'cubic-bezier(.2,0,0,1)' })
  }
  function regista(i) {
    if (vistos.has(i)) return
    vistos.add(i)
    if (ioEcra) { porVer.add(i); ioEcra.observe(i) }
    if (ioFrente) ioFrente.observe(i)
    if (i.complete) return
    if (foto(i)) i.classList.add('aa-f0')
    i.addEventListener('load', carregou, { once: true })
  }
  function varre() {
    agendado = 0
    for (var l = d.images, n = 0; n < l.length; n++) regista(l[n])
  }
  /* A fila de fotos de cada cartão só mostra uma: a seguinte fica pronta antes de a pessoa deslizar. */
  function frente() {
    if (ioFrente || !IO || poupa) return
    ioFrente = new IO(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { adianta(e.target); adianta(seguinte(e.target)) } })
    }, { rootMargin: '200% 0px' })
    for (var l = d.images, n = 0; n < l.length; n++) ioFrente.observe(l[n])
  }

  /* Com a página à vista, as fotos que faltam mais abaixo carregam por ordem, duas de cada vez, antes de a pessoa lá
     chegar. Só as que se veem ao descer: as fotos seguintes de cada cartão ficam para quando o cartão estiver perto. */
  function resto() {
    var lig = navigator.connection, fila = [], emCurso = 0, l = d.images, n, r, x
    if (poupa || (lig && /(^|-)2g$/.test(lig.effectiveType || ''))) return
    for (n = 0; n < l.length; n++) {
      if (l[n].loading !== 'lazy' || l[n].complete) continue
      r = l[n].getBoundingClientRect()
      x = r.left + r.width / 2
      if (r.width > 0 && x > 0 && x < w.innerWidth) fila.push({ i: l[n], y: r.top })
    }
    fila.sort(function (a, b) { return a.y - b.y })
    function pede(i) {
      if (!i.isConnected || i.loading !== 'lazy' || i.complete) return
      var feito = 0, f = function () { if (!feito) { feito = 1; emCurso--; segue() } }
      emCurso++
      i.addEventListener('load', f, { once: true })
      i.addEventListener('error', f, { once: true })
      setTimeout(f, 8000)
      i.loading = 'eager'
    }
    function segue() { while (emCurso < 2 && fila.length) pede(fila.shift().i) }
    segue()
  }

  if (bloco && !A.f && IO) {
    ioEcra = new IO(function (es) {
      es.forEach(function (e) {
        porVer.delete(e.target)
        if (!e.isIntersecting) return ecra.delete(e.target)
        ecra.add(e.target)
        if (!poupa) adianta(e.target)
        descodifica(e.target)
      })
      ja()
    })
  } else frente()
  varre()
  /* Os scripts da casa entram depois de o React hidratar e montam secções: até acabarem, a página não está pronta. */
  function script(s) {
    if (s.aaT || !s.src || s.src.indexOf(location.origin) !== 0) return
    s.aaT = 1
    nScripts++
    var f = function () { if (s.aaT === 1) { s.aaT = 2; nScripts--; tScript = Date.now() } }
    s.addEventListener('load', f)
    s.addEventListener('error', f)
    setTimeout(f, 2500)
  }
  new MutationObserver(function (ms) {
    if (!agendado) agendado = setTimeout(varre, 60)
    if (destapado) return
    for (var n = 0; n < ms.length; n++) for (var l = ms[n].addedNodes, m = 0; m < l.length; m++) if (l[m].tagName === 'SCRIPT') script(l[m])
  }).observe(h, { childList: true, subtree: true })

  /* A descodificação pede-se logo que a foto do primeiro ecrã chega, e cada resposta (fotos vistas, foto carregada,
     foto descodificada, letras prontas) volta a perguntar se já se pode abrir: não se espera pelo relógio. */
  function ja() { if (rel) tique() }
  function descodifica(i) {
    if (aDescod.has(i) || !i.complete || !i.naturalWidth) return
    aDescod.add(i)
    var f = function () { descod.add(i); ja() }
    if (i.decode) i.decode().then(f, f); else f()
  }
  function imagens() {
    var ok = true
    porVer.forEach(function (i) { if (i.isConnected) ok = false; else porVer.delete(i) })
    if (!ok) return false
    ecra.forEach(function (i) {
      if (!i.isConnected) return ecra.delete(i)
      if (!i.complete) { ok = false; return }
      if (!i.naturalWidth || descod.has(i)) return
      ok = false
      descodifica(i)
    })
    return ok
  }
  function cartazes() {
    var v = d.querySelectorAll('video[poster]'), ok = true
    for (var n = 0; n < v.length; n++) {
      var r = v[n].getBoundingClientRect(), u = v[n].poster
      if (!u || !r.width || r.bottom <= 0 || r.top >= w.innerHeight || r.right <= 0 || r.left >= w.innerWidth) continue
      if (!cart[u]) cartaz(u)
      if (cart[u] !== 2) ok = false
    }
    return ok
  }
  function cartaz(u) {
    var im = new Image(), f = function () { cart[u] = 2; ja() }
    cart[u] = 1
    im.onload = function () { if (im.decode) im.decode().then(f, f); else f() }
    im.onerror = f
    im.src = u
  }

  /* ---------- destapar ---------- */

  /* O React refaz a página inteira depois do erro #418 e as fotos voltam a nascer: enquanto não acabar, não se destapa. */
  function react(agora) {
    var b = d.body, k = b ? Object.keys(b) : []
    for (var n = 0; n < k.length; n++) if (k[n].indexOf('__react') === 0) return true
    return !!carga && agora - carga > 600
  }
  /* Quem está no cimo da página vê só o primeiro ecrã. Esse ecrã já vem feito no HTML e não muda quando o React
     hidrata (medido página a página, com e sem JavaScript): não se espera pela hidratação nem pelos scripts da
     casa. Quem chega por uma âncora, volta atrás ou recarrega a meio da página pode cair numa secção que um script
     monta, e espera por tudo. Uma página cujo primeiro ecrã depende de um script diz em aaE o seletor que tem de
     existir. */
  function cimo() {
    return (!nav || nav.type === 'navigate') && location.hash.length < 2 && (w.pageYOffset || 0) < 2
  }
  function pronto(agora) {
    if (d.readyState === 'loading' || (d.fonts && d.fonts.status === 'loading')) return false
    if (w.aaE && !d.querySelector(w.aaE)) return false
    if (!cimo()) {
      if (!tReact || agora - tReact < 60 || (A.r && agora - A.r < ASSENTA)) return false
      if ((w.aaL && !w.aaL.f) || nScripts > 0 || (tScript && agora - tScript < 60)) return false
    }
    varre()
    return imagens() && cartazes()
  }
  /* Quem entra no site ou recarrega a página vê o logótipo construir-se: os quatro traços, a barra e o nome, letra a
     letra (A.n, decidido no bloco do head). Entre páginas o desenho corre na página de onde se sai, que está parada:
     na página nova, que ainda se está a montar, o monograma nasce inteiro e nada mexe até abrir.
     O desenho corre no compositor e pode arrancar depois da primeira pintura: pergunta-se às animações, não ao
     relógio. A animação da própria cortina (a rede de segurança dos 6 s) não conta. */
  function desenhado(agora) {
    if (!A.n || reduz) return true
    if (tDes) return agora - tDes >= 40
    var l = A.c.getAnimations ? A.c.getAnimations({ subtree: true }) : [], ha = 0, n
    for (n = 0; n < l.length; n++) {
      if (!l[n].effect || l[n].effect.target === A.c) continue
      ha = 1
      if (l[n].playState !== 'finished') return false
    }
    if (!ha && agora - A.p < DES + 60) return false
    tDes = agora
    return false
  }
  function para() { clearInterval(rel); rel = 0 }
  function tique() {
    if (A.f) return para()
    var agora = Date.now()
    if (!A.p) {
      if ((d.hidden && d.readyState === 'complete') || agora - ini > 12000) destapa(1)
      return
    }
    if (!tReact && react(agora)) tReact = agora
    /* A página avalia-se em todos os tiques, também durante o desenho da primeira visita: é essa avaliação que
       manda descodificar as fotos, e assim já estão prontas quando o desenho acaba. */
    var el = agora - A.p, p = pronto(agora), des = d.hidden || desenhado(agora)
    if (el >= MAX || (p && des && el >= (reduz ? 0 : A.m || 0))) destapa(d.hidden)
  }
  function anima(e, quadros, ms, curva) {
    var a = e.animate(quadros, { duration: ms, easing: curva, fill: 'forwards' })
    anims.push(a)
    return a
  }
  function rede(f, ms) { clearTimeout(tRede); tRede = setTimeout(f, ms) }
  function limpa() {
    var c = A.c
    clearTimeout(tRede)
    if (c.parentNode) c.parentNode.removeChild(c)
    anims.forEach(function (a) { try { a.cancel() } catch (x) {} })
    anims = []
    h.classList.remove('aa-c')
  }
  function fim() {
    if (A.f === 2 || saindo) return
    A.f = 2
    A.e = Date.now()
    limpa()
    frente()
    setTimeout(resto, 900)
    setTimeout(aquece, 1500)
  }
  /* As secções que os scripts da casa montam empurram a página: quem chegou por uma âncora volta a parar nela. */
  function ancora() {
    var n = w.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null, e
    if (location.hash.length < 2 || (n && n.type !== 'navigate')) return
    try { e = d.getElementById(decodeURIComponent(location.hash.slice(1))) } catch (x) {}
    if (e) e.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
  /* Abrir corre no compositor e não depende do que a página ainda está a fazer. Depois da entrada, o logótipo
     sai e o papel sobe como uma folha (classe a, 720 ms). Entre páginas é uma só animação de opacidade de 180 ms.
     As fotos de baixo só começam a carregar depois (fim), para não disputarem estes instantes. */
  function destapa(seco) {
    if (A.f) return
    ancora()
    A.f = 1
    A.s = Date.now()
    para()
    destapado = 1
    if (ioEcra) { ioEcra.disconnect(); ioEcra = null }
    porVer.clear()
    ecra.clear()
    var c = A.c, vivo = !seco && c.isConnected && c.animate
    if (vivo && A.n && !reduz) {
      c.classList.add('s', 'a')
      rede(fim, ABRE + 30)
    } else if (vivo) {
      c.classList.add('s')
      anima(c, [{ opacity: 1 }, { opacity: 0 }], reduz ? 140 : FIM, 'cubic-bezier(.4,0,.2,1)').onfinish = fim
      rede(fim, FIM + 400)
    }
    try { w.dispatchEvent(new Event('aa:destapar')) } catch (x) {}
    if (!vivo) fim()
  }

  if (bloco && !A.f) {
    rel = setInterval(tique, 25)
    w.addEventListener('load', function () { carga = Date.now() })
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(ja, ja)
  }

  /* ---------- saída ---------- */

  function guarda(t) { try { sessionStorage.aaT = t } catch (x) {} }
  function segue(url, ms) {
    setTimeout(function () { location.assign(url) }, ms)
    clearTimeout(tVolta)
    tVolta = setTimeout(desiste, DESISTE)
  }
  function desiste() {
    var c = A.c
    saindo = 0
    A.f = 1
    if (!c.isConnected || !c.animate) return fim()
    c.classList.add('s')
    anima(c, [{ opacity: 1 }, { opacity: 0 }], 300, 'ease').onfinish = fim
    rede(fim, 700)
  }
  /* Ao tocar num link do site, a cortina entra em 120 ms e o monograma desenha-se em 135 ms, aqui, na página que
     está parada. A página nova pede-se aos 140 ms: quando chega, o desenho já acabou e ela nasce com o mesmo
     monograma inteiro, sem salto. O HTML da página nova já está na cache (menu) ou vem a caminho desde o toque. */
  function vai(url) {
    var c = A.c
    saindo = 1
    para()
    guarda(Date.now())
    if (!A.f && c.isConnected) return segue(url, 0)
    clearTimeout(tRede)
    anims.forEach(function (a) { try { a.cancel() } catch (x) {} })
    anims = []
    A.f = 0
    A.r = 0
    c.className = 'e'
    c.style.cssText = '--k:.17;--d:0s'
    h.classList.add('aa-c')
    h.appendChild(c)
    segue(url, reduz ? 90 : SAIDA)
  }
  /* Devolve o endereço se o link leva a outra página deste site, na mesma janela. */
  function interno(a) {
    if (!a || a.hasAttribute('download')) return null
    var alvo = a.getAttribute('target'), u
    if (alvo && alvo.toLowerCase() !== '_self') return null
    try { u = new URL(a.getAttribute('href'), d.baseURI) } catch (x) { return null }
    if (!/^https?:$/.test(u.protocol) || u.origin !== location.origin) return null
    if (u.pathname === location.pathname && u.search === location.search) return null
    if (/\.(?!html?$)[a-z0-9]{2,5}$/i.test(u.pathname)) return null
    return u
  }
  function alvoDe(e) { return e.target && e.target.closest ? interno(e.target.closest('a[href]')) : null }
  /* O HTML da página seguinte pede-se quando o dedo toca no link (ou o rato pára em cima dele), antes do clique. */
  function adiantaPagina(u) {
    var k = u.origin + u.pathname + u.search, l
    if (poupa || pedidas[k]) return
    pedidas[k] = 1
    try {
      l = d.createElement('link')
      if (l.relList && l.relList.supports && l.relList.supports('prefetch')) {
        l.rel = 'prefetch'
        l.href = k
        d.head.appendChild(l)
      } else if (w.fetch) fetch(k, { credentials: 'same-origin' }).catch(function () {})
    } catch (x) {}
  }
  /* Com a página à vista, as páginas do menu ficam prontas na cache do navegador, uma de cada vez e com prioridade
     baixa: o HTML e as fotos do primeiro ecrã (as que o HTML não marca como lazy), escolhidas pelo navegador com o
     mesmo srcset. Ao tocar no menu, a página nova já não espera pela rede. Não corre com poupança de dados nem em
     2G; em 3G fica-se pelo HTML. Vale 9 minutos por separador (a cache do GitHub Pages dura 10). */
  var retem = []
  function copia(de, para, nomes) {
    nomes.forEach(function (a) { var v = de.getAttribute(a); if (v) para.setAttribute(a, v) })
  }
  function fotoDe(m) {
    var i0 = m.tagName === 'IMG' ? m : m.querySelector('img'), p = null, i, l, n, s
    if (!i0) return
    i = new Image()
    i.decoding = 'async'
    i.setAttribute('fetchpriority', 'low')
    if (m.tagName === 'PICTURE') {
      p = d.createElement('picture')
      for (l = m.querySelectorAll('source'), n = 0; n < l.length; n++) {
        s = d.createElement('source')
        copia(l[n], s, ['media', 'type', 'sizes', 'srcset'])
        p.appendChild(s)
      }
      p.appendChild(i)
    }
    copia(i0, i, ['sizes', 'srcset', 'src'])
    retem.push(p || i)
  }
  function fotosDe(t) {
    var re = /<img\b[^>]*>/gi, molde = d.createElement('template'), n = 0, m, a, b
    while (n < 4 && (m = re.exec(t))) {
      if (/\sloading=["']?lazy/i.test(m[0])) continue
      a = t.lastIndexOf('<picture', m.index)
      b = a < 0 ? -1 : t.indexOf('</picture>', a)
      molde.innerHTML = b > m.index ? t.slice(a, b + 10) : m[0]
      if (molde.content.firstElementChild) { fotoDe(molde.content.firstElementChild); n++ }
    }
  }
  function aquece() {
    var lig = navigator.connection, tipo = (lig && lig.effectiveType) || '', fila = [], postas = {}, t = 0
    var chave = /\/en\//.test(location.pathname) ? 'aaQe' : 'aaQ', l, n, u, k
    if (saindo || poupa || !w.fetch || /(^|-)2g$/.test(tipo)) return
    try { t = Number(sessionStorage[chave]) || 0 } catch (x) {}
    if (Date.now() >= t && Date.now() - t < 54e4) return
    for (l = d.querySelectorAll('nav a[href]:not([hreflang]),#menu a[href]:not([hreflang])'), n = 0; n < l.length && fila.length < 5; n++) {
      u = interno(l[n])
      k = u && u.origin + u.pathname + u.search
      if (!k || postas[k]) continue
      postas[k] = 1
      fila.push(k)
    }
    ;(function passo() {
      var k = fila.shift()
      if (saindo) return
      if (!k) { try { sessionStorage[chave] = Date.now() } catch (x) {} return }
      pedidas[k] = 1
      fetch(k, { credentials: 'same-origin', priority: 'low' })
        .then(function (r) { return r.ok ? r.text() : '' })
        .then(function (t) { if (t && tipo !== '3g') fotosDe(t) })
        .catch(function () {})
        .then(function () { setTimeout(passo, 150) })
    })()
  }
  /* Na fase de bolha e na window, depois dos handlers da página: um link que outro script já tratou
     (preventDefault) não navega, e aqui também não. */
  function clique(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    var u = alvoDe(e)
    if (!u) return
    e.preventDefault()
    if (saindo) return
    adiantaPagina(u)
    vai(u.href)
  }
  if (bloco) {
    w.addEventListener('click', clique)
    w.addEventListener('pointerdown', function (e) { var u = alvoDe(e); if (u) adiantaPagina(u) }, { passive: true })
    w.addEventListener('mouseover', function (e) {
      var u = alvoDe(e)
      clearTimeout(tPaira)
      if (u) tPaira = setTimeout(function () { adiantaPagina(u) }, 80)
    }, { passive: true })
  }

  w.addEventListener('pageshow', function (e) {
    if (!e.persisted) return
    clearTimeout(tVolta)
    saindo = 0
    para()
    destapado = 1
    if (ioEcra) { ioEcra.disconnect(); ioEcra = null }
    if (bloco) { A.f = 2; limpa() }
    frente()
  })
})(window, document)
