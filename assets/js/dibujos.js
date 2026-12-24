/* ==========================================================================
   OCS · DIBUJOS DINÁMICOS DE CADA SECCIÓN  (dibujos.js)
   --------------------------------------------------------------------------
   1. Herramientas que comparten los dibujos
   2. I   · Desarrollo web   → página en capas:  [data-capas]
   3. II  · Cursos           → superficie en 3D: [data-superficie]
   4. III · Apoyo académico  → Pitágoras, cafeína y péndulo doble: [data-materias]
   5. IV  · Sobre mí         → figuras hechas con 0 y 1: [data-binario]

   Los colores salen del tema (ocs.css: --trazo y --detalle).
   Cada dibujo se detiene cuando no está a la vista, para no gastar batería.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var CAMBIO_MS = 6500;        // cada cuánto cambian solos los dibujos de II, III y IV

  // II · Superficies de Cursos: fórmula que se lee y función z(x, y), con x, y de −3 a 3
  var SUPERFICIES = [
    { formula: 'z = sen x · cos y', z: function (x, y) { return Math.sin(x * 1.5) * Math.cos(y * 1.5) * 0.8; } },
    { formula: 'z = x² − y²', z: function (x, y) { return (x * x - y * y) * 0.15; } },
    { formula: 'z = sen r / r', z: function (x, y) { var r = Math.hypot(x, y) * 3 + 0.001; return Math.sin(r) / r * 2 - 0.4; } },
    { formula: 'z = exp(−x² − y²)', z: function (x, y) { return Math.exp(-(x * x + y * y) * 0.6) * 2 - 0.7; } }
  ];
  // IV · Figuras de Sobre mí: texto que se dibuja (null = logo OCS) y su pie
  var FIGURAS = [
    { texto: null, pie: 'El logo en ceros y unos' },
    { texto: '∫', pie: 'Cálculo' },
    { texto: '</>', letra: '700 300px "Instrument Sans", Arial, sans-serif', pie: 'Programación y sitios web' },
    { texto: 'x²', pie: 'Matemáticas' }
  ];
  /* ----------------------------------------------------- */


  /* ==================== 1. HERRAMIENTAS ==================== */
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAU = Math.PI * 2;
  var tinta = { trazo: '255,255,255', detalle: '155,165,255', fondo: [0, 0, 0], detalleN: [155, 165, 255] };
  function leerTinta() {
    var c = getComputedStyle(document.documentElement);
    var v = function (n) { return c.getPropertyValue(n).trim(); };
    tinta.trazo = v('--trazo'); tinta.detalle = v('--detalle');
    tinta.detalleN = tinta.detalle.split(',').map(Number);
    var h = v('--fondo').slice(1);
    tinta.fondo = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
  }
  leerTinta();
  function suave(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2; }
  function rgba(c, a) { return 'rgba(' + c + ',' + a.toFixed(3) + ')'; }

  /* Prepara un <canvas>: lo mide, lo repite solo mientras se ve y lo vuelve a
     pintar al cambiar de tema. pintar(ctx, ancho, alto, segundos, delta) */
  function lienzo(canvas, pintar) {
    var ctx = canvas.getContext('2d'), w = 0, h = 0, cuadro = 0, visible = false, antes = 0, t = 0;
    function medir() {
      var cw = canvas.clientWidth, ch = canvas.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
      if (!cw) return false;
      if (cw !== w || ch !== h) { w = cw; h = ch; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0); }
      return true;
    }
    function una(dt) { if (medir()) { ctx.clearRect(0, 0, w, h); pintar(ctx, w, h, t, dt); } }
    function paso(ahora) {
      var dt = antes ? Math.min(0.05, (ahora - antes) / 1000) : 0;
      antes = ahora; t += dt; una(dt);
      cuadro = visible && !document.hidden ? requestAnimationFrame(paso) : 0;
    }
    function arrancar() { if (!cuadro && visible && !document.hidden) { antes = 0; if (quieto) una(0); else cuadro = requestAnimationFrame(paso); } }
    new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; arrancar(); }).observe(canvas);
    new ResizeObserver(function () { if (!cuadro) una(0); }).observe(canvas);
    document.addEventListener('visibilitychange', arrancar);
    document.addEventListener('ocs:tema', function () { leerTinta(); if (!cuadro) una(0); });
    return { repintar: function () { if (!cuadro) una(0); } };
  }

  /* Botones que eligen qué se dibuja. Cambian solos hasta que alguien toca uno. */
  function selector(caja, total, alElegir) {
    var botones = [].slice.call(caja.querySelectorAll('[data-ver]')), actual = 0, reloj = 0;
    function elegir(i) {
      actual = i;
      botones.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      alElegir(i);
    }
    botones.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(reloj); elegir(i); }); });
    if (!quieto) reloj = setInterval(function () { if (caja.offsetParent && !document.hidden) elegir((actual + 1) % total); }, CAMBIO_MS);
    elegir(0);
  }


  /* ==================== 2. I · PÁGINA EN CAPAS ==================== */
  // Cuatro láminas apiladas en 3D. El deslizador las separa o las junta.
  var capas = document.querySelector('[data-capas]');
  if (capas) {
    var escena = capas.querySelector('.capas__escena'), rango = capas.querySelector('input');
    var poner = function () { escena.style.setProperty('--s', rango.value / 100); };
    rango.addEventListener('input', function () { escena.classList.add('sin-espera'); poner(); });
    // El cursor inclina la página
    if (!quieto && matchMedia('(hover: hover)').matches) {
      capas.addEventListener('pointermove', function (e) {
        var b = capas.getBoundingClientRect();
        escena.style.setProperty('--gx', ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
        escena.style.setProperty('--gy', ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
      });
      capas.addEventListener('pointerleave', function () { escena.style.setProperty('--gx', 0); escena.style.setProperty('--gy', 0); });
    }
    // Empieza junta y se abre cuando aparece
    new IntersectionObserver(function (e, o) {
      if (!e[0].isIntersecting) return;
      o.disconnect(); setTimeout(poner, quieto ? 0 : 500);
    }, { threshold: 0.3 }).observe(capas);
  }


  /* ==================== 3. II · SUPERFICIE EN 3D ==================== */
  var sup = document.querySelector('[data-superficie]');
  if (sup) {
    var N = 26, colores = null, claveColor = '', desde = null, hacia = null, mezcla = 1, giro = 0.7, alza = 0.62, arrastre = null;
    var formula = sup.querySelector('[data-formula]'), lienzoSup = sup.querySelector('canvas');
    var malla = function (f) {
      var m = new Float32Array((N + 1) * (N + 1));
      for (var i = 0; i <= N; i++) for (var j = 0; j <= N; j++) m[i * (N + 1) + j] = f(i / N * 6 - 3, j / N * 6 - 3);
      return m;
    };
    var alturas = function () {                       // altura actual, a media transformación
      var k = suave(mezcla), m = new Float32Array(hacia.length);
      for (var i = 0; i < m.length; i++) m[i] = desde[i] + (hacia[i] - desde[i]) * k;
      return m;
    };
    var orden = [];
    for (var q = 0; q < N * N; q++) orden.push({ i: Math.floor(q / N), j: q % N, d: 0 });

    var pinturaSup = lienzo(lienzoSup, function (ctx, w, h, t, dt) {
      if (mezcla < 1) mezcla = quieto ? 1 : Math.min(1, mezcla + dt / 1.1);
      if (!arrastre) giro += dt * 0.16;
      var z = mezcla < 1 ? alturas() : hacia, M = N + 1, px = new Float32Array(M * M), py = new Float32Array(M * M), pd = new Float32Array(M * M);
      var cg = Math.cos(giro), sg = Math.sin(giro), ca = Math.cos(alza), sa = Math.sin(alza), e = Math.min(w / 9.6, h / 6.4);
      for (var i = 0; i < M; i++) for (var j = 0; j < M; j++) {
        var k = i * M + j, x = i / N * 6 - 3, y = j / N * 6 - 3;
        var X = x * cg - y * sg, Y = x * sg + y * cg, f = 11 / (11 + Y * ca - z[k] * sa);
        px[k] = w / 2 + X * f * e; py[k] = h * 0.52 + (Y * sa * -1 - z[k] * ca) * f * e; pd[k] = Y;
      }
      // De atrás hacia adelante, para que lo cercano tape a lo lejano
      orden.forEach(function (c) { c.d = pd[c.i * M + c.j] + pd[(c.i + 1) * M + c.j + 1]; });
      orden.sort(function (a, b) { return b.d - a.d; });
      ctx.lineWidth = 1; ctx.lineJoin = 'round';
      if (claveColor !== tinta.detalle + tinta.fondo) {     // 24 tonos listos por tema: así no se calculan en cada cuadro
        claveColor = tinta.detalle + tinta.fondo; colores = [];
        for (var n = 0; n < 24; n++) {
          var s0 = n / 23, l = s0 * s0 * 0.75;
          colores.push(['rgb(' + tinta.fondo.map(function (v, m) { return Math.round(v + (tinta.detalleN[m] - v) * l); }).join() + ')', rgba(tinta.trazo, 0.16 + s0 * 0.55)]);
        }
      }
      orden.forEach(function (c) {
        var a = c.i * M + c.j, b = a + M, tono = colores[Math.round(23 * Math.max(0, Math.min(1, (z[a] + z[b + 1] + 2) / 4)))];
        ctx.beginPath(); ctx.moveTo(px[a], py[a]); ctx.lineTo(px[b], py[b]); ctx.lineTo(px[b + 1], py[b + 1]); ctx.lineTo(px[a + 1], py[a + 1]); ctx.closePath();
        ctx.fillStyle = tono[0]; ctx.fill();
        ctx.strokeStyle = tono[1]; ctx.stroke();
      });
    });
    selector(sup, SUPERFICIES.length, function (i) {
      desde = hacia ? alturas() : malla(function () { return 0; });
      hacia = malla(SUPERFICIES[i].z); mezcla = quieto ? 1 : 0;
      formula.textContent = SUPERFICIES[i].formula;
      pinturaSup.repintar();
    });
    // Arrastrar para girar (en celular, solo de lado: hacia abajo sigue bajando la página)
    lienzoSup.addEventListener('pointerdown', function (e) { arrastre = [e.clientX, e.clientY]; lienzoSup.setPointerCapture(e.pointerId); });
    lienzoSup.addEventListener('pointermove', function (e) {
      if (!arrastre) return;
      giro += (e.clientX - arrastre[0]) * 0.008;
      alza = Math.max(0.2, Math.min(1.3, alza + (e.clientY - arrastre[1]) * 0.006));
      arrastre = [e.clientX, e.clientY]; pinturaSup.repintar();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { lienzoSup.addEventListener(n, function () { arrastre = null; }); });
  }


  /* ==================== 4. III · MATEMÁTICAS, QUÍMICA Y FÍSICA ==================== */
  var mat = document.querySelector('[data-materias]');
  if (mat) {
    var modo = 0, tiempo = 0, entrada = 1, pie = mat.querySelector('[data-pie]');
    var PIES = [
      'Teorema de Pitágoras: al mover los triángulos, el hueco c² se vuelve a² más b².',
      'Cafeína, C₈H₁₀N₄O₂: la molécula de las noches de estudio.',
      'Péndulo doble: dos salidas casi iguales terminan en caminos distintos.'
    ];

    /* --- Matemáticas: demostración de Pitágoras --- */
    var pitagoras = function (ctx, w, h) {
      var a = 3, b = 4.4, S = a + b, e = Math.min(w, h) * 0.8 / S, ox = (w - S * e) / 2, oy = (h - S * e) / 2;
      var c = quieto ? 0 : tiempo % 9, k = c < 1.6 ? 0 : c < 3.4 ? suave((c - 1.6) / 1.8) : c < 6.2 ? 1 : c < 8 ? 1 - suave((c - 6.2) / 1.8) : 0;
      var P = function (x, y) { return [ox + x * e, oy + y * e]; };
      var tri = [[[0, 0], [a, 0], [0, b], [0, 0]], [[S, 0], [S, a], [a, 0], [0, b]], [[S, S], [b, S], [S, a], [-b, -a]], [[0, S], [0, b], [b, S], [a, 0]]];
      ctx.lineJoin = 'round'; ctx.lineWidth = 1.5;
      ctx.strokeStyle = rgba(tinta.trazo, 0.5); ctx.strokeRect(ox, oy, S * e, S * e);
      var hueco = function (v, alfa, texto) {
        if (alfa <= 0) return;
        ctx.beginPath(); v.forEach(function (p) { var q = P(p[0], p[1]); ctx.lineTo(q[0], q[1]); }); ctx.closePath();
        ctx.fillStyle = rgba(tinta.detalle, 0.9 * alfa); ctx.fill();
        var m = v.reduce(function (s, p) { return [s[0] + p[0] / 4, s[1] + p[1] / 4]; }, [0, 0]), q = P(m[0], m[1]);
        ctx.fillStyle = 'rgba(' + tinta.fondo + ',' + alfa + ')'; ctx.font = '500 ' + Math.round(e * 1.15) + 'px "Bodoni Moda", Georgia, serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(texto, q[0], q[1]);
      };
      hueco([[a, 0], [S, a], [b, S], [0, b]], 1 - k * 4, 'c²');
      hueco([[a, 0], [S, 0], [S, b], [a, b]], k * 4 - 3, 'b²');
      hueco([[0, b], [a, b], [a, S], [0, S]], k * 4 - 3, 'a²');
      tri.forEach(function (t) {
        ctx.beginPath();
        for (var i = 0; i < 3; i++) { var q = P(t[i][0] + t[3][0] * k, t[i][1] + t[3][1] * k); ctx.lineTo(q[0], q[1]); }
        ctx.closePath(); ctx.fillStyle = rgba(tinta.trazo, 0.13); ctx.fill(); ctx.strokeStyle = rgba(tinta.trazo, 0.95); ctx.stroke();
      });
    };

    /* --- Química: molécula de cafeína [elemento, x, y, z] --- */
    var AT = [['O', .47, 2.569, 0], ['O', -3.127, -.444, 0], ['N', -.969, -1.313, 0], ['N', 2.218, .141, 0], ['N', -1.348, 1.08, 0], ['N', 1.412, -1.937, 0], ['C', .858, .259, 0], ['C', .39, -1.026, 0], ['C', .031, 1.422, 0], ['C', -1.906, -.25, 0], ['C', 2.503, -1.2, 0], ['C', -1.428, -2.696, 0], ['C', 3.193, 1.206, 0], ['C', -2.297, 2.188, 0], ['H', 3.516, -1.579, 0], ['H', -1.045, -3.197, -.894], ['H', -2.519, -2.76, 0], ['H', -1.045, -3.196, .896], ['H', 4.199, .78, 0], ['H', 3.047, 1.809, -.899], ['H', 3.047, 1.808, .9], ['H', -1.809, 3.165, 0], ['H', -2.932, 2.103, .888], ['H', -2.935, 2.102, -.885]];
    var EN = [];
    AT.forEach(function (p, i) { AT.forEach(function (o, j) { if (j > i && Math.hypot(p[1] - o[1], p[2] - o[2], p[3] - o[3]) < (p[0] === 'H' || o[0] === 'H' ? 1.25 : 1.6)) EN.push([i, j]); }); });
    var RADIO = { C: .36, N: .38, O: .4, H: .22 };
    var cafeina = function (ctx, w, h) {
      var g = tiempo * 0.55 + 0.5, u = 0.42, e = Math.min(w / 10, h / 8.8), cg = Math.cos(g), sg = Math.sin(g), cu = Math.cos(u), su = Math.sin(u);
      var pt = AT.map(function (p) {
        var x = p[1] * cg + p[3] * sg, z = -p[1] * sg + p[3] * cg, y = p[2] * cu - z * su; z = p[2] * su + z * cu;
        var f = 12 / (12 - z); return { x: w / 2 + x * e * f, y: h / 2 - y * e * f, z: z, r: RADIO[p[0]] * e * f, t: p[0] };
      });
      var cosas = EN.map(function (b) { return { z: (pt[b[0]].z + pt[b[1]].z) / 2 - 0.2, b: b }; }).concat(pt.map(function (p) { return { z: p.z, p: p }; }));
      cosas.sort(function (m, n) { return m.z - n.z; });
      cosas.forEach(function (c) {
        var luz = 0.35 + 0.65 * Math.max(0, Math.min(1, (c.z + 4) / 8));
        if (c.b) {
          var A = pt[c.b[0]], B = pt[c.b[1]];
          ctx.lineCap = 'round'; ctx.lineWidth = e * 0.13; ctx.strokeStyle = rgba(tinta.trazo, luz * 0.75);
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); return;
        }
        var p = c.p, lleno = p.t === 'N' || p.t === 'O';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fillStyle = 'rgb(' + tinta.fondo + ')'; ctx.fill();
        ctx.fillStyle = rgba(lleno ? tinta.detalle : tinta.trazo, lleno ? luz : p.t === 'H' ? luz : luz * 0.2); ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = rgba(lleno ? tinta.detalle : tinta.trazo, luz); ctx.stroke();
        if (p.t !== 'H') {
          ctx.fillStyle = lleno ? 'rgb(' + tinta.fondo + ')' : rgba(tinta.trazo, luz); ctx.font = '600 ' + Math.round(p.r) + 'px "Instrument Sans", sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.t, p.x, p.y + 1);
        }
      });
    };

    /* --- Física: péndulo doble (Runge-Kutta de orden 4) --- */
    var pend = [], reiniciar = function () { pend = [0, 0.012].map(function (d) { return { s: [2.2 + d, 2.6, 0, 0], ruta: [] }; }); };
    var deriva = function (s) {                      // masas y largos iguales a 1
      var g = 9.8, d = s[0] - s[1], den = 3 - Math.cos(2 * d);
      return [s[2], s[3],
        (-3 * g * Math.sin(s[0]) - g * Math.sin(s[0] - 2 * s[1]) - 2 * Math.sin(d) * (s[3] * s[3] + s[2] * s[2] * Math.cos(d))) / den,
        2 * Math.sin(d) * (2 * s[2] * s[2] + 2 * g * Math.cos(s[0]) + s[3] * s[3] * Math.cos(d)) / den];
    };
    var avanzar = function (s, dt) {
      var mas = function (k, f) { return s.map(function (v, i) { return v + k[i] * f; }); };
      var a = deriva(s), b = deriva(mas(a, dt / 2)), c = deriva(mas(b, dt / 2)), d = deriva(mas(c, dt));
      return s.map(function (v, i) { return v + dt / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]); });
    };
    var pendulo = function (ctx, w, h, dt) {
      var L = Math.min(w, h) * 0.23, ox = w / 2, oy = h * 0.47;
      pend.forEach(function (p, n) {
        var pasos = quieto ? (p.ruta.length ? 0 : 900) : Math.round(dt * 240);
        for (var i = 0; i < pasos; i++) {
          p.s = avanzar(p.s, 1 / 300);
          if (i % 2 === 0) p.ruta.push(Math.sin(p.s[0]) + Math.sin(p.s[1]), Math.cos(p.s[0]) + Math.cos(p.s[1]));
        }
        if (p.ruta.length > 900) p.ruta.splice(0, p.ruta.length - 900);
        var c = n ? tinta.trazo : tinta.detalle, r = p.ruta;
        ctx.lineWidth = n ? 1.2 : 2; ctx.lineCap = 'butt';
        for (var k = 2; k < r.length; k += 16) {      // tramos que se desvanecen
          ctx.strokeStyle = rgba(c, k / r.length * (n ? 0.5 : 0.95)); ctx.beginPath(); ctx.moveTo(ox + r[k - 2] * L, oy + r[k - 1] * L);
          for (var m = k; m < k + 16 && m < r.length; m += 2) ctx.lineTo(ox + r[m] * L, oy + r[m + 1] * L);
          ctx.stroke();
        }
        var x1 = ox + Math.sin(p.s[0]) * L, y1 = oy + Math.cos(p.s[0]) * L, x2 = x1 + Math.sin(p.s[1]) * L, y2 = y1 + Math.cos(p.s[1]) * L;
        ctx.strokeStyle = rgba(tinta.trazo, n ? 0.35 : 0.9); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        [[x1, y1, 7], [x2, y2, 10]].forEach(function (b) { ctx.beginPath(); ctx.arc(b[0], b[1], b[2], 0, TAU); ctx.fillStyle = rgba(c, n ? 0.45 : 1); ctx.fill(); });
      });
      ctx.beginPath(); ctx.arc(ox, oy, 4, 0, TAU); ctx.fillStyle = rgba(tinta.trazo, 1); ctx.fill();
    };
    reiniciar();

    var pinturaMat = lienzo(mat.querySelector('canvas'), function (ctx, w, h, t, dt) {
      tiempo += dt; entrada = Math.min(1, entrada + dt / 0.5);
      ctx.globalAlpha = quieto ? 1 : entrada;
      [pitagoras, cafeina, pendulo][modo](ctx, w, h, dt);
      ctx.globalAlpha = 1;
    });
    selector(mat, 3, function (i) { modo = i; tiempo = 0; entrada = 0; if (i === 2) reiniciar(); pie.textContent = PIES[i]; pinturaMat.repintar(); });
  }


  /* ==================== 5. IV · FIGURAS HECHAS CON 0 Y 1 ==================== */
  var bin = document.querySelector('[data-binario]');
  if (bin) {
    var COLS = 64, FILAS = 54, LOGO = document.querySelector('.logo path').getAttribute('d');
    var pieBin = bin.querySelector('[data-pie]'), lienzoBin = bin.querySelector('canvas'), puntos = [], cursor = null, cacheTinta = '', sellos = [];
    // Casillas de la cuadrícula que ocupa una figura
    var casillas = function (f) {
      var c = document.createElement('canvas'), k = 8, x = c.getContext('2d', { willReadFrequently: true }), l = [];
      c.width = COLS * k; c.height = FILAS * k;
      if (f.texto === null) { var s = c.width * 0.92 / 904; x.setTransform(s, 0, 0, s, c.width * 0.04, (c.height - 312 * s) / 2); x.fill(new Path2D(LOGO), 'evenodd'); }
      else {
        x.textAlign = 'center'; x.textBaseline = 'alphabetic';
        x.font = f.letra || '600 300px "Bodoni Moda", "Cambria Math", Georgia, serif';
        var m = x.measureText(f.texto), an = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, al = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
        var esc = Math.min(c.width * 0.84 / an, c.height * 0.8 / al);
        x.setTransform(esc, 0, 0, esc, c.width / 2, c.height / 2);
        x.fillText(f.texto, (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      }
      var d = x.getImageData(0, 0, c.width, c.height).data;
      for (var i = 0; i < COLS; i++) for (var j = 0; j < FILAS; j++) {
        var suma = 0; for (var a = 1; a < k; a += 2) for (var b = 1; b < k; b += 2) suma += d[((j * k + b) * c.width + i * k + a) * 4 + 3];
        if (suma > 16 * 255 * 0.3) l.push([(i + 0.5) / COLS, (j + 0.5) / FILAS]);
      }
      return l;
    };
    var listas = null, MAXIMO = 0;
    var preparar = function () {
      listas = FIGURAS.map(casillas); MAXIMO = Math.max.apply(null, listas.map(function (l) { return l.length; }));
      while (puntos.length < MAXIMO) puntos.push({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, tx: 0, ty: 0, a: 0, ta: 1, n: Math.random() < 0.5 ? 0 : 1, d: Math.random() });
    };
    var pinturaBin = lienzo(lienzoBin, function (ctx, w, h, t, dt) {
      var tam = Math.min(w / COLS, h / FILAS), ox = (w - tam * COLS) / 2, oy = (h - tam * FILAS) / 2, W = tam * COLS, H = tam * FILAS;
      var clave = tinta.trazo + tinta.detalle + tam;
      if (clave !== cacheTinta) {                    // dibuja una vez el 0 y el 1, y luego los estampa
        cacheTinta = clave;
        sellos = ['0', '1'].map(function (s, i) {
          var c = document.createElement('canvas'), k = 2.5; c.width = c.height = Math.ceil(tam * 1.5 * k);
          var x = c.getContext('2d'); x.fillStyle = 'rgb(' + (i ? tinta.trazo : tinta.detalle) + ')'; x.font = '600 ' + tam * 1.12 * k + 'px ui-monospace, Consolas, Menlo, monospace';
          x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, c.width / 2, c.height / 2); return c;
        });
      }
      puntos.forEach(function (p) {
        if (quieto) { p.x = p.tx; p.y = p.ty; p.a = p.ta; }
        else {
          var fx = (p.tx - p.x) * (26 + p.d * 22), fy = (p.ty - p.y) * (26 + p.d * 22);
          if (cursor) {
            var dx = p.x - (cursor[0] - ox) / W, dy = (p.y - (cursor[1] - oy) / H) * H / W, r = dx * dx + dy * dy;
            if (r < 0.02) { var e = (0.02 - r) * 900; fx += dx * e; fy += dy * e; }
          }
          var roce = Math.exp(-dt * 8); p.vx = (p.vx + fx * dt) * roce; p.vy = (p.vy + fy * dt) * roce;
          p.x += p.vx * dt; p.y += p.vy * dt; p.a += (p.ta - p.a) * Math.min(1, dt * 5);
          if (Math.random() < dt * 0.12) p.n = 1 - p.n;       // de vez en cuando un bit cambia
        }
        if (p.a < 0.02) return;
        ctx.globalAlpha = p.a; ctx.drawImage(sellos[p.n], ox + p.x * W - tam * 0.75, oy + p.y * H - tam * 0.75, tam * 1.5, tam * 1.5);
      });
      ctx.globalAlpha = 1;
    });
    var formar = function (i) {
      if (!listas) preparar();
      var l = listas[i];
      if (!l.length) return;                         // por si una figura queda demasiado delgada
      puntos.forEach(function (p, k) { var c = l[k % l.length]; p.tx = c[0]; p.ty = c[1]; p.ta = k < l.length ? 1 : 0; });
      // Se mezclan para que cada bit viaje a un lugar distinto
      for (var a = puntos.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)), s = puntos[a]; puntos[a] = puntos[b]; puntos[b] = s; }
      pieBin.textContent = FIGURAS[i].pie;
      pinturaBin.repintar();
    };
    lienzoBin.addEventListener('pointermove', function (e) { var b = lienzoBin.getBoundingClientRect(); cursor = [e.clientX - b.left, e.clientY - b.top]; });
    ['pointerleave', 'pointercancel', 'pointerup'].forEach(function (n) { lienzoBin.addEventListener(n, function (e) { if (n !== 'pointerup' || e.pointerType !== 'mouse') cursor = null; }); });
    // Espera las tipografías para que ∫ y </> salgan con la letra del sitio
    (document.fonts && document.fonts.load ? document.fonts.load('600 40px "Bodoni Moda"') : Promise.resolve()).then(function () { selector(bin, FIGURAS.length, formar); }, function () { selector(bin, FIGURAS.length, formar); });
  }
})();
