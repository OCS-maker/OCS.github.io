/* ==========================================================================
   BANCO DE PREGUNTAS IPN · QUÍMICA   (45 preguntas)
   Se usa en: Sociales y Administrativas (Química I y II)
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

BANCO["ipn-quimica-sociales"] = {
  nombre: "Química",
  preguntas: [
    { p: "De la siguiente lista, identifica los fenómenos físicos.\n1. Combustión de un pedazo de madera\n2. Romper una hoja de papel\n3. Evaporación del alcohol\n4. Corrosión de un clavo\n5. Cortar leña", r: ["2, 3 y 5", "1, 3 y 4", "2, 4 y 5", "1, 2 y 4"] },
    { p: "La ley de _____ enuncia que, en una reacción química, la suma de la masa de los reactivos es igual a la suma de la masa de los productos.", r: ["conservación de la masa", "las proporciones múltiples", "los gases ideales", "Avogadro"] },
    { p: "Es el cambio directo del estado sólido al gaseoso.", r: ["Sublimación", "Evaporación", "Licuefacción", "Condensación"] },
    { p: "¿Qué método de separación se usa en la industria para obtener licores como el vodka?", r: ["Destilación", "Filtración", "Decantación", "Cristalización"] },
    { p: "¿Cómo se llama la energía que se obtiene al mover turbinas con las mareas?", r: ["Mareomotriz", "Eólica", "Geotérmica", "Fotovoltaica"] },
    { p: "A partir de la reacción de un metal y _____ se forma una sal binaria.", r: ["un no metal", "agua", "otro metal", "un óxido no metálico"] },
    { p: "¿Cuántos moles hay en 0.9 g de glucosa (C_{6}H_{12}O_{6}), si su masa molar es de 180 g/mol?", r: ["0.005 mol", "0.0015 mol", "0.002 mol", "0.05 mol"] },
    { p: "Relaciona el tipo de reacción química con su ecuación.\n1. Síntesis\n2. Descomposición\n3. Sustitución doble\n4. Sustitución simple\n\nA. NaOH + HCl → NaCl + H_{2}O\nB. 2Na + 2H_{2}O → 2NaOH + H_{2}\nC. 4Na + O_{2} → 2Na_{2}O\nD. 2NaCl → 2Na + Cl_{2}", r: ["1C, 2D, 3A, 4B", "1D, 2C, 3B, 4A", "1C, 2B, 3D, 4A", "1D, 2A, 3C, 4B"] },
    { p: "En una molécula de 1,2-dicloroeteno, los átomos de cloro pueden estar del mismo lado del doble enlace o en lados opuestos. ¿Qué tipo de isomería es?", r: ["Cis-trans", "Óptica", "De cadena", "De posición"] },
    { p: "Identifica el grupo funcional de los aldehídos.", r: ["R–CHO", "R–CO–R′", "R–COOH", "R–COO–R′"] },
    { p: "¿Cuál es el nombre IUPAC del compuesto (CH_{3})_{2}C=CBr–CH_{2}–CH_{2}–CH(CH_{3})_{2}?", r: ["3-bromo-2,6-dimetil-2-hepteno", "3-bromo-2,6-dietil-2-hepteno", "5-bromo-2-metil-5-hepteno", "5-bromo-6-etil-5-hepteno"] },
    { p: "¿Cuál es el ángulo de enlace que se forma en la hibridación sp^{3} del carbono?", r: ["109.5°", "90°", "120°", "180°"] },
    { p: "¿Cómo es el modelo atómico de Thomson?", r: ["Una esfera de carga positiva con electrones incrustados", "Una esfera sólida e indivisible", "Un núcleo rodeado de electrones en órbitas con energía definida", "Un núcleo rodeado de nubes de probabilidad"] },
    { p: "Ordena los elementos de forma ascendente según su electronegatividad.\n1. Be\n2. Cr\n3. Cl\n4. Sc\n5. As", r: ["4, 1, 2, 5, 3", "1, 4, 2, 5, 3", "4, 1, 5, 3, 2", "1, 3, 5, 4, 2"] },
    { p: "Tipo de enlace entre elementos de alta electronegatividad que se forma al compartir pares de electrones.", r: ["Covalente", "Iónico", "Metálico", "Puente de hidrógeno"] },
    { p: "¿Cuál de las siguientes sustancias contiene enlaces covalentes polares?", r: ["H_{2}O", "H_{2}", "O_{2}", "N_{2}"] },
    { p: "Isótopo utilizado en radioterapia contra el cáncer y para esterilizar equipo médico.", r: ["Cobalto-60", "Carbono-12", "Plomo-208", "Carbono-14"] },
    { p: "¿Cuáles son los coeficientes que balancean la ecuación?\n_____ Al + _____ H_{2}SO_{4} → _____ Al_{2}(SO_{4})_{3} + _____ H_{2}", r: ["2, 3, 1, 3", "2, 2, 3, 1", "3, 2, 3, 1", "3, 3, 2, 3"] },
    { p: "Determina la composición porcentual de la aspirina, C_{9}H_{8}O_{4} (C = 12, H = 1, O = 16 g/mol).", r: ["C 60 %, H 4.4 %, O 35.6 %", "C 50 %, H 8.0 %, O 42.0 %", "C 75 %, H 9.0 %, O 16.0 %", "C 80 %, H 4.0 %, O 16.0 %"] },
    { p: "¿Cuál es el nombre del radical alquilo CH_{3}–CH(R)–CH_{2}–CH_{3}, donde R es el punto de unión?", r: ["Sec-butil", "Butil", "Isobutil", "Ter-butil"] },
    { p: "Según la reacción 2Al + 6NaOH → 2Na_{3}AlO_{3} + 3H_{2}, ¿cuántos moles de H_{2} resultan de 0.46 moles de NaOH con exceso de aluminio?", r: ["0.23 mol", "0.46 mol", "0.70 mol", "3.00 mol"] },
    { p: "¿Qué grupo funcional está presente en CH_{3}–CH_{2}–CH_{2}–COO–CH(CH_{3})–CH_{2}–CH_{3}?", r: ["Éster", "Éter", "Cetona", "Alcohol"] },
    { p: "¿Cuál de los siguientes compuestos es un óxido metálico?", r: ["Li_{2}O", "SO_{3}", "LiHCO_{3}", "Na_{2}SO_{4}"] },
    { p: "¿Cuántos electrones aloja como máximo el subnivel d?", r: ["10", "2", "6", "14"] },
    { p: "Los metales alcalinotérreos pertenecen al grupo _____ de la tabla periódica.", r: ["II A", "I A", "III A", "IV A"] },
    { p: "¿Cuál de los siguientes es un cambio químico?", r: ["La oxidación de un clavo", "La fusión del hielo", "La evaporación del alcohol", "El corte de una hoja de papel"] },
    { p: "¿Qué método permite separar el alcohol del agua con base en sus puntos de ebullición?", r: ["Destilación", "Filtración", "Decantación", "Imantación"] },
    { p: "¿Qué partícula subatómica tiene carga negativa?", r: ["Electrón", "Protón", "Neutrón", "Positrón"] },
    { p: "¿Cuántos electrones caben como máximo en el segundo nivel de energía?", r: ["8", "2", "18", "32"] },
    { p: "¿Qué tipo de enlace se forma cuando dos átomos comparten electrones?", r: ["Covalente", "Iónico", "Metálico", "Puente de hidrógeno"] },
    { p: "¿Cuál es la fórmula del hidróxido de calcio?", r: ["Ca(OH)_{2}", "CaOH", "CaO", "CaH_{2}"] },
    { p: "¿Cuál es el nombre del compuesto HCl disuelto en agua?", r: ["Ácido clorhídrico", "Ácido clórico", "Cloruro de sodio", "Ácido sulfúrico"] },
    { p: "¿Qué coeficientes balancean la ecuación _____H_{2} + _____O_{2} → _____H_{2}O?", r: ["2, 1, 2", "1, 1, 1", "2, 2, 1", "1, 2, 2"] },
    { p: "¿Cuál es la masa molar del agua, H_{2}O? (H = 1, O = 16)", r: ["18 g/mol", "17 g/mol", "16 g/mol", "34 g/mol"] },
    { p: "¿Cuántos moles hay en 36 g de agua? (masa molar = 18 g/mol)", r: ["2", "0.5", "18", "54"] },
    { p: "¿A qué grupo de la tabla periódica pertenecen el helio, el neón y el argón?", r: ["Gases nobles", "Halógenos", "Metales alcalinos", "Metales alcalinotérreos"] },
    { p: "¿Cómo se llama el paso del estado gaseoso al líquido?", r: ["Condensación", "Sublimación", "Solidificación", "Fusión"] },
    { p: "La ley de la conservación de la masa, que dice que la materia no se crea ni se destruye en una reacción, se debe a:", r: ["Antoine Lavoisier", "John Dalton", "Niels Bohr", "Amedeo Avogadro"] },
    { p: "¿Qué indica el número atómico de un elemento?", r: ["El número de protones", "El número de neutrones", "La suma de protones y neutrones", "El número de niveles de energía"] },
    { p: "¿Cuál de las siguientes sustancias es un elemento?", r: ["Oro", "Agua", "Sal de mesa", "Acero"] },
    { p: "¿Qué valencia tiene normalmente el oxígeno en sus óxidos?", r: ["−2", "+2", "−1", "+1"] },
    { p: "¿Cómo se clasifica la reacción CaCO_{3} → CaO + CO_{2}?", r: ["Descomposición", "Síntesis", "Sustitución simple", "Sustitución doble"] },
    { p: "¿Cuál es el elemento más electronegativo de la tabla periódica?", r: ["Flúor", "Oxígeno", "Cloro", "Francio"] },
    { p: "Al bajar por un grupo de la tabla periódica, el radio atómico generalmente:", r: ["aumenta", "disminuye", "no cambia", "se hace cero"] },
    { p: "¿Cuál es el nombre del compuesto Fe_{2}O_{3} en la nomenclatura Stock?", r: ["Óxido de hierro (III)", "Óxido de hierro (II)", "Hidróxido de hierro (III)", "Hierro (II) oxigenado"] },
  ],
};
