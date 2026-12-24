/* ==========================================================================
   OCS · SIMULADOR DE EXAMEN DE ADMISIÓN  (simulador.js)
   --------------------------------------------------------------------------
   Lo usa examen_unam.html. Las preguntas NO están aquí: viven en
   assets/js/banco/ (un archivo por materia; lee LEEME.txt).

   Índice:
     1. CONFIG: tipos de examen, áreas, tiempo   ← lo que más vas a cambiar
     2. Figuras (gráficas de algunas preguntas)
     3. Escritura de fórmulas
     4. Armar el examen (sorteo de preguntas)
     5. Guardar el avance en el navegador
     6. Pantalla de inicio
     7. Pantalla del examen y reloj
     8. Resultados y revisión
   ========================================================================== */
(function () {
  'use strict';

  /* ==================== 1. CONFIG · edita aquí ==================== */
  /* Cada examen lleva: nombre, minutos, nota (sale en los resultados) y sus áreas.
     Cada área lleva: nombre completo, corto (para los títulos), ejemplos de carreras
     y preguntas = { archivo del banco: cuántas salen }.
     · Con un + se juntan dos archivos en una sola materia: 'archivo-a+archivo-b': 17
     · El total de preguntas se suma solo.
     · Los colores de cada examen están en assets/css/examen.css, sección 1. */
  const EXAMENES = {
    unam: {
      nombre: 'UNAM',
      minutos: 180,                       // 3 horas
      nota: 'Los aciertos que pide la UNAM cambian cada año según la carrera y el plantel. Compara tu número con el de la tuya.',
      areas: {                            // 120 preguntas en cada área
        1: {
          nombre: 'Área 1. Físico-Matemáticas e Ingenierías', corto: 'Área 1',
          ejemplos: 'Ingenierías, Arquitectura, Actuaría',
          preguntas: { espanol: 18, matematicas: 26, fisica: 16, quimica: 10, biologia: 10, 'historia-universal': 10, 'historia-mexico': 10, literatura: 10, geografia: 10 }
        },
        2: {
          nombre: 'Área 2. Biológicas, Químicas y de la Salud', corto: 'Área 2',
          ejemplos: 'Medicina, Psicología, Química',
          preguntas: { espanol: 18, matematicas: 24, fisica: 12, quimica: 13, biologia: 13, 'historia-universal': 10, 'historia-mexico': 10, literatura: 10, geografia: 10 }
        },
        3: {
          nombre: 'Área 3. Ciencias Sociales', corto: 'Área 3',
          ejemplos: 'Derecho, Administración, Economía',
          preguntas: { espanol: 18, matematicas: 24, fisica: 10, quimica: 10, biologia: 10, 'historia-universal': 14, 'historia-mexico': 14, literatura: 10, geografia: 10 }
        },
        4: {
          nombre: 'Área 4. Humanidades y Artes', corto: 'Área 4',
          ejemplos: 'Letras, Historia, Filosofía',
          preguntas: { espanol: 18, matematicas: 22, fisica: 10, quimica: 10, biologia: 10, 'historia-universal': 10, 'historia-mexico': 10, literatura: 10, geografia: 10, filosofia: 10 }
        }
      }
    },
    ipn: {
      nombre: 'IPN',
      minutos: 180,                       // 3 horas
      nota: 'El IPN no pide un mínimo fijo: ordena a los aspirantes por número de aciertos y el corte de cada carrera cambia cada año.',
      areas: {                            // 140 preguntas en cada área (Guía IPN 2026, nivel superior)
        ingenieria: {
          nombre: 'Ingeniería y Ciencias Físico Matemáticas', corto: 'Ingeniería',
          ejemplos: 'ESIME, ESIA, ESCOM, UPIICSA, ESFM',
          preguntas: { 'ipn-matematicas': 37, 'ipn-escrita': 20, 'ipn-lectora': 20, 'ipn-ingles': 10, 'ipn-historia': 10, 'ipn-biologia-basica': 9, 'ipn-quimica': 17, 'ipn-fisica-ingenieria+ipn-fisica-medica': 17 }
        },
        medicas: {
          nombre: 'Ciencias Médico Biológicas', corto: 'Médico Biológicas',
          ejemplos: 'ESM, ENCB, ENMyH, ESEO, CICS',
          preguntas: { 'ipn-matematicas': 33, 'ipn-escrita': 20, 'ipn-lectora': 20, 'ipn-ingles': 10, 'ipn-historia': 10, 'ipn-biologia-medica+ipn-biologia-basica': 17, 'ipn-quimica': 17, 'ipn-fisica-medica': 13 }
        },
        sociales: {
          nombre: 'Ciencias Sociales y Administrativas', corto: 'Sociales',
          ejemplos: 'ESCA, ESE, EST',
          preguntas: { 'ipn-matematicas': 37, 'ipn-escrita': 20, 'ipn-lectora': 20, 'ipn-ingles': 10, 'ipn-historia': 10, 'ipn-biologia-basica': 9, 'ipn-quimica-sociales': 17, 'ipn-fisica-sociales+ipn-fisica-medica': 17 }
        }
      }
    }
  };
  /* Cada archivo de assets/js/banco/ con el nombre de su materia.
     Si creas un archivo nuevo, agrégalo aquí: se descarga solo cuando su examen lo usa. */
  const MATERIAS = {
    espanol: 'Español', matematicas: 'Matemáticas', fisica: 'Física', quimica: 'Química',
    biologia: 'Biología', 'historia-universal': 'Historia Universal', 'historia-mexico': 'Historia de México', geografia: 'Geografía',
    literatura: 'Literatura', filosofia: 'Filosofía', 'ipn-matematicas': 'Matemáticas', 'ipn-escrita': 'Competencia escrita',
    'ipn-lectora': 'Competencia lectora', 'ipn-ingles': 'Reading comprehension', 'ipn-historia': 'Historia', 'ipn-biologia-basica': 'Biología',
    'ipn-biologia-medica': 'Biología', 'ipn-quimica': 'Química', 'ipn-quimica-sociales': 'Química', 'ipn-fisica-ingenieria': 'Física',
    'ipn-fisica-medica': 'Física', 'ipn-fisica-sociales': 'Física'
  };
  const AVISOS_MIN = [30, 10, 5];         // minutos restantes en los que avisa
  const WHATSAPP = '525579928461';
  /* ================================================================ */

  const BANCO = window.BANCO = window.BANCO || {};
  const $ = (s, raiz) => (raiz || document).querySelector(s);
  const $$ = (s, raiz) => [...(raiz || document).querySelectorAll(s)];
  const LETRAS = 'ABCD';
  const suma = cuotas => Object.values(cuotas).reduce((a, b) => a + b, 0);
  const nombreDe = m => MATERIAS[m.split('+')[0]] || m;
  // Pinta la página con los colores del examen (assets/css/examen.css)
  const colores = tipo => {
    document.documentElement.dataset.examen = tipo;
    // Con el tema IPN o UNAM, el sitio toma el color del examen (sin cambiar la elección guardada)
    if (window.OCSTema && OCSTema.actual() !== 'oscuro') OCSTema.mostrar(tipo);
  };

  // Descarga los bancos de preguntas de un examen, una sola vez cada archivo
  const pedidos = {};
  const pedirArchivo = m => pedidos[m] = pedidos[m] || new Promise((bien, mal) => {
    const s = document.createElement('script');
    s.src = `assets/js/banco/${m}.js`;
    s.onload = bien;
    s.onerror = () => { delete pedidos[m]; s.remove(); mal(new Error(m)); };
    document.head.appendChild(s);
  });
  const archivosDe = cuotas => Object.keys(cuotas).flatMap(m => m.split('+'));
  const cargarBanco = (tipo, area) => Promise.all(archivosDe(EXAMENES[tipo].areas[area].preguntas).map(pedirArchivo));


  /* ==================== 2. FIGURAS ==================== */
  // Para agregar una: nombre: { desc, x: [min, max], y: [min, max], f: función }
  const FIGURAS = {
    coseno: { desc: 'Curva que vale 1 en x = 0 y cruza el eje x en π/2 y 3π/2', x: [-6.8, 6.8], y: [-1.6, 1.6], f: Math.cos, ex: 24, ey: 52, marcasX: { '-2π': -2 * Math.PI, '-π': -Math.PI, 'π': Math.PI, '2π': 2 * Math.PI }, marcasY: { '1': 1, '-1': -1 } },
    parabola: { desc: 'Parábola que abre hacia abajo y cruza el eje x en −1 y 3', x: [-3.5, 5.5], y: [-3.4, 2.8], f: x => -0.5 * (x + 1) * (x - 3), ex: 36, ey: 36, marcasX: { '-3': -3, '-2': -2, '-1': -1, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5 }, marcasY: { '2': 2, '-2': -2 } },
    recta: { desc: 'Recta que pasa por (0, 3) y (2, 0)', x: [-2.5, 4.5], y: [-2.4, 4.4], f: x => 3 - 1.5 * x, ex: 36, ey: 36, marcasX: { '-2': -2, '-1': -1, '1': 1, '2': 2, '3': 3, '4': 4 }, marcasY: { '-2': -2, '-1': -1, '1': 1, '2': 2, '3': 3, '4': 4 } }
  };
  function figura(nombre) {
    const g = FIGURAS[nombre];
    if (!g) return '';
    const an = (g.x[1] - g.x[0]) * g.ex, al = (g.y[1] - g.y[0]) * g.ey;
    const X = x => ((x - g.x[0]) * g.ex).toFixed(1), Y = y => ((g.y[1] - y) * g.ey).toFixed(1);
    let d = '', rayas = '', marcas = '';
    for (let i = 0; i <= 160; i++) {
      const x = g.x[0] + (g.x[1] - g.x[0]) * i / 160, y = g.f(x);
      if (y < g.y[0] || y > g.y[1]) continue;
      d += (d ? 'L' : 'M') + X(x) + ' ' + Y(y);
    }
    const menos = t => t.replace('-', '−');
    for (const t in g.marcasX) { rayas += `M${X(g.marcasX[t])} ${+Y(0) - 4}v8`; marcas += `<text x="${X(g.marcasX[t])}" y="${+Y(0) + 20}" text-anchor="middle">${menos(t)}</text>`; }
    for (const t in g.marcasY) { rayas += `M${+X(0) - 4} ${Y(g.marcasY[t])}h8`; marcas += `<text x="${+X(0) - 9}" y="${+Y(g.marcasY[t]) + 5}" text-anchor="end">${menos(t)}</text>`; }
    return `<svg class="figura" viewBox="0 0 ${an.toFixed(0)} ${al.toFixed(0)}" role="img" aria-label="${g.desc}">
      <path class="figura__ejes" d="M0 ${Y(0)}H${an}M${X(0)} 0V${al}${rayas}"/><path class="figura__curva" d="${d}"/>${marcas}</svg>`;
  }


  /* ==================== 3. ESCRITURA DE FÓRMULAS ==================== */
  // Convierte x^{2}, H_{2}O, {1|2}, √{x}, __texto__, _____ y ↵ en HTML
  const ESCAPE = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  function pinta(t) {
    let html = '', i = 0, raya = false;
    // Devuelve [contenido, posición siguiente] del bloque { } que empieza en k
    const bloque = k => {
      let n = 0;
      for (let j = k; j < t.length; j++) {
        if (t[j] === '{') n++;
        else if (t[j] === '}' && --n === 0) return [t.slice(k + 1, j), j + 1];
      }
      return null;
    };
    const partir = s => {                 // busca la | de la fracción (no las de adentro)
      let n = 0;
      for (let j = 0; j < s.length; j++) {
        if (s[j] === '{') n++; else if (s[j] === '}') n--;
        else if (s[j] === '|' && n === 0) return [s.slice(0, j), s.slice(j + 1)];
      }
      return null;
    };
    while (i < t.length) {
      const c = t[i], b = t[i + 1] === '{' && '^_√'.includes(c) ? bloque(i + 1) : null;
      if (b) {
        const d = pinta(b[0]);
        html += c === '^' ? `<sup>${d}</sup>` : c === '_' ? `<sub>${d}</sub>` : `<span class="raiz">√<span>${d}</span></span>`;
        i = b[1];
      } else if (c === '{' && bloque(i)) {
        const q = bloque(i), f = partir(q[0]);
        html += f ? `<span class="frac"><span>${pinta(f[0])}</span><span class="solo-lector"> entre </span><span>${pinta(f[1])}</span></span>` : `{${pinta(q[0])}}`;
        i = q[1];
      } else if (t.startsWith('___', i)) { // tres o más guiones bajos: espacio por completar
        while (t[i] === '_') i++;
        html += '<span class="hueco"><span class="solo-lector">espacio en blanco</span></span>';
      } else if (c === '_' && t[i + 1] === '_') {
        html += raya ? '</u>' : '<u>'; raya = !raya; i += 2;
      } else {
        html += c === '\n' || c === '↵' ? '<br>' : ESCAPE[c] || c; i++;
      }
    }
    return html + (raya ? '</u>' : '');
  }


  /* ==================== 4. ARMAR EL EXAMEN ==================== */
  function revolver(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // Número corto que identifica a una pregunta, para no repetirla en el siguiente examen
  function huella(q) {
    let h = 0; const s = q.p + q.r[0];
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }
  function sortear(materia, cuantas, vistas) {
    // Junta las preguntas de uno o varios archivos ('archivo-a+archivo-b')
    const todas = materia.split('+').filter(m => BANCO[m]).flatMap(m => BANCO[m].preguntas.map(q => ({ m, q, h: huella(q) })));
    // Primero las que no han salido en otros exámenes; después las demás
    const frescasAntes = (lista, vista) => { const l = revolver(lista); return l.filter(x => !vista(x)).concat(l.filter(vista)); };
    const sueltas = todas.filter(x => !x.q.lectura), salen = [];

    // Textos de lectura: cada uno entra completo, con todas sus preguntas.
    // Sale uno por examen, o los que quepan si la materia es de pura lectura
    const textos = {};
    todas.forEach(x => { if (x.q.lectura) (textos[x.q.lectura] = textos[x.q.lectura] || []).push(x); });
    for (const t of frescasAntes(Object.values(textos), t => t.some(x => vistas.has(x.h)))) {
      if (salen.length && sueltas.length) break;
      if (salen.length + t.length <= cuantas) salen.push(...t);
    }
    return salen.concat(frescasAntes(sueltas, x => vistas.has(x.h)).slice(0, cuantas - salen.length)).map(({ m, q, h }) => {
      const r = revolver(q.r);
      return { m, idioma: BANCO[m].idioma, p: q.p, r, bien: r.indexOf(q.r[0]), fig: q.figura, lec: q.lectura && BANCO[m].lecturas[q.lectura], h };
    });
  }
  function armar(tipo, area) {
    const ex = EXAMENES[tipo], cuotas = ex.areas[area].preguntas;
    const vistas = new Set(leer('ocsVistas') || []);
    const preguntas = Object.keys(cuotas).flatMap(m => sortear(m, cuotas[m], vistas));
    // Recuerda las de los últimos exámenes (unas 600)
    guardar('ocsVistas', [...vistas, ...preguntas.map(q => q.h)].slice(-600));
    const ahora = Date.now();
    return { tipo, area, preguntas, inicio: ahora, fin: ahora + ex.minutos * 60000 };
  }


  /* ==================== 5. GUARDAR EL AVANCE ==================== */
  function leer(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado: no se guarda */ } }
  function borrar(k) { try { localStorage.removeItem(k); } catch (e) { /* nada */ } }

  let examen = null;                      // las preguntas sorteadas y las horas
  let avance = null;                      // { resp: [], marcas: [], actual, terminado }
  const guardarAvance = () => guardar('ocsAvance', avance);
  const contestadas = () => avance.resp.filter(r => r !== null).length;


  /* ==================== 6. PANTALLA DE INICIO ==================== */
  const vistas = { inicio: $('#vista-inicio'), examen: $('#vista-examen'), resultado: $('#vista-resultado') };
  function ver(nombre) {
    for (const k in vistas) vistas[k].hidden = k !== nombre;
    window.scrollTo(0, 0);
  }
  // Cambia de pantalla con la transición binaria del sitio
  function conTransicion(fn) { if (window.OCSLoader) window.OCSLoader.transicion(fn); else fn(); }

  function barras(cuotas) {
    const max = Math.max(...Object.values(cuotas));
    return Object.entries(cuotas).sort((a, b) => b[1] - a[1]).map(([m, n], i) =>
      `<li${i ? '' : ' class="lider"'}><span>${nombreDe(m)}</span><i style="--n: ${n}; --max: ${max}"></i><b>${n}</b></li>`).join('');
  }
  const elegido = n => ($(`input[name="${n}"]:checked`) || {}).value;

  function prepararInicio() {
    // Un enlace como examen_unam.html#ipn abre ese examen ya elegido
    const pedido = location.hash.slice(1), tema = window.OCSTema ? OCSTema.actual() : '';
    const inicial = EXAMENES[pedido] ? pedido : EXAMENES[tema] ? tema : Object.keys(EXAMENES)[0];
    $('#tipos').innerHTML = Object.entries(EXAMENES).map(([k, e]) => `
      <label class="eleccion">
        <input type="radio" name="tipo" value="${k}" ${k === inicial ? 'checked' : ''}>
        <span><b>${e.nombre}</b><small>${suma(Object.values(e.areas)[0].preguntas)} preguntas, ${e.minutos / 60} horas</small></span>
      </label>`).join('');
    const pintarReparto = () => {
      const a = EXAMENES[elegido('tipo')].areas[elegido('area')];
      cargarBanco(elegido('tipo'), elegido('area')).catch(() => {});   // se adelanta la descarga; si falla, se reintenta al empezar
      $('#reparto-titulo').textContent = `Preguntas por materia, ${a.corto}`;
      $('#reparto').innerHTML = barras(a.preguntas);
    };
    const pintarTipo = () => {
      const tipo = elegido('tipo'), ex = EXAMENES[tipo];
      colores(tipo);
      $('#inicio-titulo').textContent = `Simulador del examen ${ex.nombre}`;
      $('#inicio-texto').textContent = `${suma(Object.values(ex.areas)[0].preguntas)} preguntas en ${ex.minutos / 60} horas, repartidas por materia como en el examen real. Cada intento sortea preguntas distintas del banco.`;
      $('#areas').innerHTML = Object.entries(ex.areas).map(([k, a], i) => `
        <label class="eleccion">
          <input type="radio" name="area" value="${k}" ${i ? '' : 'checked'}>
          <span><b>${a.nombre}</b><small>${a.ejemplos}</small></span>
        </label>`).join('');
      pintarReparto();
    };
    $('#tipos').addEventListener('change', pintarTipo);
    $('#areas').addEventListener('change', pintarReparto);
    pintarTipo();
    // Al cambiar el color del sitio a IPN o UNAM se elige ese examen
    document.addEventListener('ocs:tema', e => {
      const r = $(`#tipos input[value="${e.detail}"]`);
      if (r && !r.checked && !$('#vista-inicio').hidden) { r.checked = true; pintarTipo(); }
    });
    $('#empezar').addEventListener('click', async () => {
      const tipo = elegido('tipo'), area = elegido('area'), boton = $('#empezar');
      if (avance && !avance.terminado && examen && !confirmarReemplazo()) return;
      boton.disabled = true;
      try { await cargarBanco(tipo, area); }
      catch (e) { $('.inicio__nota').textContent = 'No se pudieron descargar las preguntas. Revisa tu conexión y vuelve a intentarlo.'; return; }
      finally { boton.disabled = false; }
      conTransicion(() => {
        examen = armar(tipo, area);       // el reloj empieza aquí
        avance = { resp: examen.preguntas.map(() => null), marcas: [], actual: 0, terminado: 0 };
        guardar('ocsExamen', examen); guardarAvance();
        abrirExamen();
      });
    });
    $('#continuar').addEventListener('click', () => conTransicion(abrirExamen));
  }
  function confirmarReemplazo() { return window.confirm('Se borrará el examen que dejaste a medias. ¿Empezar uno nuevo?'); }

  // «UNAM, Área 2» o «IPN, Ingeniería»
  const titulo = ex => `${EXAMENES[ex.tipo].nombre}, ${EXAMENES[ex.tipo].areas[ex.area].corto}`;

  function mostrarInicio() {
    colores(elegido('tipo'));
    const pendiente = examen && avance && !avance.terminado;
    $('#pendiente').hidden = !pendiente;
    if (pendiente) $('#pendiente-texto').textContent = `${titulo(examen)}: llevas ${contestadas()} de ${examen.preguntas.length} y te quedan ${reloj(examen.fin - Date.now())}.`;
    ver('inicio');
  }


  /* ==================== 7. PANTALLA DEL EXAMEN ==================== */
  let tic = 0, ultimoMin = null;
  function reloj(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), dos = n => String(n).padStart(2, '0');
    return `${Math.floor(s / 3600)}:${dos(Math.floor(s / 60) % 60)}:${dos(s % 60)}`;
  }
  function latido() {
    // Se calcula con la hora de término: aunque recargues o cierres, el tiempo corre
    const queda = examen.fin - Date.now(), min = Math.ceil(queda / 60000);
    $('#reloj').textContent = reloj(queda);
    $('#reloj').classList.toggle('reloj--poco', queda < 10 * 60000);
    if (min !== ultimoMin && ultimoMin !== null && AVISOS_MIN.includes(min)) $('#aviso').textContent = `Quedan ${min} minutos.`;
    ultimoMin = min;
    if (queda <= 0) terminar(true);
  }
  function abrirExamen() {
    if (Date.now() >= examen.fin) { terminar(true); return; }
    colores(examen.tipo);
    $('#examen-nombre').textContent = titulo(examen);
    pintarMapa();
    ver('examen');
    irA(avance.actual, true);
    clearInterval(tic); ultimoMin = null; latido(); tic = setInterval(latido, 1000);
  }

  // Mapa: un botón por pregunta, agrupado por materia
  function pintarMapa() {
    let html = '', materia = '';
    examen.preguntas.forEach((q, i) => {
      const m = nombreDe(q.m);
      if (m !== materia) { html += `${materia ? '</div></section>' : ''}<section><h3>${m}</h3><div class="mapa__fila">`; materia = m; }
      html += `<button type="button" data-ir="${i}">${i + 1}</button>`;
    });
    $('#mapa').innerHTML = html + '</div></section>';
    examen.preguntas.forEach((q, i) => estadoMapa(i));
  }
  function estadoMapa(i) {
    const b = $(`#mapa [data-ir="${i}"]`), hecha = avance.resp[i] !== null, marcada = avance.marcas.includes(i);
    b.classList.toggle('hecha', hecha);
    b.classList.toggle('marcada', marcada);
    b.setAttribute('aria-label', `Pregunta ${i + 1}, ${hecha ? 'contestada' : 'sin contestar'}${marcada ? ', marcada' : ''}`);
  }

  function irA(i, sinFoco) {
    const antes = $('#mapa [aria-current]');
    if (antes) antes.removeAttribute('aria-current');
    avance.actual = i; guardarAvance();
    const q = examen.preguntas[i], total = examen.preguntas.length;
    $(`#mapa [data-ir="${i}"]`).setAttribute('aria-current', 'true');
    $('#pregunta').lang = q.idioma || 'es';
    $('#pregunta').innerHTML = `
      <p class="pregunta__materia">${nombreDe(q.m)}</p>
      ${q.lec ? `<div class="lectura" tabindex="0" role="region" aria-label="Texto de lectura">${q.lec.split('\n').map(x => `<p>${pinta(x)}</p>`).join('')}</div>` : ''}
      <fieldset>
        <legend class="pregunta__texto" tabindex="-1"><span class="pregunta__num">${i + 1}.</span> ${pinta(q.p)}</legend>
        ${q.fig ? figura(q.fig) : ''}
        <div class="respuestas-examen">${q.r.map((t, k) => `
          <label class="respuesta"><input type="radio" name="resp" value="${k}" ${avance.resp[i] === k ? 'checked' : ''}>
            <b aria-hidden="true">${LETRAS[k]}</b><span>${pinta(t)}</span></label>`).join('')}
        </div>
      </fieldset>`;
    $('#anterior').disabled = i === 0;
    $('#siguiente').textContent = i === total - 1 ? 'Terminar' : 'Siguiente';
    pintarMarca(); pintarConteo();
    if (!sinFoco) {
      const arriba = $('.examen__barra').getBoundingClientRect().bottom, y = $('#pregunta').getBoundingClientRect().top;
      if (y < arriba) window.scrollBy(0, y - arriba - 24);
      $('.pregunta__texto').focus({ preventScroll: true });
    }
  }
  function pintarMarca() {
    const si = avance.marcas.includes(avance.actual);
    $('#marcar').textContent = si ? 'Quitar marca' : 'Marcar para revisar';
  }
  function pintarConteo() {
    const n = contestadas(), t = examen.preguntas.length;
    $('#conteo').textContent = `${n} de ${t} contestadas`;
    $('#avance').style.transform = `scaleX(${n / t})`;
  }

  function prepararExamen() {
    $('#pregunta').addEventListener('change', e => {
      if (e.target.name !== 'resp') return;
      avance.resp[avance.actual] = Number(e.target.value);
      guardarAvance(); estadoMapa(avance.actual); pintarConteo();
    });
    $('#anterior').addEventListener('click', () => { if (avance.actual > 0) irA(avance.actual - 1); });
    $('#siguiente').addEventListener('click', () => { if (avance.actual < examen.preguntas.length - 1) irA(avance.actual + 1); else pedirTermino(); });
    $('#marcar').addEventListener('click', () => {
      const i = avance.actual, k = avance.marcas.indexOf(i);
      if (k < 0) avance.marcas.push(i); else avance.marcas.splice(k, 1);
      guardarAvance(); estadoMapa(i); pintarMarca();
    });
    $('#mapa').addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) irA(Number(b.dataset.ir)); });
    $('#terminar').addEventListener('click', pedirTermino);
    $('#seguir').addEventListener('click', () => $('#dialogo').close());
    $('#calificar').addEventListener('click', () => { $('#dialogo').close(); terminar(false); });
  }
  function pedirTermino() {
    const faltan = examen.preguntas.length - contestadas(), m = avance.marcas.length, partes = [];
    if (faltan) partes.push(faltan === 1 ? 'Te falta 1 pregunta por contestar' : `Te faltan ${faltan} preguntas por contestar`);
    if (m) partes.push(`${faltan ? 'tienes' : 'Tienes'} ${m === 1 ? '1 marcada' : m + ' marcadas'} para revisar`);
    $('#dialogo-texto').textContent = partes.length ? partes.join(' y ') + '.' : 'Contestaste todas las preguntas.';
    $('#dialogo').showModal();
  }


  /* ==================== 8. RESULTADOS Y REVISIÓN ==================== */
  function terminar(porTiempo) {
    clearInterval(tic);
    if (!avance.terminado) { avance.terminado = Math.min(Date.now(), examen.fin); avance.porTiempo = porTiempo; guardarAvance(); }
    if ($('#dialogo').open) $('#dialogo').close();
    conTransicion(mostrarResultado);
  }
  const acerto = i => avance.resp[i] === examen.preguntas[i].bien;

  function mostrarResultado() {
    const qs = examen.preguntas, total = qs.length, bien = qs.filter((q, i) => acerto(i)).length;
    colores(examen.tipo);
    const vacias = total - contestadas(), min = Math.round((avance.terminado - examen.inicio) / 60000);
    $('#aciertos').textContent = bien;
    $('#aciertos-total').textContent = `de ${total} aciertos`;
    $('#detalle').textContent = `${avance.porTiempo ? 'Se acabó el tiempo. ' : ''}${titulo(examen)}. ` +
      `${total - vacias - bien} incorrectas, ${vacias} sin contestar. ` +
      `Usaste ${min < 60 ? '' : Math.floor(min / 60) + ' h '}${min % 60} min.`;
    $('#nota-resultado').textContent = EXAMENES[examen.tipo].nota;
    const por = {};
    qs.forEach((q, i) => { const n = nombreDe(q.m), x = por[n] = por[n] || [0, 0]; x[1]++; if (acerto(i)) x[0]++; });
    // De la materia más floja a la más fuerte
    $('#por-materia').innerHTML = Object.entries(por).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([m, [a, t]]) =>
      `<li><span>${m}</span><i><i style="width: ${a / t * 100}%"></i></i><b>${a}/${t}</b></li>`).join('');
    $('#asesoria').href = `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(`Hola, hice el simulador ${titulo(examen)}, y saqué ${bien} de ${total}. Quiero una asesoría.`);
    $$('input[name="filtro"]').forEach(r => { r.checked = r.value === 'mal'; });
    pintarRevision('mal');
    ver('resultado');
  }
  function pintarRevision(filtro) {
    const pasa = { mal: i => avance.resp[i] !== null && !acerto(i), vacias: i => avance.resp[i] === null, todas: () => true }[filtro];
    let lecturaPrevia = '';
    const html = examen.preguntas.map((q, i) => {
      if (!pasa(i)) return '';
      const lec = q.lec && q.lec !== lecturaPrevia ? `<details class="lectura-revision"><summary>Ver el texto de lectura</summary>${q.lec.split('\n').map(x => `<p>${pinta(x)}</p>`).join('')}</details>` : '';
      if (q.lec) lecturaPrevia = q.lec;
      const mia = avance.resp[i];
      return `<li>
        <p class="pregunta__materia">${nombreDe(q.m)}</p>${lec}
        <p class="revision__pregunta"><span class="pregunta__num">${i + 1}.</span> ${pinta(q.p)}</p>${q.fig ? figura(q.fig) : ''}
        ${mia !== null && mia !== q.bien ? `<p class="revision__mia"><b>Tu respuesta:</b> ${pinta(q.r[mia])}</p>` : ''}
        <p class="revision__bien"><b>${mia === q.bien ? 'Tu respuesta, correcta' : 'Correcta'}:</b> ${pinta(q.r[q.bien])}</p></li>`;
    }).join('');
    $('#revision').innerHTML = html || `<li class="suave">${filtro === 'mal' ? 'No tuviste respuestas incorrectas.' : 'Contestaste todas las preguntas.'}</li>`;
  }

  /* ---- Arranque ---- */
  prepararInicio(); prepararExamen();
  $('#filtros').addEventListener('change', e => pintarRevision(e.target.value));
  $('#otro').addEventListener('click', () => conTransicion(() => { borrar('ocsExamen'); borrar('ocsAvance'); examen = avance = null; mostrarInicio(); }));

  examen = leer('ocsExamen'); avance = leer('ocsAvance');
  // Si lo guardado está incompleto o cambió el nombre de una materia, se ignora
  if (!examen || !avance || !Array.isArray(examen.preguntas) || !Array.isArray(avance.resp) ||
      avance.resp.length !== examen.preguntas.length || !EXAMENES[examen.tipo] || !EXAMENES[examen.tipo].areas[examen.area] || !examen.preguntas.every(q => MATERIAS[q.m])) examen = avance = null;
  if (examen && !avance.terminado && Date.now() >= examen.fin) { avance.terminado = examen.fin; avance.porTiempo = true; guardarAvance(); }
  if (examen && avance.terminado) mostrarResultado(); else mostrarInicio();
})();
