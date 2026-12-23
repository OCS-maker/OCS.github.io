/* ==========================================================================
   OCS · DEMOS INTERACTIVAS  (demos.js)
   --------------------------------------------------------------------------
   1. Sitio de ejemplo (Desarrollo web): giro + nombre + color
   2. Pregunta de práctica (Cursos)
   3. Derivada en un punto (Cursos)
   ========================================================================== */
(function () {
  'use strict';

  var WHATSAPP = 'https://wa.me/525579928461?text=';   // tu número

  /* ------------------------------------------------------------------------
     1) SITIO DE EJEMPLO
     Para agregar un giro: copia un bloque de GIROS, y en index.html agrega su
     opción (<input name="giro" value="...">). "arte" es un dibujo SVG.
     ------------------------------------------------------------------------ */
  var GIROS = {
    cafeteria: {
      nombre: 'Café Nogal', giro: 'cafetería', titular: 'Café de altura, tostado aquí',
      texto: 'Abrimos de lunes a sábado, de 8 a 20 h', boton: 'Ver el menú', menu: ['Menú', 'Horario', 'Ubicación'],
      lista: [['Espresso', '$38'], ['Capuchino', '$55'], ['Pan de elote', '$48']],
      arte: '<circle cx="150" cy="105" r="88" fill="#fff" opacity=".3"/><rect x="196" y="88" width="46" height="34" rx="17" fill="none" stroke="#fff" stroke-width="11"/><circle cx="150" cy="105" r="58" fill="#fff"/><circle cx="150" cy="105" r="47" fill="var(--c)"/><path d="M150 132c-26-16-27-36-14-41 8-3 13 3 14 8 1-5 6-11 14-8 13 5 12 25-14 41z" fill="#fff" opacity=".85"/><path d="M34 26l22 158" stroke="#fff" stroke-width="7" stroke-linecap="round"/><ellipse cx="33" cy="24" rx="11" ry="17" fill="#fff" transform="rotate(-8 33 24)"/>'
    },
    consultorio: {
      nombre: 'Dental Aurora', giro: 'consultorio', titular: 'Tu cita dental, sin esperas',
      texto: 'Limpieza, resinas y ortodoncia', boton: 'Agendar cita', menu: ['Servicios', 'Doctores', 'Citas'],
      lista: [['Limpieza', '$600'], ['Resina', '$750'], ['Valoración', '$300']],
      arte: '<path d="M102 38c20-10 32 4 48 4s28-14 48-4c28 14 30 52 18 84-9 24-10 62-26 62-15 0-10-48-40-48s-25 48-40 48c-16 0-17-38-26-62-12-32-10-70 18-84z" fill="#fff"/><path d="M104 62c-14 10-16 30-11 48" fill="none" stroke="var(--c)" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M246 34v30M231 49h30M50 140v22M39 151h22" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'
    },
    tienda: {
      nombre: 'Barro Lunar', giro: 'tienda', titular: 'Cerámica hecha a mano en México',
      texto: 'Piezas únicas con envío a todo el país', boton: 'Ver catálogo', menu: ['Catálogo', 'Taller', 'Envíos'],
      lista: [['Florero', '$420'], ['Taza', '$180'], ['Plato hondo', '$260']],
      arte: '<path d="M0 176h300v34H0z" fill="var(--c)" opacity=".5"/><path d="M58 60h34c-2 22 22 38 22 70 0 28-14 46-39 46s-39-18-39-46c0-32 24-48 22-70z" fill="#fff"/><path d="M38 118h74M37 134h76" stroke="var(--c)" stroke-width="5" opacity=".6"/><path d="M136 118h58v34a24 24 0 0 1-24 24h-10a24 24 0 0 1-24-24z" fill="#fff" opacity=".85"/><path d="M194 128h8a14 14 0 0 1 0 28h-9" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/><path d="M226 176c-14-30-12-76 0-96h26c12 20 14 66 0 96z" fill="#fff"/><path d="M239 80V30M239 60c-16-4-22-14-22-26 14 2 22 12 22 26zM239 50c14-4 20-12 20-24-13 2-20 11-20 24z" stroke="#fff" stroke-width="4" fill="#fff"/>'
    },
    taller: {
      nombre: 'Bici Taller Sur', giro: 'taller', titular: 'Tu bici lista el mismo día',
      texto: 'Servicio, refacciones y armado', boton: 'Pedir servicio', menu: ['Servicios', 'Refacciones', 'Contacto'],
      lista: [['Ajuste general', '$350'], ['Cambio de llanta', '$120'], ['Frenos', '$180']],
      arte: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="78" cy="134" r="46"/><circle cx="222" cy="134" r="46"/><path d="M78 134l38-66h78l28 66M116 68l30 66H78M146 134l48-66M194 68l-8-26h26M116 68l-6-18M96 48h28"/></g><circle cx="146" cy="134" r="11" fill="#fff"/>'
    }
  };

  function nodo(etiqueta, clase, texto) {
    var e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;     // textContent: lo que escriba el visitante nunca se ejecuta
    return e;
  }
  function pintarSitio(destino, giro, nombre, color) {
    var g = GIROS[giro];
    destino.textContent = '';
    destino.style.setProperty('--c', color);
    var nav = nodo('div', 'sitio__nav'); nav.appendChild(nodo('b', '', nombre || g.nombre));
    var menu = nodo('span'); g.menu.forEach(function (m) { menu.appendChild(nodo('i', '', m)).style.fontStyle = 'normal'; }); nav.appendChild(menu);
    var hero = nodo('div', 'sitio__hero'), txt = nodo('div');
    txt.appendChild(nodo('div', 'sitio__titular', g.titular));
    txt.appendChild(nodo('small', '', g.texto));
    txt.appendChild(nodo('div', 'sitio__boton', g.boton));
    var arte = nodo('div', 'sitio__arte');
    arte.innerHTML = '<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice">' + g.arte + '</svg>';
    hero.appendChild(txt); hero.appendChild(arte);
    var ul = nodo('ul', 'sitio__lista');
    g.lista.forEach(function (x) { var li = nodo('li', '', ''); li.appendChild(nodo('span', '', x[0])); li.appendChild(nodo('b', '', x[1])); ul.appendChild(li); });
    destino.appendChild(nav); destino.appendChild(hero); destino.appendChild(ul);
  }

  // Miniaturas fijas: <div class="sitio" data-sitio="cafeteria" data-color="#1f5c46">
  document.querySelectorAll('[data-sitio]').forEach(function (d) { pintarSitio(d, d.dataset.sitio, '', d.dataset.color); });

  var demo = document.querySelector('[data-demo-sitio]');
  if (demo) {
    var campo = demo.querySelector('[name="negocio"]'), url = demo.querySelector('[data-url]');
    var enlace = demo.querySelector('[data-cotizar]'), vistas = demo.querySelectorAll('[data-vista]');
    var actualizar = function () {
      var giro = demo.querySelector('[name="giro"]:checked').value;
      var color = demo.querySelector('[name="color"]:checked').value;
      var nombre = campo.value.trim(), g = GIROS[giro];
      campo.placeholder = g.nombre;
      vistas.forEach(function (v) { pintarSitio(v, giro, nombre, color); });
      url.textContent = ((nombre || g.nombre).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '') || 'tunegocio') + '.mx';
      enlace.href = WHATSAPP + encodeURIComponent('Hola, quiero cotizar un sitio web para ' +
        (nombre ? nombre + ' (' + g.giro + ')' : 'mi negocio (' + g.giro + ')'));
    };
    demo.addEventListener('input', actualizar);
    actualizar();
  }

  /* ------------------------------------------------------------------------
     2) PREGUNTA DE PRÁCTICA
     "bien" es la posición de la respuesta correcta: 0, 1, 2 o 3.
     ------------------------------------------------------------------------ */
  var PREGUNTAS = [
    { materia: 'Matemáticas', texto: '¿Cuánto vale x en 3x + 6 = 21?', opciones: ['3', '5', '7', '9'], bien: 1, porque: 'Resta 6 en ambos lados: 3x = 15. Divide entre 3: x = 5.' },
    { materia: 'Química', texto: 'Un pH de 2 indica que la sustancia es:', opciones: ['Neutra', 'Ácida', 'Básica', 'Alcalina'], bien: 1, porque: 'La escala va de 0 a 14 y el 7 es neutro. Por debajo de 7 es ácida.' },
    { materia: 'Física', texto: 'La fuerza que se opone al movimiento entre dos superficies en contacto es:', opciones: ['Impulso', 'Inercia', 'Fricción', 'Aceleración'], bien: 2, porque: 'La fricción actúa paralela a la superficie y en sentido contrario al movimiento.' }
  ];
  var practica = document.querySelector('[data-practica]');
  if (practica) {
    var num = 0, caja = practica.querySelector('[data-respuestas]'), nota = practica.querySelector('[data-nota]'), otra = practica.querySelector('[data-otra]');
    var mostrarPregunta = function () {
      var q = PREGUNTAS[num], lista = false;
      practica.querySelector('[data-materia]').textContent = q.materia;
      practica.querySelector('[data-pregunta]').textContent = q.texto;
      nota.textContent = ''; caja.textContent = '';
      q.opciones.forEach(function (o, i) {
        var b = nodo('button', 'respuesta', o); b.type = 'button';
        b.addEventListener('click', function () {
          if (lista) return; lista = true;
          var todas = caja.children;
          for (var j = 0; j < todas.length; j++) todas[j].setAttribute('aria-disabled', 'true');
          todas[q.bien].classList.add('bien');
          if (i !== q.bien) b.classList.add('mal');
          nota.textContent = (i === q.bien ? 'Correcto. ' : 'La respuesta es ' + q.opciones[q.bien] + '. ') + q.porque;
        });
        caja.appendChild(b);
      });
    };
    otra.addEventListener('click', function () { num = (num + 1) % PREGUNTAS.length; mostrarPregunta(); });
    mostrarPregunta();
  }

  /* ------------------------------------------------------------------------
     3) DERIVADA EN UN PUNTO
     Para usar otra función cambia f y su derivada df.
     ------------------------------------------------------------------------ */
  var der = document.querySelector('[data-derivada]');
  if (der) {
    var f = function (x) { return 0.2 * x * x * x - 1.2 * x; };
    var df = function (x) { return 0.6 * x * x - 1.2; };
    var X = function (x) { return 300 + x * 84; }, Y = function (y) { return 180 - y * 68; };
    var svg = der.querySelector('svg'), rango = der.querySelector('input');
    var d = ''; for (var x = -3.3; x <= 3.31; x += 0.05) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
    der.querySelector('[data-curva]').setAttribute('d', d);
    var formato = function (v) { return (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−'); };
    var mover = function () {
      var x = +rango.value, m = df(x), L = 1.5 / Math.sqrt(1 + m * m * 0.66), p = der.querySelector('[data-punto]'), r = der.querySelector('[data-recta]');
      p.setAttribute('cx', X(x)); p.setAttribute('cy', Y(f(x)));
      r.setAttribute('x1', X(x - L)); r.setAttribute('y1', Y(f(x) - m * L));
      r.setAttribute('x2', X(x + L)); r.setAttribute('y2', Y(f(x) + m * L));
      der.querySelector('[data-pendiente]').textContent = 'f ′(' + formato(x) + ') = ' + formato(m);
      der.querySelector('[data-lectura]').textContent = Math.abs(m) < 0.06 ? 'La curva está plana: máximo o mínimo' : m > 0 ? 'La curva sube' : 'La curva baja';
    };
    var arrastrar = function (e) {
      var b = svg.getBoundingClientRect();
      rango.value = ((e.clientX - b.left) / b.width * 600 - 300) / 84; mover();
    };
    svg.addEventListener('pointerdown', function (e) { svg.setPointerCapture(e.pointerId); arrastrar(e); });
    svg.addEventListener('pointermove', function (e) { if (svg.hasPointerCapture(e.pointerId)) arrastrar(e); });
    rango.addEventListener('input', mover);
    mover();
  }
})();
