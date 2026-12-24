/* ==========================================================================
   OCS · FONDO CON ONDAS  (fondo.js)
   --------------------------------------------------------------------------
   Pliegues de luz que se mueven despacio detrás de toda la página.
   Los dibuja la tarjeta gráfica (WebGL). Si el equipo no puede, queda el
   desvanecido fijo de ocs.css.

   Los colores de cada tema están en assets/css/ocs.css, sección 2:
     --onda      color de los pliegues
     --onda-luz  color del filo iluminado
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- CONFIG · edita aquí ---------------- */
  var VELOCIDAD = 1;       // 0.5 = más lento, 2 = más rápido
  var BRILLO = 0.7;        // 0 = negro, 1 = más luz. Muy alto dificulta leer los textos
  var CUADROS = 30;        // cuadros por segundo (más = más fluido, pero gasta más batería)
  /* ----------------------------------------------------- */

  var html = document.documentElement;
  var lienzo = document.createElement('canvas');
  lienzo.className = 'fondo-ondas';
  lienzo.setAttribute('aria-hidden', 'true');
  var gl = lienzo.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return;

  var VERTICES = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
  var PIXELES = [
    'precision highp float;',
    'uniform vec2 tam; uniform float t, brillo; uniform vec3 base, onda, luz;',
    'float l = 0.;',                                    // luz acumulada
    // Un pliegue: filo curvo, claro junto al filo y oscuro al alejarse.
    // x = posición, a = qué tanto se curva, f = fase, lado = hacia dónde cae la tela
    'void pliegue(vec2 q, float x, float a, float f, float lado, float caida, float fuerza) {',
    '  float u = q.y * 3.1 + f + t * .21, v = q.y * 5.3 - f * 1.7 - t * .16;',
    '  float c = x + a * sin(u) + a * .34 * sin(v) + .05 * sin(t * .13 + f);',
    '  float dc = a * 3.1 * cos(u) + a * .34 * 5.3 * cos(v);',
    '  float d = lado * (q.x - c) / sqrt(1. + dc * dc);',
    '  float g = .5 + .5 * sin(q.y * 2.3 + f * 2.1 + t * .27);',        // la luz recorre el filo
    '  float tela = exp(-max(d, 0.) * caida) * (.18 + .82 * g);',
    '  float ancho = d - .34 - .06 * sin(t * .19 + f);',
    '  tela += .42 * (1. - g * .6) * exp(-ancho * ancho * 60.);',        // brillo ancho en la caída de la tela
    '  l = mix(l * (1. - .5 * exp(min(d, 0.) * 9.)), tela * fuerza, smoothstep(-.003, .003, d));',
    '  l += .5 * g * g * fuerza * exp(-abs(d) * 170.);',                 // filo fino
    '}',
    'void main() {',
    '  vec2 uv = gl_FragCoord.xy / tam; float w = clamp(tam.x / tam.y, .62, 1.9);',
    '  vec2 q = vec2((uv.x - .5) * w, uv.y - .5);',
    '  q.x += q.y * .28;',                                               // inclina los pliegues
    '  pliegue(q, w * .30, .15, 0.4, -1., 3.4, .62);',
    '  pliegue(q, -w * .12, .17, 2.6, 1., 4.2, .8);',
    '  pliegue(q, -w * .36, .13, 4.4, -1., 3.6, .95);',
    '  pliegue(q, w * .44, .12, 5.6, 1., 4.6, .75);',
    '  l *= brillo;',
    '  vec3 c = mix(base, onda, smoothstep(0., .75, l)) + luz * .2 * smoothstep(.4, 1.1, l);',
    '  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;',  // evita franjas en lo oscuro
    '  gl_FragColor = vec4(c, 1.);',
    '}'
  ].join('\n');

  function compilar(tipo, codigo) { var s = gl.createShader(tipo); gl.shaderSource(s, codigo); gl.compileShader(s); return s; }
  var u, escala = 0.5, w = 0, h = 0;
  function preparar() {
    var prog = gl.createProgram();
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERTICES));
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, PIXELES));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
    u = {};
    ['tam', 't', 'brillo', 'base', 'onda', 'luz'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1f(u.brillo, BRILLO);
    w = 0; medir(); colorear();
    return true;
  }
  function medir() {
    var nw = Math.max(1, Math.round(lienzo.clientWidth * escala)), nh = Math.max(1, Math.round(lienzo.clientHeight * escala));
    if (nw === w && nh === h) return;
    w = lienzo.width = nw; h = lienzo.height = nh;
    gl.viewport(0, 0, w, h); gl.uniform2f(u.tam, w, h);
  }
  function colorear() {
    var c = getComputedStyle(html);
    var rgb = function (n) { var x = c.getPropertyValue(n).trim().slice(1); return [0, 2, 4].map(function (i) { return parseInt(x.substr(i, 2), 16) / 255; }); };
    gl.uniform3fv(u.base, rgb('--fondo').map(function (v) { return v * 0.55; }));   // más oscuro que el fondo liso
    gl.uniform3fv(u.onda, rgb('--onda')); gl.uniform3fv(u.luz, rgb('--onda-luz'));
  }

  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tiempo = 8;
  // Al pasar a otra página del sitio, las ondas siguen donde iban
  try { var g = JSON.parse(sessionStorage.getItem('ocsOndas')); if (g && Date.now() - g[1] < 10000) tiempo = g[0] + (quieto ? 0 : (Date.now() - g[1]) / 1000); } catch (e) { /* modo privado */ }
  addEventListener('pagehide', function () { try { sessionStorage.setItem('ocsOndas', JSON.stringify([tiempo, Date.now()])); } catch (e) { /* modo privado */ } });
  var antes = 0, cuadro = 0, lentos = 0, fijo = quieto;
  function dibujar() { gl.uniform1f(u.t, tiempo * VELOCIDAD); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function enExamen() { var v = document.getElementById('vista-examen'); return v && !v.hidden; }   // sin distracciones al contestar
  function paso(ahora) {
    cuadro = requestAnimationFrame(paso);
    var dt = ahora - antes;
    if (dt < 1000 / CUADROS - 4) return;
    antes = ahora;
    if (dt > 400 || enExamen()) return;
    // Si el equipo va lento, baja la resolución; si ni así, deja el fondo quieto
    lentos = dt > 60 ? lentos + 1 : Math.max(0, lentos - 0.5);
    if (lentos > 20) { lentos = 0; if (escala > 0.2) { escala /= 1.6; medir(); } else { fijo = true; parar(); } }
    tiempo += Math.min(dt, 100) / 1000; dibujar();
  }
  function parar() { cancelAnimationFrame(cuadro); cuadro = 0; }
  function arrancar() { if (!cuadro && !fijo && !document.hidden) { antes = performance.now(); cuadro = requestAnimationFrame(paso); } }

  document.body.insertBefore(lienzo, document.body.firstChild);
  if (!preparar()) { lienzo.remove(); return; }
  html.classList.add('con-ondas');
  dibujar(); arrancar();

  addEventListener('resize', function () { medir(); dibujar(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); else arrancar(); });
  new MutationObserver(function () { colorear(); dibujar(); }).observe(html, { attributes: true, attributeFilter: ['data-theme', 'data-examen'] });
  lienzo.addEventListener('webglcontextlost', function (e) { e.preventDefault(); parar(); });
  lienzo.addEventListener('webglcontextrestored', function () { if (preparar()) { dibujar(); arrancar(); } });
})();
