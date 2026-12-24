/* ==========================================================================
   BANCO DE PREGUNTAS IPN · BIOLOGÍA   (49 preguntas)
   Se usa en: Médico Biológicas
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

BANCO["ipn-biologia-medica"] = {
  nombre: "Biología",
  preguntas: [
    { p: "La _____ de un organismo de la cadena alimenticia puede causar un desequilibrio en el ecosistema.", r: ["eliminación", "atracción", "clonación", "observación"] },
    { p: "¿Cuál de las siguientes especies es endémica de México y está en peligro de extinción?", r: ["Vaquita marina", "Elefante", "Oso polar", "Oso panda"] },
    { p: "En el dogma central de la biología molecular, ¿cómo se llama el proceso por el que el ADN produce una copia de sí mismo?", r: ["Replicación", "Traducción", "Transcripción", "Fermentación"] },
    { p: "¿Cuál es la función de los objetivos del microscopio óptico?", r: ["Ampliar la imagen del espécimen", "Ajustar la cantidad de luz", "Sostener el microscopio", "Sostener el espécimen"] },
    { p: "El aparato de Golgi modifica, clasifica y _____ las proteínas para que sean transportadas fuera de la célula.", r: ["empaqueta", "combina", "destruye", "sintetiza"] },
    { p: "¿Cuáles de las siguientes células son propias del tejido nervioso?\n1. Gliales\n2. Epiteliales\n3. Neuronas\n4. Sanguíneas", r: ["1 y 3", "2 y 3", "1 y 4", "2 y 4"] },
    { p: "¿Cuál de los siguientes es un hueso largo?", r: ["Fémur", "Costilla", "Escápula", "Vértebra"] },
    { p: "Es un líquido claro que contiene glóbulos blancos, proteínas y grasas, y que circula por su propia red de vasos.", r: ["Linfa", "Sangre", "Bilis", "Orina"] },
    { p: "La unión de un óvulo grande e inmóvil con un espermatozoide pequeño y móvil es característica de:", r: ["los animales", "las bacterias", "los virus", "los priones"] },
    { p: "¿Qué factor biogeográfico contribuye a la megadiversidad de México?", r: ["Su ubicación entre las zonas Neártica y Neotropical", "Sus numerosas religiones", "Sus diferentes zonas horarias", "Sus múltiples lenguas indígenas"] },
    { p: "Se denomina _____ a la relación en la que una especie se beneficia a expensas de otra, a la que daña sin matarla de inmediato.", r: ["parasitismo", "mutualismo", "neutralismo", "comensalismo"] },
    { p: "¿Cuál de los siguientes componentes de una pirámide trófica recibe la menor cantidad de energía disponible?", r: ["Un lobo", "Un árbol", "Un escarabajo que come hojas", "Un conejo"] },
    { p: "Es el organelo que en las células vegetales ocupa gran parte del volumen, almacena agua y ayuda a mantener la turgencia.", r: ["Vacuola", "Núcleo", "Nucléolo", "Mitocondria"] },
    { p: "La fotosíntesis es el proceso mediante el cual las plantas usan la luz solar para producir _____ a partir de _____ y agua.", r: ["glucosa – dióxido de carbono", "glucosa – manosa", "manosa – glucosa", "dióxido de carbono – glucosa"] },
    { p: "¿Qué molécula liberan las plantas a la atmósfera durante la fase luminosa de la fotosíntesis?", r: ["Oxígeno", "Glucosa", "Dióxido de carbono", "Nitrógeno"] },
    { p: "¿Cómo se llama la mutación en la que se pierde un fragmento del cromosoma?", r: ["Deleción", "Inserción", "Duplicación", "Translocación"] },
    { p: "¿A qué clasificación pertenecen las vértebras según su forma?", r: ["Huesos irregulares", "Huesos planos", "Huesos largos", "Huesos cortos"] },
    { p: "Es la rama de la biología que estudia la distribución de las especies y de los ecosistemas en el espacio geográfico.", r: ["Biogeografía", "Citología", "Histología", "Genética"] },
    { p: "Relaciona la célula del tejido nervioso con su función.\n1. Oligodendrocito\n2. Microglía\n3. Astrocito\n4. Neurona\n\nA. Transmite señales eléctricas y químicas\nB. Forma la mielina en el sistema nervioso central\nC. Defiende contra patógenos y elimina desechos por fagocitosis\nD. Da soporte estructural y metabólico a las neuronas", r: ["1B, 2C, 3D, 4A", "1B, 2D, 3C, 4A", "1A, 2B, 3D, 4C", "1A, 2D, 3B, 4C"] },
    { p: "Relaciona la rama de la biología con su área de estudio.\n1. Genética\n2. Ecología\n3. Botánica\n4. Zoología\n\nA. Los animales\nB. Las interacciones de los seres vivos con su entorno\nC. La herencia y la variación\nD. Las plantas", r: ["1C, 2B, 3D, 4A", "1C, 2A, 3B, 4D", "1B, 2C, 3A, 4D", "1B, 2D, 3C, 4A"] },
    { p: "¿Qué tipo de tejido muscular tiene fibras cilíndricas y estriadas, con varios núcleos en la periferia, y es de contracción voluntaria?", r: ["Esquelético", "Cardiaco", "Blando", "Liso"] },
    { p: "¿Qué características hacen de la biología una ciencia?\n1. Observación\n2. Experimentación\n3. Reproducibilidad\n4. Métodos no específicos\n5. Falta de evidencia empírica", r: ["1, 2 y 3", "1, 2 y 4", "2, 3 y 5", "2, 4 y 5"] },
    { p: "Es la fase de la mitosis en la que los cromosomas se condensan dentro del núcleo y el huso mitótico comienza a formarse.", r: ["Profase", "Anafase", "Telofase", "Metafase"] },
    { p: "¿En qué organelo de la célula eucariota ocurre el ciclo de Krebs?", r: ["Mitocondria", "Núcleo", "Aparato de Golgi", "Cloroplasto"] },
    { p: "Es el proceso por el que las características hereditarias que dan ventaja en un entorno se transmiten con más frecuencia a las siguientes generaciones.", r: ["Selección natural", "Deriva génica", "Clonación", "Aclimatación"] },
    { p: "¿Cómo se llama el plano anatómico horizontal que divide el cuerpo en una parte superior y otra inferior?", r: ["Transversal", "Coronal", "Sagital", "Oblicuo"] },
    { p: "¿Qué ion se une a la troponina para permitir la contracción muscular?", r: ["Calcio", "Magnesio", "Potasio", "Sodio"] },
    { p: "La fecundación externa, en la que los gametos se liberan al medio y ahí ocurre la fertilización, es característica de la mayoría de los:", r: ["anfibios", "reptiles", "mamíferos", "aves"] },
    { p: "¿Qué síndrome está relacionado con la monosomía del cromosoma X?", r: ["Turner", "Klinefelter", "Down", "Patau"] },
    { p: "¿Qué científico es considerado el padre de la genética?", r: ["Gregor Mendel", "Aristóteles", "Isaac Newton", "Charles Darwin"] },
    { p: "¿Cuál es la función principal del revólver en el microscopio óptico?", r: ["Cambiar entre objetivos de diferente aumento", "Dar soporte y estabilidad a la muestra", "Enfocar la imagen con precisión", "Iluminar el fondo"] },
    { p: "Ordena de principio a fin los pasos de la técnica histológica.\n1. Corte\n2. Tinción\n3. Fijación\n4. Montaje\n5. Inclusión\n6. Aclaramiento\n7. Deshidratación\n8. Obtención de la muestra", r: ["8, 3, 7, 6, 5, 1, 2, 4", "8, 7, 5, 6, 3, 2, 1, 4", "1, 3, 2, 5, 6, 4, 7, 8", "1, 2, 3, 5, 4, 6, 7, 8"] },
    { p: "¿Cuál de los siguientes organismos es autótrofo?", r: ["Un helecho", "Un león", "Una giardia", "Un hongo"] },
    { p: "Ordena los mecanismos según el dogma central de la biología molecular.\n1. Traducción\n2. Replicación\n3. Transcripción", r: ["2, 3, 1", "2, 1, 3", "3, 2, 1", "3, 1, 2"] },
    { p: "Se llaman células _____ todas aquellas del cuerpo que no pertenecen a la línea germinal.", r: ["somáticas", "madre", "procariotas", "haploides"] },
    { p: "El plano anatómico _____ divide el cuerpo humano en una mitad delantera y otra trasera.", r: ["coronal", "transversal", "sagital", "medial"] },
    { p: "¿Cuáles son funciones del tejido conjuntivo?\n1. Contracción y movimiento\n2. Protección y aislamiento\n3. Unión de otros tejidos\n4. Soporte estructural\n5. Conducción de impulsos nerviosos", r: ["2, 3 y 4", "1, 2 y 5", "1, 3 y 4", "2, 4 y 5"] },
    { p: "Ordena los acontecimientos de la contracción muscular.\n1. Liberación de acetilcolina\n2. Unión del calcio con la troponina\n3. Deslizamiento de los filamentos\n4. Estimulación nerviosa\n5. Potencial de acción en la fibra muscular\n6. Liberación de calcio", r: ["4, 1, 5, 6, 2, 3", "4, 5, 1, 2, 6, 3", "5, 1, 2, 4, 3, 6", "1, 4, 6, 5, 3, 2"] },
    { p: "Relaciona el organelo con su función.\n1. Mitocondria\n2. Ribosoma\n3. Lisosoma\n4. Núcleo\n\nA. Síntesis de proteínas\nB. Digestión y reciclaje celular\nC. Almacenamiento y protección del material genético\nD. Producción de energía", r: ["1D, 2A, 3B, 4C", "1A, 2C, 3B, 4D", "1A, 2B, 3C, 4D", "1D, 2B, 3A, 4C"] },
    { p: "Relaciona la hormona con su función.\n1. Hormona del crecimiento\n2. Vasopresina\n3. Tiroxina\n4. Insulina\n\nA. Regula el metabolismo y la temperatura corporal\nB. Facilita la entrada de glucosa a las células\nC. Reduce la cantidad de orina que se produce\nD. Promueve el desarrollo de músculos y huesos", r: ["1D, 2C, 3A, 4B", "1B, 2C, 3A, 4D", "1B, 2A, 3C, 4D", "1D, 2A, 3C, 4B"] },
    { p: "¿Qué célula glial del sistema nervioso central puede envolver con mielina varios axones a la vez?", r: ["Oligodendrocito", "Microglía", "Astrocito", "Célula de Schwann"] },
    { p: "¿Qué cavidad del corazón impulsa la sangre oxigenada hacia la aorta?", r: ["Ventrículo izquierdo", "Ventrículo derecho", "Aurícula izquierda", "Aurícula derecha"] },
    { p: "¿Qué producto, por su consumo excesivo, contribuye más al cambio climático?", r: ["El petróleo", "Las verduras", "El agua", "La sal de mesa"] },
    { p: "Si el ciclo del agua comienza con la evaporación, ordena las fases que siguen.\n1. Infiltración o escorrentía\n2. Precipitación\n3. Condensación", r: ["3, 2, 1", "2, 3, 1", "1, 2, 3", "3, 1, 2"] },
    { p: "¿Qué factor puede ocasionar la especiación simpátrica, es decir, sin separación física de la población?", r: ["La selección disruptiva", "El levantamiento de una cordillera", "La formación de un río", "La separación de los continentes"] },
    { p: "¿Cuál de las siguientes es una aberración cromosómica numérica?", r: ["Trisomía", "Deleción", "Duplicación", "Translocación"] },
    { p: "La frecuencia 2pq en la ecuación de Hardy-Weinberg representa a:", r: ["los heterocigotos", "los homocigotos dominantes", "los homocigotos recesivos", "el alelo dominante"] },
    { p: "¿En qué era geológica habitaron la Tierra los dinosaurios?", r: ["Mesozoica", "Arcaica", "Cenozoica", "Paleozoica"] },
    { p: "La principal consecuencia de la _____ es que causa cambios aleatorios en las frecuencias de los alelos de una población pequeña.", r: ["deriva génica", "selección natural", "adaptación", "selección artificial"] },
  ],
};
