/* ==========================================================================
   BANCO DE PREGUNTAS IPN · FÍSICA   (25 preguntas)
   Se usa en: Sociales y Administrativas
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

BANCO["ipn-fisica-sociales"] = {
  nombre: "Física",
  preguntas: [
    { p: "Los vectores _____ son aquellos que actúan en planos diferentes.", r: ["no coplanares", "colineales", "concurrentes", "paralelos"] },
    { p: "¿Cuál es el modelo matemático de la magnitud de la torca o momento de una fuerza?", r: ["τ = rF sen θ", "ΣF = 0", "τ = rF cos θ", "τ = rF tan θ"] },
    { p: "¿Qué establece la tercera ley de Newton?", r: ["A toda acción corresponde una reacción de igual magnitud y sentido opuesto", "Un cuerpo en reposo pierde velocidad poco a poco", "La aceleración depende de la masa y la fuerza", "La energía no se crea ni se destruye"] },
    { p: "Es la propiedad que permite laminar los metales en forma de hojas.", r: ["Maleabilidad", "Ductilidad", "Elasticidad", "Dureza"] },
    { p: "Calcula la fuerza horizontal necesaria para deslizar con velocidad constante un cuerpo que pesa 500 N sobre una superficie horizontal con coeficiente de fricción dinámico de 0.4.", r: ["200 N", "0.4 N", "125 N", "500 N"] },
    { p: "En la zona elástica de un resorte, ¿qué expresión relaciona la magnitud de la fuerza aplicada con el estiramiento?", r: ["F = kx", "F = kx^{2}", "F = {k|x}", "F = {1|2}kx^{2}"] },
    { p: "Un automóvil con movimiento rectilíneo uniforme recorre 150 km en 2 horas, así que su velocidad es de _____ km/h. Para recorrer 300 km en el mismo tiempo debe ir a _____ km/h.", r: ["75 – 150", "150 – 75", "150 – 300", "300 – 150"] },
    { p: "¿Cuál de las siguientes es una propiedad general de la materia, es decir, que no sirve para identificar a una sustancia?", r: ["Volumen", "Densidad", "Viscosidad", "Punto de fusión"] },
    { p: "Relaciona el concepto con su expresión.\n1. Presión a una profundidad h\n2. Módulo de compresibilidad\n3. Ecuación de continuidad\n4. Ecuación de Bernoulli\n\nA. P + ρgh + {1|2}ρv^{2} = constante\nB. Av = constante\nC. B = −{ΔP|ΔV/V}\nD. P = P_{0} + ρgh", r: ["1D, 2C, 3B, 4A", "1A, 2D, 3C, 4B", "1D, 2B, 3C, 4A", "1A, 2C, 3D, 4B"] },
    { p: "Es el número de ciclos o vibraciones que ocurren en un segundo.", r: ["Frecuencia", "Periodo", "Onda", "Amplitud"] },
    { p: "Según la ley de Coulomb, ¿cómo son las fuerzas entre dos cargas de signo contrario?", r: ["De atracción: cada una apunta hacia la otra carga", "De repulsión: apuntan en sentidos opuestos, hacia afuera", "Las dos apuntan hacia la carga positiva", "Las dos apuntan hacia la carga negativa"] },
    { p: "Se lanza una pelota verticalmente hacia arriba con una velocidad inicial de 6 m/s. ¿Cuál es la altura máxima que alcanza?", r: ["1.8 m", "8.1 m", "5.2 m", "2.5 m"] },
    { p: "Relaciona el tipo de energía con su característica.\n1. Cinética\n2. Térmica\n3. Eléctrica\n4. Mecánica\n\nA. La poseen los cuerpos en movimiento\nB. Se debe al movimiento de las moléculas de la materia\nC. Se debe al movimiento de electrones por un conductor\nD. Es la suma de la energía cinética y la potencial", r: ["1A, 2B, 3C, 4D", "1D, 2C, 3A, 4B", "1A, 2C, 3B, 4D", "1D, 2A, 3C, 4B"] },
    { p: "En un mismo medio, la longitud de onda y la frecuencia de una onda son:", r: ["inversamente proporcionales", "independientes", "directamente proporcionales", "siempre iguales"] },
    { p: "Relaciona la cualidad del sonido con su ejemplo.\n1. Altura o tono\n2. Timbre\n3. Intensidad\n\nA. Un martillo que golpea fuerte un clavo\nB. Una flauta que toca una nota aguda\nC. Un violín y una flauta que tocan la misma nota y se distinguen", r: ["1B, 2C, 3A", "1C, 2B, 3A", "1A, 2C, 3B", "1B, 2A, 3C"] },
    { p: "Es el cambio de posición de una partícula, medido en línea recta del punto inicial al final.", r: ["Desplazamiento", "Trayectoria", "Distancia recorrida", "Rapidez"] },
    { p: "Es la rama de la física que estudia el movimiento de los cuerpos sin atender a las causas que lo producen.", r: ["Cinemática", "Estática", "Dinámica", "Óptica"] },
    { p: "Un sonido tiene una intensidad de 10^{−2} W/m^{2}. Calcula su nivel de intensidad. (I_{0} = 10^{−12} W/m^{2})", r: ["100 dB", "10 dB", "1000 dB", "120 dB"] },
    { p: "La velocidad de la luz en el aire es de 3 × 10^{8} m/s y en el agua es de 2.25 × 10^{8} m/s. ¿Cuál es el índice de refracción del agua?", r: ["1.33", "1.21", "2.25", "0.75"] },
    { p: "¿De qué manera se suman dos o más magnitudes escalares de la misma especie?", r: ["Aritméticamente", "Con el método del polígono", "Con el paralelogramo", "Por componentes trigonométricas"] },
    { p: "Cuatro recipientes contienen agua hasta estas alturas. Ordénalos de menor a mayor presión hidrostática en el fondo.\n1. 0.5 m\n2. 0.8 m\n3. 0.3 m\n4. 0.6 m", r: ["3, 1, 4, 2", "2, 4, 1, 3", "3, 1, 2, 4", "2, 4, 3, 1"] },
    { p: "Relaciona el concepto con su descripción.\n1. Onda\n2. Ondas transversales\n3. Ondas longitudinales\n\nA. Perturbación que se propaga\nB. Las partículas vibran en la misma dirección en que avanza la onda\nC. Las partículas vibran de forma perpendicular a la dirección en que avanza la onda", r: ["1A, 2C, 3B", "1B, 2C, 3A", "1A, 2B, 3C", "1B, 2A, 3C"] },
    { p: "¿Qué propone la teoría de Weber sobre el magnetismo?", r: ["Un material se imanta cuando se alinean sus pequeños imanes moleculares", "Los polos iguales se atraen y los opuestos se repelen", "Todo imán pierde su fuerza al partirse", "El magnetismo solo existe en los líquidos"] },
    { p: "¿Cuántas imágenes tuyas se forman entre dos espejos planos que forman un ángulo de 40° si te colocas justo en medio?", r: ["8", "10", "9", "7"] },
    { p: "Un rayo de luz pasa del aire al vidrio (n = 1.5) con un ángulo de incidencia de 45°. ¿Cuál es el ángulo de refracción?", r: ["arcsen {√{2}|3}", "arcsen {1|√{2}}", "arcsen √{2}", "arcsen {√{3}|2}"] },
  ],
};
