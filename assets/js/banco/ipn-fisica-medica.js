/* ==========================================================================
   BANCO DE PREGUNTAS IPN · FÍSICA   (30 preguntas)
   Se usa en: las tres áreas del IPN
   --------------------------------------------------------------------------
   Cada renglón es una pregunta:

     { p: "La pregunta", r: ["CORRECTA", "incorrecta", "incorrecta", "incorrecta"] },

   · La PRIMERA respuesta siempre es la correcta. El simulador las revuelve solo.
   · Para agregar una pregunta, copia un renglón completo (con su coma) y cámbialo.
   · Para quitarla, borra su renglón.
   · Si el texto lleva comillas usa « » para no romper el código.
   · Cómo escribir fórmulas y saltos de renglón: lee assets/js/banco/LEEME.txt
   ========================================================================== */
window.BANCO = window.BANCO || {};

BANCO["ipn-fisica-medica"] = {
  nombre: "Física",
  preguntas: [
    { p: "Un cuerpo está en equilibrio _____ cuando la suma de todas las torcas externas es _____ a cero.", r: ["rotacional – igual", "traslacional – diferente", "rotacional – diferente", "traslacional – igual"] },
    { p: "Relaciona el concepto con sus unidades.\n1. Fuerza\n2. Momento lineal\n3. Torca o momento de fuerza\n4. Aceleración debida a la gravedad\n\nA. N·m\nB. kg·m/s^{2}\nC. kg·m/s\nD. m/s^{2}", r: ["1B, 2C, 3A, 4D", "1C, 2A, 3D, 4B", "1B, 2A, 3C, 4D", "1C, 2D, 3A, 4B"] },
    { p: "¿Qué le ocurre a un cuerpo metálico cuando deja de actuar una fuerza que rebasó su límite elástico, sin llegar a romperlo?", r: ["Queda deformado permanentemente", "Regresa a su forma inicial", "Permanece inalterado", "Aumenta su masa"] },
    { p: "Dos cuerpos iguales, del mismo material, se deslizan uno en un plano horizontal y otro en un plano inclinado. Si las fuerzas aplicadas son paralelas al plano, la fricción cinética en el plano inclinado es _____ que en el horizontal.", r: ["menor", "mayor", "igual", "dos veces mayor"] },
    { p: "Si un objeto macizo se coloca en un líquido menos denso que él, ¿qué le ocurre?", r: ["Se hunde hasta el fondo del recipiente", "Flota con la mitad de su volumen sumergido", "Se hunde y después sube a la superficie", "Permanece en equilibrio donde se soltó"] },
    { p: "Calcula la aceleración centrípeta de un carro que toma una curva de 5 m de radio con una velocidad lineal de 2 m/s.", r: ["{4|5} m/s^{2}", "{2|5} m/s^{2}", "{5|4} m/s^{2}", "{5|2} m/s^{2}"] },
    { p: "¿Qué expresión relaciona la presión, el volumen y la temperatura de un gas ideal?", r: ["PV = nRT", "PT = nRV", "nPT = RV", "{P|V} = nRT"] },
    { p: "¿Cuál de los siguientes movimientos ocurre siempre en dos dimensiones, es decir, en un plano?", r: ["Tiro parabólico", "Tiro vertical", "Rectilíneo uniforme", "Caída libre"] },
    { p: "La _____ de una celda se debe a la dificultad que tienen los iones para pasar a través de la solución.", r: ["resistencia interna", "corriente interna", "corriente externa", "resistencia externa"] },
    { p: "¿Qué valor debe tener la resistencia que se conecta en paralelo a un galvanómetro para construir un amperímetro?", r: ["Bajo", "Alto", "Infinito", "Igual al voltaje de la fuente"] },
    { p: "¿Cuál es la resistencia de un alambre de cobre de 200 m de longitud y 2 × 10^{−3} m^{2} de sección? (ρ = 1.72 × 10^{−8} Ω·m)", r: ["1.72 × 10^{−3} Ω", "1.96 × 10^{−3} Ω", "2.45 × 10^{−3} Ω", "3.18 × 10^{−3} Ω"] },
    { p: "Si la corriente que circula por una resistencia R se incrementa 4 veces, la potencia disipada:", r: ["crece 16 veces", "crece 4 veces", "decrece 4 veces", "decrece 16 veces"] },
    { p: "Se suelta una piedra desde una altura de 10 m. ¿Cuánto tiempo tarda en caer al suelo?", r: ["1.4 s", "0.9 s", "2.9 s", "3.5 s"] },
    { p: "Relaciona el proceso con su ejemplo.\n1. Radiación\n2. Conducción\n3. Convección\n4. Evaporación\n\nA. El sudor que se seca y enfría la piel\nB. El Sol que calienta la Tierra\nC. Una cuchara metálica que se calienta al tocar la estufa\nD. El aire caliente que circula por una habitación con radiador", r: ["1B, 2C, 3D, 4A", "1B, 2D, 3C, 4A", "1D, 2A, 3B, 4C", "1D, 2B, 3A, 4C"] },
    { p: "Relaciona la magnitud con su expresión.\n1. Masa\n2. Calor específico\n3. Cantidad de calor\n4. Variación de temperatura\n\nA. m·c·ΔT\nB. {q|c·ΔT}\nC. {q|m·ΔT}\nD. {q|m·c}", r: ["1B, 2C, 3A, 4D", "1A, 2B, 3C, 4D", "1A, 2D, 3B, 4C", "1B, 2A, 3D, 4C"] },
    { p: "Un electrón entra con velocidad horizontal entre dos placas: la de arriba es positiva y la de abajo es negativa. ¿Hacia dónde apuntan el campo eléctrico y la fuerza sobre el electrón, respectivamente?", r: ["Hacia abajo y hacia arriba", "Hacia arriba y hacia abajo", "Los dos hacia abajo", "Los dos hacia arriba"] },
    { p: "Un conductor de 2 m se desplaza perpendicularmente a un campo magnético de 0.5 T con una velocidad de 5 m/s. ¿Cuál es la fuerza electromotriz inducida?", r: ["5 V", "2 V", "15 V", "18 V"] },
    { p: "Una onda electromagnética tiene en el vacío una frecuencia de 500 MHz y una longitud de onda de 0.6 m. ¿Cuál es su velocidad de propagación?", r: ["300 000 km/s", "300 km/s", "30 000 km/s", "3 000 000 km/s"] },
    { p: "¿Qué cantidades físicas se representan por medio de vectores?", r: ["Fuerza y aceleración", "Longitud y velocidad", "Masa y temperatura", "Tiempo y campo magnético"] },
    { p: "La _____ media se define como el _____ de un móvil dividido entre el tiempo que tarda en efectuarlo.", r: ["velocidad – desplazamiento", "distancia – movimiento", "aceleración – desplazamiento", "velocidad – peso"] },
    { p: "¿Cuál de los siguientes es un ejemplo de celda electroquímica secundaria, es decir, recargable?", r: ["La batería de plomo de un automóvil", "Una pila alcalina común", "Una pila hecha con una papa", "Una pila seca de zinc y carbón"] },
    { p: "Un ciclista lleva una bocina que suena a 106 Hz y se aleja a 20 m/s de un observador en reposo. ¿Qué frecuencia escucha el observador si el sonido viaja a 340 m/s?", r: ["100.11 Hz", "112.63 Hz", "106.00 Hz", "201.87 Hz"] },
    { p: "Una lámpara tiene una intensidad luminosa de 150 candelas. ¿Qué iluminación produce en una mesa situada a 5 m, directamente frente a ella?", r: ["6 luxes", "0.16 luxes", "30 luxes", "750 luxes"] },
    { p: "El principio de transmisibilidad postula que el efecto _____ de una fuerza _____ se modifica cuando se traslada sobre su propia línea de acción.", r: ["externo – no", "interno – no", "externo – sí", "interno – jamás"] },
    { p: "La longitud de onda de la luz verde es de unos 500 nm. ¿Cuáles son su periodo y su frecuencia? (c = 3 × 10^{8} m/s)", r: ["{5|3} × 10^{−15} s y {3|5} × 10^{15} Hz", "{5|3} × 10^{−5} s y {3|5} × 10^{5} Hz", "{3|5} × 10^{−15} s y {5|3} × 10^{15} Hz", "{3|5} × 10^{−5} s y {5|3} × 10^{5} Hz"] },
    { p: "¿Cuál es el modelo matemático de la ley de Biot-Savart?", r: ["dB = k′ {I dl sen θ|r^{2}}", "B = μ_{0} {NI|r^{2}}", "F = k {q_{1}q_{2}|r^{2}}", "F = qvB sen θ"] },
    { p: "Relaciona el fenómeno con su definición.\n1. Reflexión\n2. Refracción\n3. Difracción\n4. Interferencia\n\nA. Una onda se desvía al rodear un obstáculo o pasar por una rendija\nB. Dos o más ondas se superponen\nC. Una onda cambia de velocidad al pasar de un medio a otro\nD. Una onda rebota en una superficie y sigue en el mismo medio", r: ["1D, 2C, 3A, 4B", "1A, 2D, 3B, 4C", "1A, 2B, 3D, 4C", "1D, 2A, 3C, 4B"] },
    { p: "¿A qué distancia de una mesa debe colocarse una lámpara de 160 cd para que produzca una iluminación de 40 lx?", r: ["2 m", "1 m", "4 m", "5 m"] },
    { p: "El método _____ se utiliza para sumar solo dos vectores a la vez, dibujados desde el mismo origen.", r: ["del paralelogramo", "del polígono", "de las componentes", "de mínimos cuadrados"] },
    { p: "¿Cuántas imágenes de una persona se forman si se coloca entre dos espejos planos que forman un ángulo de 60°?", r: ["5", "3", "9", "10"] },
  ],
};
