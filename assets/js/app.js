/* ==========================================================================
   OCS · LÓGICA DE LA PÁGINA PRINCIPAL  (app.js)
   --------------------------------------------------------------------------
   1. Pestañas: muestra una sección a la vez (Inicio, I, II, III, IV) y usa la
      transición binaria de loader.js al cambiar de una a otra.
   2. Texto binario decorativo de la portada.
   3. Aviso de cookies.
   4. Año automático en el pie de página.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     CONFIG · edita aquí
     ------------------------------------------------------------------------ */
  // Pestaña que se abre si la dirección no trae "#algo"
  var PESTANA_INICIAL = 'inicio';

  // "Atajos": si alguien entra a index.html#contacto lo mandamos a #sobre-mi.
  // Útil para que los enlaces viejos sigan funcionando.
  var ALIAS = {
    contacto: 'sobre-mi',
    redes: 'sobre-mi',
    metodologia: 'cursos',
    web: 'desarrollo-web',
    apoyo: 'apoyo-academico'
  };

  /* ------------------------------------------------------------------------
     1) PESTAÑAS
     ------------------------------------------------------------------------ */
  var paneles = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var enlacesPestana = Array.prototype.slice.call(document.querySelectorAll('.pestana'));

  function idValido(id) {
    id = ALIAS[id] || id;
    return paneles.some(function (p) { return p.id === id; }) ? id : PESTANA_INICIAL;
  }

  function idDesdeHash() {
    return idValido(decodeURIComponent(location.hash.replace('#', '')) || PESTANA_INICIAL);
  }

  // Muestra el panel con ese id y marca su pestaña como activa
  function activar(id) {
    paneles.forEach(function (p) {
      var activo = p.id === id;
      p.classList.toggle('is-activa', activo);
      p.hidden = !activo;
    });
    enlacesPestana.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    // Título de la pestaña del navegador
    var panel = document.getElementById(id);
    var nombre = panel && panel.getAttribute('data-titulo');
    document.title = nombre ? nombre + ' | OCS' : 'OCS';
  }

  function actual() {
    var p = paneles.filter(function (p) { return p.classList.contains('is-activa'); })[0];
    return p ? p.id : null;
  }

  // Cambia de pestaña CON la transición binaria
  function irA(id, agregarHistorial) {
    id = idValido(id);
    if (id === actual()) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    var cambiar = function () {
      activar(id);
      window.scrollTo(0, 0);
      if (agregarHistorial) history.pushState(null, '', '#' + id);
    };
    if (window.OCSLoader) window.OCSLoader.transicion(cambiar);
    else cambiar(); // por si loader.js no cargó
  }

  // Clic en cualquier enlace "#algo" que apunte a una pestaña
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var destino = ALIAS[id] || id;
    if (!paneles.some(function (p) { return p.id === destino; })) return; // ancla normal
    e.preventDefault();
    irA(destino, true);
  });

  // Botones "Atrás / Adelante" del navegador
  window.addEventListener('popstate', function () { irA(idDesdeHash(), false); });

  // Al cargar: abrir la pestaña de la dirección (la pantalla de carga
  // inicial ya la cubre, así que aquí no hace falta otra transición)
  activar(idDesdeHash());
  // Evita que el navegador "salte" al ancla (#cursos, etc.) al abrir la página:
  // cada pestaña siempre empieza desde arriba.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  window.addEventListener('load', function () { window.scrollTo(0, 0); });

  /* ------------------------------------------------------------------------
     2) TEXTO BINARIO DE LA PORTADA
     Rellena el fondo de la tarjeta del logo con 0 y 1 aleatorios.
     ------------------------------------------------------------------------ */
  var binario = document.querySelector('[data-binario]');
  if (binario) {
    var texto = '';
    for (var i = 0; i < 1400; i++) {
      texto += Math.random() > 0.5 ? '1' : '0';
      if (i % 8 === 7) texto += ' ';
    }
    binario.textContent = texto;
  }

  /* ------------------------------------------------------------------------
     3) AVISO DE COOKIES
     Se guarda la respuesta para no volver a preguntar.
     ------------------------------------------------------------------------ */
  var aviso = document.getElementById('aviso-cookies');
  function leerConsentimiento() {
    try { return localStorage.getItem('ocsCookieConsent'); } catch (e) { return 'n/a'; }
  }
  function guardarConsentimiento(valor) {
    try { localStorage.setItem('ocsCookieConsent', valor); } catch (e) { /* modo privado */ }
    if (aviso) aviso.hidden = true;
  }
  if (aviso) {
    aviso.hidden = !!leerConsentimiento();
    aviso.querySelector('[data-cookies="aceptar"]').addEventListener('click', function () { guardarConsentimiento('all'); });
    aviso.querySelector('[data-cookies="rechazar"]').addEventListener('click', function () { guardarConsentimiento('rejected'); });
  }

  /* ------------------------------------------------------------------------
     4) AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
     ------------------------------------------------------------------------ */
  var anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = new Date().getFullYear();
})();
