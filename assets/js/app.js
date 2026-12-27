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
  /* Un enlace puede llevar a una pestaña (#cursos) o a un apartado dentro de ella (#trabajos) */
  function buscar(hash) {
    var id = ALIAS[hash] || hash;
    if (existe(id)) return { panel: id, apartado: null };
    var el = id && document.getElementById(id), panel = el && el.closest('.panel');
    return panel ? { panel: panel.id, apartado: el } : null;
  }
  function desdeHash() { return buscar(location.hash.slice(1)) || { panel: PESTANA_INICIAL, apartado: null }; }
  function subirA(apartado, suave) {
    if (!apartado) { window.scrollTo(0, 0); return; }
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    apartado.scrollIntoView({ behavior: suave && !quieto ? 'smooth' : 'auto', block: 'start' });
  }

  function activar(id, apartado) {
    paneles.forEach(function (p) { p.classList.toggle('is-activa', p.id === id); });
    pestanas.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = document.getElementById(id).getAttribute('data-titulo');
    subirA(apartado, false);
  }

  function irA(destino, guardar) {
    var id = destino.panel, hash = '#' + (destino.apartado ? destino.apartado.id : id);
    if (guardar && location.hash !== hash) history.pushState(null, '', hash);
    if (document.getElementById(id).classList.contains('is-activa')) { subirA(destino.apartado, true); return; }
    var cambiar = function () { activar(id, destino.apartado); };
    if (window.OCSLoader) window.OCSLoader.transicion(cambiar); else cambiar();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var destino = buscar(a.getAttribute('href').slice(1));
    if (!destino) return;
    e.preventDefault();
    irA(destino, true);
  });
  window.addEventListener('popstate', function () { irA(desdeHash(), false); });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var inicial = desdeHash();
  activar(inicial.panel, inicial.apartado);
  window.addEventListener('load', function () { if (location.hash) subirA(desdeHash().apartado, false); });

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
