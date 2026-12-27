/* ==========================================================================
   OCS · COMPRA POR TRANSFERENCIA CON TARJETA EN 3D  (compra.js)
   --------------------------------------------------------------------------
   Lo usan ets.html y polivirtual.html. Cada materia tiene un botón así:

     <button data-transferir="ETS de Álgebra (NMS)" data-precios="$800">

   · data-transferir  lo que se compra. Sale en la tarjeta y en el WhatsApp.
   · data-precios     el precio. Si hay varias opciones se separan con |
                      Ejemplo: "Materia completa $700 | Una tarea $100"

   El diseño está en assets/css/compra.css
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var CUENTA = {
    numero: '5428 7809 8292 1934',
    nombre: 'Santiago Olivares',
    banco: 'Mercado Pago Wallet',
    clabe: ''                        // opcional: escribe tu CLABE de 18 dígitos y aparece sola
  };
  var WHATSAPP = '525579928461';     // a donde llega la captura
  var WHATSAPP_VISIBLE = '55 7992 8461';
  /* ----------------------------------------------------- */

  var LOGO = document.querySelector('.logo path').getAttribute('d');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var producto = '', opciones = [], elegida = 0;


  /* ==================== 1. LA VENTANA ==================== */
  function dato(etiqueta, valor, copiar) {
    return '<div class="dato"><dt>' + etiqueta + '</dt><dd>' + valor + '</dd>' +
      (copiar ? '<button class="dato__copiar" type="button" data-copiar="' + valor + '" aria-label="Copiar ' + etiqueta.toLowerCase() + '">Copiar</button>' : '') + '</div>';
  }
  var cantos = '';                    // láminas apiladas: le dan grosor a la tarjeta
  for (var i = -4; i <= 4; i++) cantos += '<i class="tarjeta3d__canto" style="--z: ' + i * 1.1 + 'px"></i>';
  var logo = '<svg class="tarjeta3d__logo" viewBox="0 0 904 312"><path fill-rule="evenodd" d="' + LOGO + '"/></svg>';

  var ventana = document.createElement('dialog');
  ventana.className = 'compra';
  ventana.setAttribute('aria-labelledby', 'compra-titulo');
  ventana.innerHTML =
    '<button class="boton-icono compra__cerrar" type="button" data-cerrar aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<div class="compra__cuerpo"><div class="compra__escena">' +
      '<div class="compra__mesa" aria-hidden="true">' +
        '<div class="tarjeta3d">' + cantos +
          /* ---- Frente ---- */
          '<div class="tarjeta3d__cara">' +
            '<svg class="tarjeta3d__ondas" viewBox="0 0 856 540" preserveAspectRatio="none"><defs>' +
              '<linearGradient id="tj-a" x1="0" x2="1"><stop offset="0" class="tj-luz"/><stop offset=".55" class="tj-onda"/><stop offset="1" class="tj-nada"/></linearGradient>' +
              '<linearGradient id="tj-b" x1="1" x2="0"><stop offset="0" class="tj-luz"/><stop offset=".5" class="tj-onda"/><stop offset="1" class="tj-nada"/></linearGradient></defs>' +
              '<path fill="url(#tj-b)" d="M0 0H250C330 120 200 250 262 360C300 430 380 470 420 540H0Z" opacity=".55"/>' +
              '<path fill="url(#tj-a)" d="M470 0C400 130 560 230 610 330C650 410 590 480 620 540H1100V0Z" opacity=".8"/>' +
              '<path fill="none" class="tj-filo" d="M470 0C400 130 560 230 610 330C650 410 590 480 620 540"/></svg>' +
            logo + '<span class="tarjeta3d__banco">' + CUENTA.banco + '</span>' +
            '<svg class="tarjeta3d__chip" viewBox="0 0 60 46"><rect x="1" y="1" width="58" height="44" rx="8"/><path d="M1 16h19v14H1M59 16H40v14h19M20 1v44M40 1v44M20 23h20"/></svg>' +
            '<span class="tarjeta3d__numero">' + CUENTA.numero.split(' ').map(function (n) { return '<b>' + n + '</b>'; }).join('') + '</span>' +
            '<span class="tarjeta3d__nombre">' + CUENTA.nombre + '</span>' +
            '<i class="tarjeta3d__brillo"></i>' +
          '</div>' +
          /* ---- Reverso: resumen de la compra ---- */
          '<div class="tarjeta3d__cara tarjeta3d__cara--atras">' +
            '<i class="tarjeta3d__banda"></i>' +
            '<div class="tarjeta3d__resumen"><span data-ver-producto></span><strong data-ver-precio></strong></div>' +
            '<p>Envía tu captura por WhatsApp al ' + WHATSAPP_VISIBLE.replace(/ /g, '\u00a0') + '</p>' + logo +
            '<i class="tarjeta3d__brillo"></i>' +
          '</div>' +
        '</div>' +
        '<i class="compra__sombra"></i>' +
      '</div>' +
      '<button class="compra__girar" type="button" data-girar>Girar tarjeta</button>' +
    '</div>' +
    '<div class="compra__datos">' +
      '<h2 class="titulo-2" id="compra-titulo">Compra por transferencia</h2>' +
      '<p class="compra__producto"><span data-ver-producto></span><strong data-ver-precio></strong></p>' +
      '<div class="selector" data-opciones></div>' +
      '<dl>' + dato('Número de cuenta', CUENTA.numero, true) + (CUENTA.clabe ? dato('CLABE', CUENTA.clabe, true) : '') +
        dato('A nombre de', CUENTA.nombre, true) + dato('Banco', CUENTA.banco) + '</dl>' +
      '<ol class="compra__pasos">' +
        '<li>Transfiere <strong data-ver-precio></strong> desde la app de tu banco.</li>' +
        '<li>Toma captura del comprobante.</li>' +
        '<li>Envíala por WhatsApp para confirmar tu compra.</li></ol>' +
      '<a class="boton" data-enviar target="_blank" rel="noopener noreferrer">Enviar captura por WhatsApp</a>' +
      '<p class="compra__nota">Se abre el chat con tu mensaje escrito. Ahí adjuntas la captura.</p>' +
      '<p class="compra__aviso" role="status"></p>' +
    '</div></div>';
  document.body.appendChild(ventana);

  var $ = function (s) { return ventana.querySelector(s); };
  var todos = function (s) { return [].slice.call(ventana.querySelectorAll(s)); };

  // "Una tarea $100" → { nombre: "Una tarea", precio: "$100" }
  function leer(texto) {
    return texto.split('|').map(function (o) {
      var m = o.trim().match(/^(.*?)\s*(\$[\d,.]+)$/);
      return m ? { nombre: m[1], precio: m[2] } : { nombre: '', precio: o.trim() };
    });
  }
  function pintar() {
    var o = opciones[elegida], que = producto + (o.nombre ? ', ' + o.nombre.toLowerCase() : '');
    todos('[data-ver-producto]').forEach(function (e) { e.textContent = que; });
    todos('[data-ver-precio]').forEach(function (e) { e.textContent = o.precio + ' MXN'; });
    todos('[data-opciones] button').forEach(function (b, k) { b.setAttribute('aria-pressed', k === elegida ? 'true' : 'false'); });
    $('[data-enviar]').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(
      'Hola, ya hice la transferencia de ' + o.precio + ' MXN por ' + que + '. Te envío la captura del comprobante.');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-transferir]');
    if (!b) return;
    producto = b.getAttribute('data-transferir');
    opciones = leer(b.getAttribute('data-precios'));
    elegida = 0;
    var caja = $('[data-opciones]');
    caja.textContent = '';
    caja.hidden = opciones.length < 2;
    opciones.forEach(function (o, k) {
      var x = document.createElement('button');
      x.type = 'button'; x.textContent = o.nombre;
      x.addEventListener('click', function () { elegida = k; pintar(); });
      caja.appendChild(x);
    });
    $('.compra__aviso').textContent = '';
    pintar();
    ventana.showModal();
    $('.compra__cuerpo').scrollTop = 0;
    entrar();
  });

  ventana.addEventListener('click', function (e) {
    if (e.target === ventana || e.target.closest('[data-cerrar]')) { ventana.close(); return; }   // clic afuera o en la X
    var c = e.target.closest('[data-copiar]');
    if (c) copiar(c);
  });

  // Copia sin espacios los números, para pegarlos directo en la app del banco
  function copiar(boton) {
    var t = boton.getAttribute('data-copiar');
    if (/^[\d ]+$/.test(t)) t = t.replace(/ /g, '');
    var listo = function (bien) {
      $('.compra__aviso').textContent = bien ? 'Copiado: ' + t : 'No se pudo copiar. Mantén presionado el dato para seleccionarlo.';
      if (!bien) return;
      boton.textContent = 'Copiado';
      clearTimeout(boton.reloj);
      boton.reloj = setTimeout(function () { boton.textContent = 'Copiar'; }, 1800);
    };
    var aLaAntigua = function () {
      var a = document.createElement('textarea'), ok = false;
      a.value = t; a.style.cssText = 'position:fixed;opacity:0'; ventana.appendChild(a); a.select();
      try { ok = document.execCommand('copy'); } catch (e) { /* navegador muy viejo */ }
      a.remove(); boton.focus(); listo(ok);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { listo(true); }, aLaAntigua);
    else aLaAntigua();
  }


  /* ==================== 2. LA TARJETA EN 3D ==================== */
  // Un resorte lleva los giros hacia su meta. Se arrastra, se inclina con el cursor
  // y al soltarla cae en la cara más cercana (0 = frente, 1 = reverso, 2 = frente...)
  var escena = $('.compra__escena'), mesa = $('.compra__mesa'), tarjeta = $('.tarjeta3d');
  var REPOSO_Y = -25, REPOSO_X = 9;
  var y = 0, x = 0, vy = 0, vx = 0, cara = 0, puntero = null, toma = null, cuadro = 0, antes = 0, t = 0;

  function aplicar() {
    tarjeta.style.transform = 'rotateX(' + x.toFixed(2) + 'deg) rotateY(' + y.toFixed(2) + 'deg)';
    mesa.style.setProperty('--luz', (Math.sin(y * Math.PI / 180) * 0.9 + x / 60).toFixed(3));   // por dónde pasa el brillo
    mesa.style.setProperty('--ancho', Math.max(0.12, Math.abs(Math.cos(y * Math.PI / 180))).toFixed(3));   // la sombra sigue el giro
  }
  function paso(ahora) {
    var dt = Math.min(0.032, (ahora - antes) / 1000); antes = ahora; t += dt;
    if (!toma) {
      var metaY = cara * 180 + (puntero ? puntero[0] * 34 : REPOSO_Y + Math.sin(t * 0.9) * 7);
      var metaX = puntero ? puntero[1] * -24 : REPOSO_X + Math.cos(t * 0.7) * 3;
      vy += ((metaY - y) * 46 - vy * 9) * dt; vx += ((metaX - x) * 46 - vx * 9) * dt;
      y += vy * dt; x += vx * dt;
    }
    aplicar();
    cuadro = ventana.open && !document.hidden ? requestAnimationFrame(paso) : 0;
  }
  function andar() { if (!cuadro && !quieto) { antes = performance.now(); cuadro = requestAnimationFrame(paso); } }
  function entrar() {
    cara = 0; puntero = toma = null; vx = 0;
    if (quieto) { y = REPOSO_Y; x = REPOSO_X; aplicar(); return; }
    y = -230; x = 26; vy = 0; t = 0;           // llega girando
    aplicar(); andar();
  }
  function girar() {
    cara++;
    if (quieto) { y = cara * 180 + REPOSO_Y; aplicar(); }
    else puntero = null;
  }
  $('[data-girar]').addEventListener('click', girar);
  document.addEventListener('visibilitychange', function () { if (ventana.open) andar(); });

  mesa.addEventListener('pointerdown', function (e) {
    if (quieto) return;
    toma = { px: e.clientX, py: e.clientY, x0: e.clientX, y0: e.clientY, ms: performance.now() };
    vy = vx = 0;
    mesa.setPointerCapture(e.pointerId);
  });
  escena.addEventListener('pointermove', function (e) {
    if (toma) {
      var ms = performance.now(), dt = Math.max(0.008, (ms - toma.ms) / 1000), dx = (e.clientX - toma.px) * 0.55, dy = (e.clientY - toma.py) * -0.3;
      y += dx; x = Math.max(-38, Math.min(38, x + dy));
      vy = vy * 0.5 + dx / dt * 0.5;
      toma.px = e.clientX; toma.py = e.clientY; toma.ms = ms;
    } else if (e.pointerType === 'mouse') {
      var b = mesa.getBoundingClientRect();
      puntero = [Math.max(-1, Math.min(1, (e.clientX - b.left) / b.width * 2 - 1)), Math.max(-1, Math.min(1, (e.clientY - b.top) / b.height * 2 - 1))];
    }
  });
  function soltar(e) {
    if (!toma) return;
    var quietoMs = performance.now() - toma.ms, toque = Math.hypot(e.clientX - toma.x0, e.clientY - toma.y0) < 6;
    toma = null;
    if (quietoMs > 90) vy = 0;
    vy = Math.max(-900, Math.min(900, vy));
    if (toque && e.type === 'pointerup') girar();                    // un toque la voltea
    else cara = Math.round((y + vy * 0.16) / 180);
    puntero = null;
  }
  mesa.addEventListener('pointerup', soltar);
  mesa.addEventListener('pointercancel', soltar);
  escena.addEventListener('pointerleave', function () { puntero = null; });
})();
