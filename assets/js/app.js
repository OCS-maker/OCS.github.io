/* ==========================================================================
   OCS · PESTAÑAS DE LA PÁGINA PRINCIPAL Y AVISO DE COOKIES  (app.js)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var PESTANA_INICIAL = 'inicio';
  // Direcciones antiguas que siguen funcionando (index.html#contacto, etc.)
  var ALIAS = { contacto: 'sobre-mi', redes: 'sobre-mi', metodologia: 'cursos', web: 'desarrollo-web', apoyo: 'apoyo-academico' };
  /* ----------------------------------------------------- */

  var paneles = [].slice.call(document.querySelectorAll('.panel'));
  var pestanas = [].slice.call(document.querySelectorAll('.pestana'));

  function existe(id) { return paneles.some(function (p) { return p.id === id; }); }
  function idDesdeHash() {
    var id = location.hash.slice(1);
    id = ALIAS[id] || id;
    return existe(id) ? id : PESTANA_INICIAL;
  }

  function activar(id) {
    paneles.forEach(function (p) { p.classList.toggle('is-activa', p.id === id); });
    pestanas.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = document.getElementById(id).getAttribute('data-titulo');
    window.scrollTo(0, 0);
  }

  function irA(id, guardar) {
    if (guardar && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    if (document.getElementById(id).classList.contains('is-activa')) { window.scrollTo(0, 0); return; }
    var cambiar = function () { activar(id); };
    if (window.OCSLoader) window.OCSLoader.transicion(cambiar); else cambiar();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var id = a.getAttribute('href').slice(1);
    id = ALIAS[id] || id;
    if (!existe(id)) return;
    e.preventDefault();
    irA(id, true);
  });
  window.addEventListener('popstate', function () { irA(idDesdeHash(), false); });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  activar(idDesdeHash());
  window.addEventListener('load', function () { if (location.hash) window.scrollTo(0, 0); });

  /* ---- Aviso de cookies: guarda la respuesta para no volver a preguntar ---- */
  var aviso = document.getElementById('aviso-cookies');
  if (aviso) {
    var previa = null;
    try { previa = localStorage.getItem('ocsCookieConsent'); } catch (e) { previa = 'n/a'; }
    aviso.hidden = !!previa;
    aviso.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cookies]');
      if (!b) return;
      try { localStorage.setItem('ocsCookieConsent', b.getAttribute('data-cookies') === 'aceptar' ? 'all' : 'rejected'); } catch (err) { /* modo privado */ }
      aviso.hidden = true;
    });
  }
})();
