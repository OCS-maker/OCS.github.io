/* ==========================================================================
   OCS · PANTALLA DE CARGA / TRANSICIÓN BINARIA  (loader.js)
   --------------------------------------------------------------------------
   1. Se muestra al abrir una página del sitio.
   2. Se muestra al ir a otra página del sitio (.html).
   3. app.js la usa al cambiar de pestaña: OCSLoader.transicion(función).

   Para usarla en otra página, pon esto en el <head>:
       <link rel="stylesheet" href="assets/css/loader.css">
       <script src="assets/js/loader.js"></script>
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var CONFIG = {
    primeraVisitaMs: 750,   // lo que dura la primera vez que alguien entra
    entrePaginasMs: 320,    // lo que dura al llegar a otra página del sitio
    entrePestanasMs: 520,   // lo que dura al cambiar de pestaña
    fundidoMs: 220,         // igual al "0.22s" de loader.css
    tamanoDigito: 18,       // tamaño de los 0 y 1, en píxeles
    // Fórmulas y código que aparecen alrededor del logo
    simbolos: [
      '∫ f(x) dx', 'dy/dx', 'lim sen(x)/x = 1', 'f ′(x) = 2x', 'Σ 1/n² = π²/6',
      '∂f/∂x', '∇ × F', 'e^(iπ) + 1 = 0', 'x = (−b ± √Δ) / 2a',
      'for (let i = 0; i < n; i++)', 'return f(x);', 'console.log("OCS")', '</html>',
      'def derivar(f):', 'while (aprender) { practicar(); }'
    ],
    binarioOCS: '01001111 01000011 01010011'   // "OCS" en binario
  };
  /* ----------------------------------------------------- */

  var LOGO = 'M165 307C70 304 1 236 5 148C9 72 65 17 148 6C199 0 251 12 287 38C343 80 361 158 329 223C300 280 242 310 165 307ZM491 306C410 298 352 238 349 161C347 84 395 25 471 10C534 -3 600 11 632 44C641 53 648 62 648 66C648 67 607 106 606 105C606 105 605 100 603 94C591 34 555 4 504 11C453 18 419 67 414 143C407 240 459 307 536 300C587 295 623 265 641 212C644 204 645 203 647 203C650 203 650 203 645 216C628 268 595 298 546 305C537 307 501 307 491 306ZM753 306C708 299 673 278 659 248C657 245 656 242 657 242C657 242 666 233 677 224L697 207L700 218C708 260 732 289 766 299C776 302 801 301 811 298C855 285 865 244 834 213C819 199 804 190 755 166C712 145 702 139 689 126C658 94 664 48 701 25C756 -10 864 3 894 47C896 50 898 54 898 54C898 55 857 90 856 90C855 90 855 87 854 82C845 26 807 -0 753 14C718 22 704 54 723 79C730 90 742 97 787 120C856 154 878 170 890 192C913 235 891 282 839 299C818 306 778 309 753 306ZM186 302C214 299 238 284 255 258C310 175 283 41 206 14C184 7 154 9 134 19C59 57 45 211 111 276C132 297 157 305 186 302Z';
  var html = document.documentElement;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var loader, canvas, ctx, capa, reloj = 0, columnas = [], filas = 0;

  // Tapa el contenido hasta que la pantalla de carga esté lista (evita parpadeos)
  html.classList.add('ocs-precarga');
  var estilo = document.createElement('style');
  estilo.textContent = 'html.ocs-precarga body>*:not(.ocs-loader):not(.fondo-ondas){visibility:hidden}' +
    'html.ocs-precarga{background:var(--fondo,#000)}';
  document.head.appendChild(estilo);

  function esperar(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function construir() {
    if (loader) return;
    loader = document.createElement('div');
    loader.className = 'ocs-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-label', 'Cargando');
    loader.innerHTML = '<canvas aria-hidden="true"></canvas><div class="ocs-loader__simbolos" aria-hidden="true"></div>' +
      '<div class="ocs-loader__centro" aria-hidden="true"><svg viewBox="0 0 904 312"><path fill-rule="evenodd" d="' + LOGO + '"/></svg>' +
      '<span class="ocs-loader__binario">' + CONFIG.binarioOCS + '</span></div>';
    document.body.appendChild(loader);
    canvas = loader.querySelector('canvas');
    ctx = canvas.getContext('2d');
    capa = loader.querySelector('.ocs-loader__simbolos');
  }

  /* ---- Lluvia binaria ---- */
  function digito(c, f, alfa) {
    ctx.globalAlpha = alfa;
    ctx.fillText(Math.random() < 0.5 ? '0' : '1', c * CONFIG.tamanoDigito, f * CONFIG.tamanoDigito);
  }
  function lluvia() {
    if (quieto) return;
    var t = CONFIG.tamanoDigito, w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.font = t + 'px ui-monospace, Consolas, Menlo, monospace';
    ctx.fillStyle = '#fff';
    filas = Math.ceil(h / t) + 1;
    columnas = [];
    // La pantalla empieza ya llena de dígitos, con cada columna a distinta altura
    for (var c = 0; c * t < w; c++) {
      var y = Math.floor(Math.random() * (filas + 14));
      columnas.push(y);
      for (var k = 0; k < 16; k++) digito(c, y - k, 0.75 * Math.pow(0.84, k));
    }
    clearInterval(reloj);
    reloj = setInterval(function () {
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.13)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#fff';
      for (var c = 0; c < columnas.length; c++) {
        columnas[c] = columnas[c] > filas + 6 ? 0 : columnas[c] + 1;
        digito(c, columnas[c], 0.8);
      }
    }, 45);

    // Ocho fórmulas al azar en lugares fijos, sin tapar el logo
    var lugares = [[6, 12], [62, 9], [34, 20], [76, 27], [8, 72], [66, 70], [30, 82], [72, 88]];
    var lista = CONFIG.simbolos.slice().sort(function () { return Math.random() - 0.5; });
    capa.textContent = '';
    lugares.forEach(function (l, i) {
      if (!lista[i] || (w < 600 && i % 2)) return;
      var s = document.createElement('span');
      s.textContent = lista[i];
      s.style.left = l[0] + '%'; s.style.top = l[1] + '%';
      s.style.background = 'inherit';
      capa.appendChild(s);
    });
  }

  function mostrar() {
    construir();
    lluvia();
    html.classList.add('ocs-cargando');
    loader.classList.add('is-active');
    return esperar(CONFIG.fundidoMs);
  }
  function ocultar() {
    if (!loader) return;
    html.classList.remove('ocs-precarga', 'ocs-cargando');
    loader.classList.remove('sin-fundido', 'is-active');
    esperar(CONFIG.fundidoMs).then(function () {
      if (!loader.classList.contains('is-active')) clearInterval(reloj);
    });
    // Avisa a otros scripts (fourier.js) que la página ya se ve
    document.dispatchEvent(new Event('ocs:visible'));
  }

  /* Cambia de pestaña con la transición. Si dan clic en otra pestaña a media
     transición, gana el último clic (no se ignora). */
  var pendiente = null, ocupado = false;
  function transicion(fn) {
    pendiente = fn;
    if (ocupado) return;
    ocupado = true;
    mostrar().then(function () { return esperar(CONFIG.entrePestanasMs); }).then(function () {
      var f = pendiente; pendiente = null; ocupado = false;
      if (f) f();
      ocultar();
    });
  }

  window.OCSLoader = { mostrar: mostrar, ocultar: ocultar, transicion: transicion, config: CONFIG };

  /* ---- Al abrir la página ---- */
  function iniciar() {
    var yaVino = false;
    try { yaVino = sessionStorage.getItem('ocsVisita') === '1'; sessionStorage.setItem('ocsVisita', '1'); } catch (e) { /* modo privado */ }
    construir();
    html.classList.add('ocs-cargando');
    loader.classList.add('sin-fundido', 'is-active');
    lluvia();
    esperar(yaVino ? CONFIG.entrePaginasMs : CONFIG.primeraVisitaMs).then(function () {
      void loader.offsetWidth;
      ocultar();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  /* ---- Al ir a otra página del sitio ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-sin-transicion')) return;
    var destino = new URL(a.href, location.href);
    if (destino.protocol !== location.protocol || destino.host !== location.host || destino.pathname === location.pathname) return;
    e.preventDefault();
    mostrar().then(function () { location.href = destino.href; });
  });

  // Al volver con el botón "Atrás" del navegador, quita la pantalla que quedó abierta
  window.addEventListener('pageshow', function (e) { if (e.persisted) ocultar(); });
})();
