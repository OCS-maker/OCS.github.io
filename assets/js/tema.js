/* ==========================================================================
   OCS · COLORES DEL SITIO: OSCURO, IPN Y UNAM  (tema.js)
   --------------------------------------------------------------------------
   El botón del encabezado cambia de color en este orden:

       Oscuro (negro)  →  IPN (guinda y blanco)  →  UNAM (azul y oro)  →  ...

   El predeterminado es Oscuro. La elección se guarda en el navegador, así que
   se respeta en las demás páginas y en la siguiente visita.

   Los colores de cada tema se editan en assets/css/ocs.css, sección 2.
   También abre y cierra el menú de celular.

   Este archivo se carga en el <head> SIN "defer" para aplicar el tema antes
   de que se dibuje la página (así no hay parpadeo de colores).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var TEMAS = {            // clave: nombre que se lee en el botón y color de la barra del celular
    oscuro: { nombre: 'Oscuro', barra: '#000000' },
    ipn: { nombre: 'IPN', barra: '#240716' },
    unam: { nombre: 'UNAM', barra: '#00162e' }
  };
  var PREDETERMINADO = 'oscuro';
  var CLAVE = 'ocsTema';   // nombre con el que se guarda la elección
  /* ----------------------------------------------------- */

  var html = document.documentElement, orden = Object.keys(TEMAS), actual = PREDETERMINADO;

  function pintar(tema) {
    actual = TEMAS[tema] ? tema : PREDETERMINADO;
    html.setAttribute('data-theme', actual);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', TEMAS[actual].barra);
    [].forEach.call(document.querySelectorAll('[data-cambiar-tema]'), function (b) {
      var n = b.querySelector('[data-tema-nombre]');
      if (n) n.textContent = TEMAS[actual].nombre;
      b.setAttribute('aria-label', 'Cambiar los colores del sitio. Ahora: ' + TEMAS[actual].nombre);
    });
    document.dispatchEvent(new CustomEvent('ocs:tema', { detail: actual }));   // avisa a los dibujos
  }

  // Cambia el tema y lo guarda. Con "origen" (el botón), el color nuevo se abre en círculo desde ahí
  function elegir(tema, origen) {
    if (tema === actual) return;
    try { localStorage.setItem(CLAVE, tema); } catch (e) { /* modo privado */ }
    if (!origen || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { pintar(tema); return; }
    var b = origen.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    html.style.setProperty('--tema-x', x + 'px'); html.style.setProperty('--tema-y', y + 'px');
    html.style.setProperty('--tema-r', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
    document.startViewTransition(function () { pintar(tema); });
  }

  // 1) Aplicar de inmediato (antes de dibujar la página)
  var guardado = null;
  try { guardado = localStorage.getItem(CLAVE); } catch (e) { /* modo privado */ }
  pintar(guardado || PREDETERMINADO);
  document.addEventListener('DOMContentLoaded', function () { pintar(actual); });   // ya existe el botón: pone su nombre

  // 2) Botón para cambiar de tema (cualquier elemento con data-cambiar-tema)
  document.addEventListener('click', function (e) {
    var boton = e.target.closest && e.target.closest('[data-cambiar-tema]');
    if (boton) elegir(orden[(orden.indexOf(actual) + 1) % orden.length], boton);
  });

  // 3) Menú de celular (botón con data-menu en el encabezado)
  function menu(abrir) {
    var boton = document.querySelector('[data-menu]'), lista = document.getElementById('pestanas');
    if (!boton || !lista) return;
    lista.classList.toggle('is-abierta', abrir);
    boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  }
  document.addEventListener('click', function (e) {
    var boton = e.target.closest && e.target.closest('[data-menu]');
    menu(boton ? boton.getAttribute('aria-expanded') !== 'true' : false);
  });
  document.addEventListener('keydown', function (e) {
    var boton = document.querySelector('[data-menu][aria-expanded="true"]');
    if (e.key === 'Escape' && boton) { menu(false); boton.focus(); }
  });

  // Disponible para otros scripts, por si lo necesitas
  // (mostrar = cambia el color sin guardarlo)
  window.OCSTema = { elegir: elegir, mostrar: function (t) { if (t !== actual) pintar(t); }, actual: function () { return actual; } };
})();
