/* ==========================================================================
   OCS · TEMA AUTOMÁTICO DÍA / NOCHE  (tema.js)
   --------------------------------------------------------------------------
   - De DÍA (hora de México): fondo BLANCO con AZUL (#191970).
   - De NOCHE (hora de México): fondo NEGRO con BLANCO.
   La hora se toma de la zona "America/Mexico_City", así que funciona igual
   aunque la persona visite el sitio desde otro país.

   El botón ☀/☾ del encabezado permite cambiarlo a mano; esa elección se
   recuerda solo mientras la pestaña esté abierta (sessionStorage). Al volver
   otro día, el sitio regresa al modo automático.

   También abre y cierra el menú de celular.

   Este archivo se carga en el <head> SIN "defer" para aplicar el tema antes
   de que se dibuje la página (así no hay parpadeo de colores).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var ZONA_HORARIA = 'America/Mexico_City';
  var HORA_INICIO_DIA = 7;   // 7:00 am → empieza el modo día
  var HORA_INICIO_NOCHE = 19; // 7:00 pm → empieza el modo noche
  var CLAVE_MANUAL = 'ocsTemaManual'; // nombre con el que se guarda la elección manual
  /* ----------------------------------------------------- */

  // Devuelve la hora actual (0–23) en la Ciudad de México
  function horaMexico() {
    try {
      var partes = new Intl.DateTimeFormat('es-MX', {
        timeZone: ZONA_HORARIA, hour: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      for (var i = 0; i < partes.length; i++) {
        if (partes[i].type === 'hour') return parseInt(partes[i].value, 10);
      }
    } catch (e) { /* navegador muy viejo: usamos la hora local */ }
    return new Date().getHours();
  }

  // 'light' = día (blanco + azul) · 'dark' = noche (negro + blanco)
  function temaPorHora() {
    var h = horaMexico();
    return (h >= HORA_INICIO_DIA && h < HORA_INICIO_NOCHE) ? 'light' : 'dark';
  }

  function leerManual() {
    try { return sessionStorage.getItem(CLAVE_MANUAL); } catch (e) { return null; }
  }
  function guardarManual(valor) {
    try { sessionStorage.setItem(CLAVE_MANUAL, valor); } catch (e) { /* modo privado */ }
  }

  function aplicar(tema) {
    document.documentElement.setAttribute('data-theme', tema);
    // Color de la barra del navegador en celulares
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', tema === 'light' ? '#ffffff' : '#000000');
  }

  // 1) Aplicar de inmediato (antes de dibujar la página)
  aplicar(leerManual() || temaPorHora());

  // 2) Revisar cada minuto: si cambió de día a noche (y no hay elección
  //    manual), el sitio cambia solo de color.
  setInterval(function () {
    if (!leerManual()) aplicar(temaPorHora());
  }, 60 * 1000);

  // 3) Botón para cambiar a mano (cualquier elemento con data-cambiar-tema)
  document.addEventListener('click', function (e) {
    var boton = e.target.closest && e.target.closest('[data-cambiar-tema]');
    if (!boton) return;
    var actual = document.documentElement.getAttribute('data-theme');
    var siguiente = actual === 'light' ? 'dark' : 'light';
    guardarManual(siguiente);
    aplicar(siguiente);
  });

  // 4) Menú de celular (botón con data-menu en el encabezado)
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
  window.OCSTema = { horaMexico: horaMexico, temaPorHora: temaPorHora, aplicar: aplicar };
})();
