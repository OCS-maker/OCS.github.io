/* ==========================================================================
   OCS · LOGO DIBUJADO CON SERIES DE FOURIER  (fourier.js)
   --------------------------------------------------------------------------
   El contorno del logo se descompuso en círculos que giran. Cada círculo es
   [vueltas, parte real, parte imaginaria]; al sumarlos, la punta del último
   recorre la letra. Con pocos círculos la forma es burda; con más, exacta.

   En la página:  <canvas data-fourier>, <input data-fourier-circulos>,
                  <output data-fourier-valor> y <button data-fourier-repetir>
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var DURACION_MS = 5200;   // tiempo que tarda en dibujar el logo
  var MUESTRAS = 480;       // puntos por trazo (más = curvas más suaves)
  /* ----------------------------------------------------- */

  var DATOS = {"w":904,"h":312,"trazos":[{"c":[174.6,155.5],"k":[[-1,-18.44,-160.96],[1,-0.79,6.81],[-3,0.79,2.21],[3,-0.27,0.73],[-5,0.23,0.35],[2,-0.04,0.17],[5,-0.06,0.11],[-4,0.05,0.07],[-7,0.04,0.05],[-2,-0.05,0.03],[7,-0.03,0.03],[9,-0.02,0.02],[-11,0.02,0.01],[4,0.02,-0.0],[-6,-0.02,-0.0],[6,-0.0,-0.02],[11,-0.02,0.0],[8,0.01,-0.0],[-8,-0.01,-0.01],[-13,0.01,-0.0],[-9,0.01,0.0],[-10,-0.01,-0.0],[12,0.01,-0.0],[-49,0.01,-0.0],[47,-0.01,-0.0],[13,-0.01,-0.0],[-14,-0.01,-0.0],[40,0.01,0.0],[-15,0.01,-0.0],[-42,-0.0,0.0],[27,-0.0,-0.0],[10,-0.0,-0.0],[36,0.0,-0.0],[28,0.0,-0.0],[22,-0.0,-0.0],[26,-0.0,-0.0],[37,0.0,-0.0],[17,-0.0,-0.0],[-38,-0.0,-0.0],[-28,0.0,-0.0],[19,-0.0,0.0],[-24,0.0,-0.0],[32,0.0,0.0],[-30,-0.0,-0.0],[50,0.0,0.0],[-29,0.0,-0.0],[-34,-0.0,0.0],[31,-0.0,0.0],[14,-0.0,0.0],[-52,-0.0,0.0],[-21,0.0,0.0],[30,-0.0,-0.0],[-39,-0.0,-0.0],[61,0.0,-0.0],[-33,0.0,0.0],[-19,0.0,-0.0],[-16,0.0,-0.0],[41,0.0,-0.0],[-37,-0.0,-0.0],[21,0.0,-0.0],[-23,-0.0,-0.0],[-63,-0.0,-0.0],[-36,-0.0,-0.0],[-56,0.0,-0.0],[46,0.0,0.0],[54,-0.0,-0.0],[34,-0.0,-0.0],[35,-0.0,-0.0],[-43,-0.0,-0.0],[116,0.0,-0.0],[-32,0.0,-0.0],[-118,-0.0,-0.0],[70,0.0,-0.0],[-72,-0.0,-0.0],[-48,-0.0,0.0],[-94,-0.0,-0.0],[56,-0.0,0.0],[18,-0.0,-0.0],[-76,-0.0,0.0],[92,0.0,-0.0]]},{"c":[175.4,155.6],"k":[[1,-13.29,-126.65],[-1,1.69,-14.65],[3,-1.58,-4.65],[5,-0.1,-0.27],[-3,-0.15,0.18],[-2,-0.22,-0.06],[-5,-0.09,0.18],[7,0.09,0.1],[4,0.1,-0.06],[-7,-0.06,0.07],[9,0.07,0.05],[-4,0.0,0.07],[-9,-0.03,0.02],[2,-0.04,0.01],[11,0.03,0.01],[6,0.02,0.03],[-6,-0.01,0.02],[8,0.01,0.02],[-11,-0.01,0.01],[-13,-0.01,0.0],[13,0.01,0.01],[15,0.01,0.0],[-15,-0.01,-0.01],[10,0.01,0.0],[-12,-0.0,-0.01],[-8,-0.01,0.0],[17,0.0,-0.01],[12,0.0,0.01],[-20,0.0,-0.01],[14,0.0,-0.01],[-17,-0.01,-0.0],[-16,-0.0,-0.01],[19,0.01,-0.0],[18,0.0,-0.01],[-10,-0.0,0.01],[22,-0.0,-0.0],[-23,-0.0,0.0],[-35,0.0,0.0],[27,0.0,-0.0],[21,0.0,0.0],[32,0.0,0.0],[-39,0.0,-0.0],[39,0.0,0.0],[-19,-0.0,0.0],[20,0.0,0.0],[37,-0.0,0.0],[25,0.0,0.0],[-68,0.0,0.0],[-26,0.0,-0.0],[-42,0.0,-0.0],[-18,-0.0,0.0],[28,-0.0,-0.0],[-30,-0.0,0.0],[-25,-0.0,-0.0],[-47,0.0,-0.0],[-38,-0.0,-0.0],[44,-0.0,-0.0],[62,-0.0,-0.0],[49,-0.0,0.0],[-62,-0.0,0.0],[-64,0.0,-0.0],[41,-0.0,-0.0],[-29,-0.0,-0.0],[-86,-0.0,0.0],[40,0.0,-0.0],[-32,0.0,-0.0],[66,-0.0,-0.0],[84,-0.0,0.0],[70,-0.0,0.0],[-54,0.0,0.0],[88,0.0,0.0],[56,0.0,0.0],[-14,-0.0,0.0],[-60,0.0,-0.0],[46,-0.0,0.0],[64,0.0,0.0],[-56,0.0,0.0],[114,-0.0,0.0],[34,-0.0,-0.0],[-135,-0.0,-0.0]]},{"c":[499.2,155.6],"k":[[-1,-55.56,-70.72],[-2,18.67,-64.86],[2,17.6,56.35],[1,31.87,-45.76],[3,-26.37,-11.25],[-3,22.08,-9.24],[-4,-8.91,-6.2],[5,1.36,-5.78],[-6,-4.19,4.15],[6,2.02,4.83],[-5,-1.62,-4.3],[4,3.85,-0.16],[-8,1.94,3.26],[8,-2.37,0.22],[-10,2.18,-0.72],[-7,-2.04,0.62],[-12,-0.13,-1.35],[10,-0.35,-1.27],[11,0.83,0.42],[-9,0.28,0.88],[13,-0.09,0.87],[9,0.63,-0.52],[-14,-0.73,-0.18],[15,-0.73,0.01],[12,0.63,-0.23],[17,-0.13,-0.58],[-15,0.22,0.43],[-13,-0.43,0.22],[19,0.41,-0.21],[-16,-0.29,0.34],[-17,0.42,-0.13],[-11,0.06,-0.37],[-19,-0.04,-0.36],[21,0.2,0.3],[14,0.01,0.34],[7,-0.25,0.08],[22,-0.23,0.11],[-24,0.08,-0.24],[24,-0.12,-0.22],[-21,-0.24,-0.04],[-18,0.05,0.24],[-26,-0.2,-0.14],[23,-0.18,0.14],[-22,0.23,-0.01],[26,0.17,-0.13],[20,0.1,0.19],[-28,-0.16,0.14],[-33,-0.16,-0.13],[-35,-0.15,0.12],[-31,0.08,-0.17],[-20,0.13,0.13],[28,0.12,0.11],[-37,0.07,0.15],[-30,0.08,0.13],[-29,0.15,0.02],[16,-0.13,-0.07],[-23,-0.08,0.11],[18,0.12,-0.07],[-39,0.13,-0.02],[25,-0.07,-0.09],[30,-0.06,0.1],[-27,0.04,0.1],[-32,0.09,-0.04],[-41,0.02,-0.1],[-42,-0.07,0.05],[-44,0.03,0.08],[-40,-0.06,-0.06],[-25,-0.01,0.08],[44,-0.08,0.0],[42,-0.01,0.08],[-46,0.07,-0.01],[40,0.07,0.02],[32,-0.07,-0.02],[33,0.07,-0.01],[-62,-0.05,-0.05],[-60,0.03,-0.06],[35,0.01,0.06],[46,-0.01,-0.06],[-58,0.06,0.02],[-51,0.05,0.02]]},{"c":[780.8,155.9],"k":[[-1,-39.57,-78.16],[1,37.58,-41.59],[-3,11.47,-54.18],[3,-18.59,36.41],[5,2.61,-13.94],[-5,0.53,-10.66],[-2,-5.37,4.1],[7,1.54,5.78],[-9,0.15,5.03],[2,0.38,-4.94],[-7,-3.58,2.74],[4,-0.74,4.32],[-4,-2.86,-1.38],[9,-1.78,-1.24],[6,0.08,-2.02],[-11,1.83,0.54],[-13,0.51,-1.4],[13,1.22,-0.7],[15,0.2,1.22],[-6,0.75,-0.91],[8,-0.05,1.04],[-15,-0.76,-0.55],[17,-0.71,0.16],[10,-0.01,-0.58],[21,0.35,-0.47],[19,-0.4,-0.42],[-17,-0.42,0.36],[-10,0.28,0.44],[23,0.4,0.24],[-8,0.41,-0.13],[11,-0.11,-0.39],[25,-0.11,0.34],[14,0.26,-0.22],[-19,0.16,0.27],[12,-0.16,0.25],[27,-0.28,-0.03],[16,-0.11,0.19],[29,-0.02,-0.22],[-31,-0.19,0.07],[-33,0.02,0.2],[-35,0.2,0.02],[-37,0.06,-0.18],[-29,-0.09,-0.16],[-39,-0.15,-0.09],[-21,0.14,-0.09],[-27,0.13,-0.09],[31,0.15,-0.03],[-41,-0.11,0.11],[-43,0.07,0.1],[18,0.05,-0.12],[-14,-0.03,-0.12],[-12,-0.0,0.11],[-45,0.1,-0.04],[20,-0.08,0.07],[33,0.03,0.1],[49,-0.03,0.09],[47,0.08,0.04],[-25,0.06,0.07],[51,-0.09,-0.01],[45,0.06,-0.07],[53,-0.01,-0.08],[43,-0.06,-0.06],[-47,-0.02,-0.08],[55,0.07,-0.03],[-16,-0.04,-0.06],[57,0.04,0.06],[41,-0.05,0.04],[22,0.01,-0.06],[-65,-0.04,0.04],[-63,-0.05,-0.03],[-67,0.03,0.05],[-69,0.05,-0.02],[35,-0.05,0.01],[59,-0.04,0.03],[-71,-0.01,-0.05],[-49,-0.05,0.01],[-61,0.02,-0.05],[-23,-0.05,-0.01],[-73,-0.05,-0.0],[39,0.03,0.03]]}]};

  var canvas = document.querySelector('[data-fourier]');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var control = document.querySelector('[data-fourier-circulos]');
  var valor = document.querySelector('[data-fourier-valor]');
  var repetir = document.querySelector('[data-fourier-repetir]');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAU = Math.PI * 2;
  var n = +control.value, contornos = [], avance = 1, relleno = 1, cuadro = 0, empezo = false;
  var ancho = 0, alto = 0, escala = 1, ox = 0, oy = 0;

  // Punto del trazo en el instante t (0 a 1). Con "cadena" guarda cada círculo.
  function punto(trazo, t, cadena) {
    var x = trazo.c[0], y = trazo.c[1];
    for (var i = 0; i < n && i < trazo.k.length; i++) {
      var k = trazo.k[i], a = TAU * k[0] * t, co = Math.cos(a), se = Math.sin(a);
      if (cadena) cadena.push(x, y, Math.hypot(k[1], k[2]));
      x += k[1] * co - k[2] * se;
      y += k[1] * se + k[2] * co;
    }
    if (cadena) cadena.push(x, y, 0);
    return [x, y];
  }
  function calcular() {
    contornos = DATOS.trazos.map(function (tr) {
      var p = [];
      for (var i = 0; i <= MUESTRAS; i++) p.push(punto(tr, i / MUESTRAS));
      return p;
    });
  }

  function medir() {
    var w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    if (!w) return false;
    if (w !== ancho || h !== alto) {
      ancho = w; alto = h;
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      escala = Math.min(w * 0.94 / DATOS.w, h * 0.80 / DATOS.h);
      ox = (w - DATOS.w * escala) / 2; oy = (h - DATOS.h * escala) / 2;
    }
    return true;
  }

  function trazar(p, hasta) {
    ctx.moveTo(ox + p[0][0] * escala, oy + p[0][1] * escala);
    for (var i = 1; i <= hasta; i++) ctx.lineTo(ox + p[i][0] * escala, oy + p[i][1] * escala);
  }

  function dibujar() {
    if (!medir()) return;
    ctx.clearRect(0, 0, ancho, alto);
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.lineJoin = 'round';
    var hasta = Math.floor(avance * MUESTRAS);

    // Letra terminada: relleno
    if (relleno > 0) {
      ctx.globalAlpha = relleno;
      ctx.beginPath();
      contornos.forEach(function (p) { trazar(p, MUESTRAS); });
      ctx.fill('evenodd');
    }
    // Círculos y radios
    var fase = avance < 1 ? avance : 0.115, tenue = avance < 1 ? 1 : 0.62;
    DATOS.trazos.forEach(function (tr) {
      var c = [], i; punto(tr, fase, c);
      ctx.lineWidth = 1;
      for (i = 0; i < c.length - 3; i += 3) {
        var r = c[i + 2] * escala;
        if (r < 0.8) continue;
        ctx.globalAlpha = tenue * (i ? 0.38 : 0.55);
        ctx.beginPath(); ctx.arc(ox + c[i] * escala, oy + c[i + 1] * escala, r, 0, TAU); ctx.stroke();
      }
      if (avance < 1) {
        ctx.globalAlpha = 0.8; ctx.beginPath();
        for (i = 0; i < c.length; i += 3) ctx.lineTo(ox + c[i] * escala, oy + c[i + 1] * escala);
        ctx.stroke();
        ctx.globalAlpha = 1; ctx.beginPath();
        ctx.arc(ox + c[c.length - 3] * escala, oy + c[c.length - 2] * escala, 4, 0, TAU); ctx.fill();
      }
    });
    // Contorno recorrido
    if (avance < 1) {
      ctx.globalAlpha = 1; ctx.lineWidth = Math.max(1.5, 3 * escala);
      ctx.beginPath(); contornos.forEach(function (p) { trazar(p, hasta); }); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function terminar() { cancelAnimationFrame(cuadro); cuadro = 0; avance = 1; relleno = 1; dibujar(); }

  function animar() {
    cancelAnimationFrame(cuadro);
    if (quieto) return terminar();
    var inicio = 0;
    avance = 0; relleno = 0;
    cuadro = requestAnimationFrame(function paso(ahora) {
      inicio = inicio || ahora;
      var t = (ahora - inicio) / DURACION_MS;
      if (!canvas.clientWidth) return terminar();         // cambió de pestaña: no gastar batería
      if (t < 1) avance = t < 0.5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2;
      else { avance = 1; relleno = Math.min(1, (t - 1) * DURACION_MS / 450); }
      dibujar();
      if (relleno < 1) cuadro = requestAnimationFrame(paso); else cuadro = 0;
    });
  }

  control.addEventListener('input', function () {
    n = +control.value;
    valor.textContent = n;
    calcular();
    terminar();
  });
  repetir.addEventListener('click', animar);
  if (window.ResizeObserver) new ResizeObserver(function () { if (!cuadro) dibujar(); }).observe(canvas);

  calcular();
  // Empieza cuando se quita la pantalla de carga y la portada está a la vista
  function arrancar() { if (!empezo && canvas.clientWidth) { empezo = true; animar(); } }
  document.addEventListener('ocs:visible', arrancar);
})();
