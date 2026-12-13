/* ==========================================================================
   OCS · PANTALLA DE CARGA / TRANSICIÓN BINARIA  (loader.js)
   --------------------------------------------------------------------------
   Qué hace:
     1. Al abrir cualquier página que incluya este archivo, muestra la pantalla
        de carga (lluvia de 0 y 1 + fórmulas de cálculo + código + logo OCS).
     2. Al dar clic en un enlace a otra página del sitio (.html), vuelve a
        mostrar la transición antes de cambiar de página.
     3. Expone window.OCSLoader para que otros scripts (por ejemplo app.js,
        que cambia de pestaña) puedan usar la misma transición.

   Cómo usarlo en otra página (en el <head>):
       <link rel="stylesheet" href="assets/css/loader.css">
       <script src="assets/js/loader.js"></script>

   Lo que normalmente querrás modificar está en CONFIG, justo abajo.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     CONFIG · edita aquí
     ------------------------------------------------------------------------ */
  var CONFIG = {
    // Milisegundos que la pantalla de carga se queda visible (sin contar el
    // fundido). Súbelo para que dure más, bájalo para que sea más rápida.
    duracionMs: 900,

    // Duración del fundido de entrada/salida. Debe coincidir con el
    // "transition: opacity 0.35s" de assets/css/loader.css.
    fundidoMs: 350,

    // ¿Mostrar la transición también al abrir la página por primera vez?
    mostrarAlCargar: true,

    // Tamaño (px) de los dígitos de la lluvia binaria.
    tamanoDigito: 16,

    // Fórmulas y fragmentos de código que aparecen flotando.
    // Agrega o quita los que quieras (son texto normal).
    simbolos: [
      '∫ f(x) dx', 'dy/dx', 'lim x→0 sin(x)/x = 1', "f′(x) = 2x", '∑ 1/n²  = π²/6',
      '∂f/∂x', '∇·F', 'e^(iπ) + 1 = 0', 'x = (−b ± √Δ) / 2a', '∫₀^∞ e^(−x) dx = 1',
      'for (let i = 0; i < n; i++)', 'if (x > 0) { … }', 'return f(x);',
      'console.log("OCS")', '</>', 'while (aprender) { practicar(); }',
      'def derivar(f):', 'O(n log n)', 'git commit -m "v1"', '0x4F 0x43 0x53'
    ],

    // Mensajes que se van alternando debajo del logo.
    mensajes: ['Compilando', 'Derivando', 'Integrando', 'Cargando módulos', 'Ejecutando'],

    // "OCS" escrito en binario (ASCII). Se muestra debajo del logo.
    binarioOCS: '01001111 01000011 01010011'
  };

  /* Ruta del logo: se calcula a partir de la ubicación de este archivo
     (assets/js/loader.js → assets/img/ocs-logo.png), así funciona desde
     cualquier página sin importar en qué carpeta esté. */
  var scriptActual = document.currentScript;
  var rutaLogo = scriptActual
    ? new URL('../img/ocs-logo.png', scriptActual.src).href
    : 'assets/img/ocs-logo.png';

  var reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mientras se construye la página, ocultamos el contenido para que no se
     vea un "parpadeo" antes de la pantalla de carga. */
  if (CONFIG.mostrarAlCargar) {
    document.documentElement.classList.add('ocs-precarga');
    var estiloPrecarga = document.createElement('style');
    estiloPrecarga.textContent =
      'html.ocs-precarga body > *:not(.ocs-loader){visibility:hidden}' +
      'html.ocs-precarga body{background:#000}' +
      'html.ocs-precarga[data-theme="light"] body{background:#191970}';
    document.head.appendChild(estiloPrecarga);
  }

  /* ------------------------------------------------------------------------
     1) Construcción del HTML de la pantalla de carga
     ------------------------------------------------------------------------ */
  var loader, canvas, ctx, capaSimbolos, textoEstado;

  function construir() {
    loader = document.createElement('div');
    loader.className = 'ocs-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.setAttribute('aria-label', 'Cargando');
    loader.style.setProperty('--ld-duracion', (CONFIG.duracionMs + CONFIG.fundidoMs) + 'ms');
    loader.innerHTML =
      '<canvas aria-hidden="true"></canvas>' +
      '<div class="ocs-loader__simbolos" aria-hidden="true"></div>' +
      '<div class="ocs-loader__centro">' +
      '  <img class="ocs-loader__logo" src="' + rutaLogo + '" alt="OCS">' +
      '  <div class="ocs-loader__estado"><span data-estado>Compilando</span>…</div>' +
      '  <div class="ocs-loader__barra"><span></span></div>' +
      '  <div class="ocs-loader__estado" style="opacity:.55">' + CONFIG.binarioOCS + '</div>' +
      '</div>';
    document.body.appendChild(loader);

    canvas = loader.querySelector('canvas');
    ctx = canvas.getContext('2d');
    capaSimbolos = loader.querySelector('.ocs-loader__simbolos');
    textoEstado = loader.querySelector('[data-estado]');
  }

  /* ------------------------------------------------------------------------
     2) Lluvia binaria (columnas de 0 y 1 que caen) dibujada en <canvas>
     ------------------------------------------------------------------------ */
  var columnas = [];
  var animando = false;
  var ultimoCuadro = 0;

  function ajustarCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var total = Math.ceil(window.innerWidth / CONFIG.tamanoDigito);
    columnas = [];
    for (var i = 0; i < total; i++) {
      // Cada columna empieza a una altura aleatoria (negativa = arriba de la pantalla)
      columnas.push(Math.random() * -window.innerHeight / CONFIG.tamanoDigito);
    }
  }

  function dibujarLluvia(tiempo) {
    if (!animando) return;
    requestAnimationFrame(dibujarLluvia);
    if (tiempo - ultimoCuadro < 45) return; // ~22 cuadros/s: más "retro"
    ultimoCuadro = tiempo;

    var t = CONFIG.tamanoDigito;
    var colorDigito = getComputedStyle(loader).getPropertyValue('--ld-digito').trim() || '#fff';

    // Borramos con transparencia para dejar una "estela" que se desvanece
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalCompositeOperation = 'source-over';

    ctx.font = t + 'px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillStyle = colorDigito;
    for (var i = 0; i < columnas.length; i++) {
      var digito = Math.random() > 0.5 ? '1' : '0';
      ctx.fillText(digito, i * t, columnas[i] * t);
      // Al llegar abajo, la columna reinicia arriba de forma aleatoria
      if (columnas[i] * t > window.innerHeight && Math.random() > 0.96) columnas[i] = 0;
      columnas[i]++;
    }
  }

  /* ------------------------------------------------------------------------
     3) Fórmulas y código flotando en posiciones aleatorias
     ------------------------------------------------------------------------ */
  var intervaloSimbolos, intervaloEstado;

  function lanzarSimbolo() {
    var span = document.createElement('span');
    span.className = 'ocs-loader__simbolo';
    span.textContent = CONFIG.simbolos[Math.floor(Math.random() * CONFIG.simbolos.length)];
    // Evitamos el centro (ahí está el logo): elegimos franja superior o inferior
    var arriba = Math.random() > 0.5;
    span.style.left = (4 + Math.random() * 70) + '%';
    span.style.top = (arriba ? 6 + Math.random() * 22 : 68 + Math.random() * 24) + '%';
    capaSimbolos.appendChild(span);
    setTimeout(function () { span.remove(); }, 1700);
  }

  function iniciarAnimaciones() {
    if (reducirMovimiento) return;
    ajustarCanvas();
    animando = true;
    requestAnimationFrame(dibujarLluvia);
    lanzarSimbolo(); lanzarSimbolo();
    intervaloSimbolos = setInterval(lanzarSimbolo, 160);
    var n = 0;
    intervaloEstado = setInterval(function () {
      n = (n + 1) % CONFIG.mensajes.length;
      textoEstado.textContent = CONFIG.mensajes[n];
    }, 280);
  }

  function detenerAnimaciones() {
    animando = false;
    clearInterval(intervaloSimbolos);
    clearInterval(intervaloEstado);
    if (capaSimbolos) capaSimbolos.innerHTML = '';
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* ------------------------------------------------------------------------
     4) API pública: mostrar / ocultar / transicion
     ------------------------------------------------------------------------ */
  function esperar(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function mostrar() {
    if (!loader) construir();
    // Reiniciamos la barra de progreso quitando y poniendo la clase
    loader.classList.remove('is-active');
    void loader.offsetWidth;
    loader.classList.add('is-active');
    iniciarAnimaciones();
    return esperar(CONFIG.fundidoMs);
  }

  function ocultar() {
    if (!loader) return Promise.resolve();
    loader.classList.remove('is-active');
    document.documentElement.classList.remove('ocs-precarga');
    return esperar(CONFIG.fundidoMs).then(detenerAnimaciones);
  }

  /* transicion(fn): muestra la pantalla, ejecuta fn() a la mitad (cuando
     todo está cubierto) y luego la oculta. Úsala para cambiar de pestaña. */
  var ocupado = false;
  function transicion(fn) {
    if (ocupado) return Promise.resolve();
    ocupado = true;
    return mostrar()
      .then(function () { return esperar(CONFIG.duracionMs / 2); })
      .then(function () { if (fn) fn(); })
      .then(function () { return esperar(CONFIG.duracionMs / 2); })
      .then(ocultar)
      .then(function () { ocupado = false; });
  }

  window.OCSLoader = { mostrar: mostrar, ocultar: ocultar, transicion: transicion, config: CONFIG };

  /* ------------------------------------------------------------------------
     5) Comportamiento automático
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    construir();

    if (CONFIG.mostrarAlCargar) {
      // Primera carga: aparece de inmediato (sin fundido de entrada)
      loader.style.transition = 'none';
      loader.classList.add('is-active');
      void loader.offsetWidth;
      loader.style.transition = '';
      iniciarAnimaciones();
      esperar(CONFIG.duracionMs).then(ocultar);
    }

    // Transición al ir a otra página del sitio (enlaces a archivos .html)
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-sin-transicion')) return;

      var destino = new URL(a.href, location.href);
      if (destino.origin !== location.origin) return;          // enlaces externos: normal
      var mismaPagina = destino.pathname === location.pathname;
      if (mismaPagina) return;                                  // #anclas: las maneja app.js

      e.preventDefault();
      mostrar()
        .then(function () { return esperar(CONFIG.duracionMs); })
        .then(function () { location.href = destino.href; });
    });
  });

  // Si el navegador regresa con el botón "Atrás" usando su caché, ocultamos
  // la pantalla de carga que quedó abierta antes de salir.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) ocultar();
  });

  window.addEventListener('resize', function () {
    if (animando) ajustarCanvas();
  });
})();
