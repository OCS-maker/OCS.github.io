/* ==========================================================================
   BANCO DE PREGUNTAS IPN · FÍSICA   (48 preguntas)
   Se usa en: Ingeniería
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

BANCO["ipn-fisica-ingenieria"] = {
  nombre: "Física",
  preguntas: [
    { p: "Una puerta recibe, por separado, estas fuerzas perpendiculares a distintas distancias r del eje. Ordénalas de menor a mayor torque.\n1. r = 7 m, F = 0 N\n2. r = 1 m, F = 6 N\n3. r = 2 m, F = 4 N\n4. r = 3 m, F = 5 N", r: ["1, 2, 3, 4", "2, 1, 4, 3", "4, 3, 2, 1", "1, 3, 2, 4"] },
    { p: "¿Qué resultado se obtiene al aplicar la ecuación de Bernoulli a un tanque abierto con un orificio, donde la presión es la misma en la superficie y en la salida?", r: ["El teorema de Torricelli", "El principio de Pascal", "El principio de Arquímedes", "La ley de Hooke"] },
    { p: "Dos bloques, A de 6 kg y B de 3 kg, están en contacto sobre una superficie sin fricción. Se empuja A con una fuerza horizontal de 45 N. ¿Qué fuerza ejerce A sobre B?", r: ["15 N", "30 N", "45 N", "5 N"] },
    { p: "Una jarra angosta tiene agua hasta 30 cm de altura y una pecera ancha tiene agua hasta 25 cm. ¿En cuál es mayor la presión hidrostática en el fondo?", r: ["En la jarra, porque la columna de agua es más alta", "En la pecera, porque contiene más agua", "En la pecera, porque su base es más grande", "Es igual en las dos, porque el líquido es el mismo"] },
    { p: "El campo eléctrico de una carga puntual a una distancia r es E. ¿Cuánto vale a una distancia 3r?", r: ["{E|9}", "{E|3}", "3E", "9E"] },
    { p: "Dos vectores son iguales cuando tienen:", r: ["la misma magnitud y la misma dirección y sentido", "la misma magnitud, aunque su dirección sea distinta", "la misma dirección, aunque su magnitud sea distinta", "el mismo punto de aplicación solamente"] },
    { p: "Relaciona el concepto con su expresión.\n1. Torque\n2. Equilibrio de traslación\n3. Equilibrio de rotación\n\nA. τ = rF sen θ\nB. ΣF = 0\nC. Στ = 0", r: ["1A, 2B, 3C", "1A, 2C, 3B", "1B, 2A, 3C", "1C, 2B, 3A"] },
    { p: "Una pelota que se deja caer llega al suelo con una velocidad de 20 m/s. ¿Desde qué altura cayó? (g = 9.81 m/s^{2})", r: ["20.39 m", "40.2 m", "50.3 m", "81.54 m"] },
    { p: "Un cuerpo pesa W en la superficie de la Tierra. ¿Cuánto pesa cuando está a una distancia del centro igual a dos radios terrestres?", r: ["La cuarta parte de W", "La mitad de W", "El doble de W", "Lo mismo que en la superficie"] },
    { p: "Relaciona el concepto con su definición.\n1. Masa\n2. Fuerza\n3. Velocidad\n4. Aceleración\n\nA. Cambio de la velocidad con respecto al tiempo\nB. Desplazamiento de un objeto en un intervalo de tiempo\nC. Magnitud vectorial que cuantifica la interacción entre dos cuerpos\nD. Magnitud escalar que mide la inercia de un objeto", r: ["1D, 2C, 3B, 4A", "1D, 2B, 3C, 4A", "1C, 2D, 3A, 4B", "1C, 2A, 3D, 4B"] },
    { p: "Tres vectores r, s y v tienen magnitudes 3, 4 y 5, y cumplen r + s + v = 0. ¿Cuánto vale |r·s + s·v + v·r|?", r: ["25", "35", "47", "50"] },
    { p: "Relaciona la función de posición de una partícula con su función de velocidad.\n1. x(t) = {1|3}(t^{3} + 3)\n2. x(t) = {1|2}(t^{2} + 1)\n3. x(t) = {1|3} cos 3t\n4. x(t) = {1|2}(1 + 2t)\n\nA. v(t) = t\nB. v(t) = 1\nC. v(t) = t^{2}\nD. v(t) = −sen 3t", r: ["1C, 2A, 3D, 4B", "1D, 2C, 3A, 4B", "1C, 2B, 3D, 4A", "1D, 2B, 3C, 4A"] },
    { p: "Un esquiador de 80 kg parte del reposo y desciende sin fricción por una ladera de 9 m de altura. ¿Con qué velocidad llega a la base? (g = 9.8 m/s^{2})", r: ["13.28 m/s", "534.1 m/s", "53.41 m/s", "132.8 m/s"] },
    { p: "Calcula el gasto de un líquido que llena un recipiente de 540 L en 3 minutos.", r: ["0.003 m^{3}/s", "30 m^{3}/s", "300 m^{3}/s", "0.03 m^{3}/s"] },
    { p: "Una fuente de 21 V alimenta a R_{1} = {3|4} Ω y R_{2} = 1 Ω conectadas en paralelo, y ese conjunto está en serie con R_{3} = {4|7} Ω. ¿Cuál es la caída de tensión en R_{1}, R_{2} y R_{3}, respectivamente?", r: ["9 V, 9 V, 12 V", "3 V, 6 V, 9 V", "3 V, 3 V, 9 V", "6 V, 9 V, 12 V"] },
    { p: "Una persona mueve una caja de 20 kg una distancia horizontal de 3 m con una fuerza de 20 N dirigida 60° por debajo de la horizontal. ¿Qué trabajo realizan esa fuerza y la gravedad, respectivamente?", r: ["30 J, 0 J", "10 J, 300 J", "30 J, 300 J", "10 J, 0 J"] },
    { p: "¿Cuáles son las unidades de la corriente eléctrica?", r: ["Coulomb / segundo", "Volt · metro", "Watt · segundo", "Coulomb · segundo"] },
    { p: "En la expresión v(t) = ω_{0}A cos(ω_{0}t), la velocidad se mide en cm/s. ¿Cuáles son las unidades de A y ω_{0}, respectivamente?", r: ["cm y 1/s", "cm/s^{2} y 1/s", "cm/s^{2} y cm", "cm y cm"] },
    { p: "¿Cuál es el ángulo entre el vector S = 4i − 3j y el vector L = 3i + 4j?", r: ["90°", "0°", "45°", "180°"] },
    { p: "Un automóvil recorre 200 km: los primeros 140 km a una velocidad media de 70 km/h y los últimos 60 km a 60 km/h. ¿Cuánto dura el viaje?", r: ["3.0 h", "1.5 h", "2.0 h", "3.5 h"] },
    { p: "Se suelta una piedra desde una altura de 4 m. ¿Cuánto tiempo tarda en caer al suelo?", r: ["0.9 s", "1.5 s", "2.9 s", "3.5 s"] },
    { p: "La velocidad de un auto en el plano XY es v(t) = 3t i − {4|t} j. ¿Cuáles son las componentes a_{x} y a_{y} de su aceleración?", r: ["3 y {4|t^{2}}", "{3|2}t^{2} y −4t", "3 y −{1|t^{2}}", "{3|2}t^{2} y 4"] },
    { p: "Relaciona el principio con su descripción.\n1. Pascal\n2. Bernoulli\n3. Arquímedes\n\nA. En un flujo horizontal, los puntos de mayor velocidad tienen menor presión\nB. Todo cuerpo sumergido recibe un empuje igual al peso del fluido desplazado\nC. La presión ejercida sobre un fluido se transmite con igual intensidad a todos sus puntos", r: ["1C, 2A, 3B", "1B, 2A, 3C", "1B, 2C, 3A", "1C, 2B, 3A"] },
    { p: "El vector A apunta hacia abajo y a la izquierda, y forma 60° con la parte negativa del eje Y. Si B = 3j y C = 12i + 9j, ¿qué magnitud debe tener A para que la resultante A + B + C sea horizontal?", r: ["24", "12", "16", "18"] },
    { p: "Un tanque abierto tiene en la base un orificio de 500 cm^{2}. ¿Qué profundidad debe tener el agua para que salgan 2 m^{3}/s por el orificio? (g = 9.8 m/s^{2})", r: ["81.6 m", "8.16 m", "40.0 m", "163.2 m"] },
    { p: "Ordena de mayor a menor la magnitud del campo eléctrico que produce una carga puntual a las distancias r_{1} = 5 cm, r_{2} = 10 cm, r_{3} = 15 cm y r_{4} = 20 cm.", r: ["E_{1}, E_{2}, E_{3}, E_{4}", "E_{4}, E_{3}, E_{2}, E_{1}", "E_{1}, E_{4}, E_{3}, E_{2}", "E_{4}, E_{1}, E_{2}, E_{3}"] },
    { p: "Una superficie _____ mantiene en todos sus puntos el mismo valor del _____ eléctrico.", r: ["equipotencial – potencial", "cerrada – campo", "simétrica – potencial", "equivalente – campo"] },
    { p: "¿Cuánto tiempo tarda un objeto en triplicar su velocidad si se lanza verticalmente hacia abajo a 9.8 m/s?", r: ["2 s", "1 s", "4 s", "5 s"] },
    { p: "Una bobina de 200 espiras tiene un flujo magnético que aumenta a razón de 0.01 Wb/s. Según la ley de Faraday-Lenz, ¿cuál es la fuerza electromotriz inducida?", r: ["−2 V", "1 V", "2 V", "−1 V"] },
    { p: "Un jinete cabalga 3 km al norte y después 4 km al oeste. ¿Cuál fue su desplazamiento?", r: ["5 km, 37° al norte del oeste", "5 km, 37° al este del norte", "7 km, 37° al norte del oeste", "7 km, 37° al norte del este"] },
    { p: "Tres resistencias, R_{1} = 2 Ω, R_{2} = 3 Ω y R_{3} = 3 Ω, están en paralelo, y el conjunto está en serie con R_{4} = {1|7} Ω. ¿Cuál es la resistencia equivalente?", r: ["1 Ω", "{1|7} Ω", "{1|3} Ω", "3 Ω"] },
    { p: "Ordena las sustancias de menor a mayor densidad.\n1. Agua\n2. Oro\n3. Madera de pino\n4. Alcohol", r: ["3, 4, 1, 2", "3, 1, 2, 4", "2, 1, 4, 3", "2, 4, 3, 1"] },
    { p: "La aceleración de un cuerpo es _____ proporcional a la fuerza aplicada, y el cociente de la fuerza entre la aceleración es _____.", r: ["directamente – constante", "inversamente – variable", "directamente – variable", "inversamente – constante"] },
    { p: "Ordena los casos de menor a mayor según el tiempo que tarda el fluido en pasar por la sección transversal.\n1. Gasto 0.05 m^{3}/s, volumen 20 m^{3}\n2. Gasto 0.1 m^{3}/s, volumen 3 m^{3}\n3. Gasto 0.03 m^{3}/s, volumen 1.8 m^{3}\n4. Gasto 0.3 m^{3}/s, volumen 27 m^{3}", r: ["2, 3, 4, 1", "1, 4, 3, 2", "1, 3, 4, 2", "2, 4, 3, 1"] },
    { p: "Ordena los resortes de mayor a menor según su constante de elasticidad.\n1. Fuerza 1 N, deformación 0.2 m\n2. Fuerza 5 N, deformación 1.10 m\n3. Fuerza 3 N, deformación 0.05 m\n4. Fuerza 6 N, deformación 0.25 m", r: ["3, 4, 1, 2", "3, 1, 4, 2", "2, 1, 4, 3", "2, 4, 1, 3"] },
    { p: "Relaciona el concepto con su expresión.\n1. Ley de Coulomb\n2. Campo eléctrico (definición)\n3. Momento dipolar eléctrico\n4. Campo de una partícula cargada\n\nA. E = {1|4πε_{0}} {Q|r^{2}}\nB. F = k {q_{1}q_{2}|r^{2}}\nC. p = qd\nD. E = {F|q_{0}}", r: ["1B, 2D, 3C, 4A", "1A, 2D, 3B, 4C", "1B, 2C, 3D, 4A", "1A, 2C, 3D, 4B"] },
    { p: "Relaciona el concepto con su descripción.\n1. Capacitancia\n2. Carga eléctrica\n3. Campo eléctrico\n4. Conservación de la carga\n\nA. Propiedad física de las partículas por la que se atraen o se repelen\nB. Cualidad de los conductores para almacenar carga\nC. Fuerza sobre una partícula de prueba dividida entre la carga de esa partícula\nD. La carga total de un sistema aislado permanece constante", r: ["1B, 2A, 3C, 4D", "1B, 2C, 3A, 4D", "1D, 2B, 3A, 4C", "1D, 2A, 3B, 4C"] },
    { p: "¿Qué rama de la física estudia los efectos que se producen entre los cuerpos debido a sus cargas eléctricas en reposo?", r: ["Electrostática", "Electrodinámica", "Magnetismo", "Termodinámica"] },
    { p: "Calcula la longitud de un alambre de cobre (ρ = 1.72 × 10^{−8} Ω·m) de sección circular y 1 mm de diámetro para que su resistencia sea de 0.5 Ω.", r: ["22.8 m", "12.3 m", "122.8 m", "228 m"] },
    { p: "¿Cuáles son las dimensiones de la permitividad eléctrica del vacío? (M = masa, L = longitud, T = tiempo, A = corriente eléctrica)", r: ["M^{−1}L^{−3}T^{4}A^{2}", "M^{−1}L^{−3}T^{2}A^{2}", "ML^{3}T^{−4}A^{−2}", "ML^{3}T^{−2}A^{−2}"] },
    { p: "Desde la azotea de un edificio de altura H se lanza una pelota hacia arriba con velocidad u. El tiempo que tarda en bajar desde el punto más alto hasta el suelo es n veces el tiempo de subida. ¿Cuánto vale H?", r: ["H = {u^{2}(n^{2} − 1)|2g}", "H = {u^{2}n^{2}|g}", "H = {u(n + 1)|g}", "H = {u^{2}(n + 1)|2g}"] },
    { p: "Una flecha se dispara horizontalmente hacia un blanco que está a 70 m y al mismo nivel, y pega 19.6 cm por debajo del centro. ¿Con qué velocidad se disparó? (g = 9.8 m/s^{2})", r: ["350 m/s", "125 m/s", "250 m/s", "425 m/s"] },
    { p: "¿Cuál es el coeficiente de expansión volumétrica de un gas ideal que se expande según PT = constante?", r: ["{2|T}", "{2|T^{2}}", "2T^{2}", "2T"] },
    { p: "La _____ de un sistema de fuerzas es la fuerza que produce por sí sola el mismo efecto que las demás; por ello, es capaz de _____ al sistema.", r: ["resultante – sustituir", "equilibrante – sustituir", "equilibrante – unificar", "resultante – anular"] },
    { p: "Calcula el calor, en calorías, que se suministra a una barra de cobre de 1 kg para llevarla de 20 °C a 100 °C. (c = 0.092 cal/g·°C)", r: ["7360", "36", "730", "36 700"] },
    { p: "Relaciona el concepto con su definición.\n1. Tono\n2. Timbre\n3. Frecuencia\n4. Intensidad\n\nA. Cualidad que permite distinguir sonidos agudos y graves\nB. Número de ciclos por segundo\nC. Potencia acústica por unidad de área\nD. Cualidad que distingue dos sonidos de igual frecuencia e intensidad emitidos por fuentes distintas", r: ["1A, 2D, 3B, 4C", "1C, 2D, 3B, 4A", "1A, 2C, 3D, 4B", "1C, 2B, 3D, 4A"] },
    { p: "Una carga positiva se mueve en dirección +x dentro de un campo magnético dirigido hacia +y. ¿Hacia dónde apunta la fuerza de Lorentz?", r: ["Hacia +z", "Hacia −z", "Hacia +x", "Hacia −y"] },
    { p: "Un objeto de 2 cm se coloca a 12 cm de una lente convergente con distancia focal de 8 cm. ¿A qué distancia de la lente se forma la imagen?", r: ["24 cm", "4 cm", "16 cm", "64 cm"] },
  ],
};
