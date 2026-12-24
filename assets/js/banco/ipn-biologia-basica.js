/* ==========================================================================
   BANCO DE PREGUNTAS IPN · BIOLOGÍA   (55 preguntas)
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

BANCO["ipn-biologia-basica"] = {
  nombre: "Biología",
  preguntas: [
    { p: "¿Cuál es la rama de la Biología que estudia los genes, la herencia y la variación en los seres vivos?", r: ["Genética", "Zoología", "Citología", "Ecología"] },
    { p: "Relaciona la teoría del origen de la vida con su postulado.\n1. Generación espontánea\n2. Quimiosintética\n3. Panspermia\n\nA. La vida puede surgir de la materia inanimada\nB. La vida no se originó en la Tierra, sino que llegó del espacio exterior\nC. La vida se originó a partir de moléculas orgánicas simples que se combinaron en una atmósfera reductora", r: ["1A, 2C, 3B", "1A, 2B, 3C", "1B, 2A, 3C", "1B, 2C, 3A"] },
    { p: "¿Qué células son las más abundantes en el tejido sanguíneo y, si disminuyen, pueden causar anemia?", r: ["Glóbulos rojos", "Células plasmáticas", "Plaquetas", "Leucocitos"] },
    { p: "¿Cuál es la parte del microscopio que sostiene la preparación?", r: ["Platina", "Ocular", "Objetivo", "Condensador"] },
    { p: "En los niveles de organización átomo, molécula, célula, tejido, _____, sistema e individuo, ¿cuál falta?", r: ["órgano", "población", "organelo", "comunidad"] },
    { p: "Relaciona la parte del microscopio con su función.\n1. Ocular\n2. Platina\n3. Lámpara\n4. Diafragma\n\nA. Controla la cantidad de luz que pasa por la muestra\nB. Amplía la imagen generada por el objetivo\nC. Ilumina la muestra desde abajo\nD. Sostiene la muestra para su observación", r: ["1B, 2D, 3C, 4A", "1A, 2B, 3C, 4D", "1A, 2C, 3B, 4D", "1B, 2C, 3D, 4A"] },
    { p: "Relaciona la biomolécula con su descripción.\n1. Ácidos nucleicos\n2. Carbohidratos\n3. Fosfolípidos\n4. Proteínas\n\nA. Azúcares formados por uno o más anillos\nB. Cabeza hidrofílica y dos colas hidrofóbicas\nC. Cadenas plegadas de aminoácidos\nD. Cadenas de nucleótidos, como la doble hélice", r: ["1D, 2A, 3B, 4C", "1B, 2A, 3C, 4D", "1B, 2C, 3A, 4D", "1D, 2B, 3A, 4C"] },
    { p: "¿Cuál es un ejemplo de productor en una cadena alimenticia?", r: ["Árbol", "Búho", "Lombriz", "Murciélago"] },
    { p: "Selecciona el componente principal de la membrana celular.", r: ["Fosfolípidos", "ARN", "Celulosa", "Glucógeno"] },
    { p: "¿En qué relación una especie se beneficia y la otra no se ve afectada?", r: ["Comensalismo", "Parasitismo", "Depredación", "Competencia"] },
    { p: "¿Cómo se llama la cubierta de proteína que protege el material genético de un virus?", r: ["Cápside", "Collar", "Fibra", "Citoplasma"] },
    { p: "Las mitocondrias son conocidas como las _____ de la célula porque producen ATP.", r: ["centrales energéticas", "proteasas", "promotoras", "desintoxicadoras"] },
    { p: "¿Qué tipo de biomolécula es el ADN?", r: ["Ácido nucleico", "Lípido", "Proteína", "Carbohidrato"] },
    { p: "Los organismos _____ generan sus nutrientes a partir de sustancias inorgánicas como el agua y el dióxido de carbono, mientras que los _____ requieren moléculas orgánicas.", r: ["autótrofos – heterótrofos", "carnívoros – autótrofos", "heterótrofos – autótrofos", "omnívoros – heterótrofos"] },
    { p: "En la _____ se emplean células madre para reparar o reemplazar tejido dañado.", r: ["biotecnología", "citología", "taxonomía", "anatomía"] },
    { p: "El metabolismo es el conjunto de reacciones _____ que ocurren dentro de una célula.", r: ["químicas", "nucleares", "digestivas", "fotosintéticas"] },
    { p: "Se le llama _____ a un organismo que es una copia genética exacta de otro.", r: ["clon", "híbrido", "mutante", "transgénico"] },
    { p: "¿Qué biomolécula es esencial para la construcción y reparación de tejidos en el cuerpo?", r: ["Proteínas", "Grasas", "Vitaminas", "Carbohidratos"] },
    { p: "¿Qué producto se obtiene al final de la fase oscura (ciclo de Calvin) de la fotosíntesis?", r: ["Glucosa", "Dióxido de carbono", "Agua", "Oxígeno"] },
    { p: "Relaciona las rutas metabólicas con sus características.\n1. Anabolismo\n2. Catabolismo\n\nA. Implica procesos de reducción química\nB. Descompone moléculas complejas\nC. Implica procesos de oxidación química\nD. Sintetiza moléculas complejas", r: ["1AD, 2BC", "1AB, 2CD", "1BC, 2AD", "1CD, 2AB"] },
    { p: "Identifica el proceso por el que algunas células obtienen energía en ausencia de oxígeno.", r: ["Fermentación", "Fosforilación oxidativa", "Fotosíntesis", "Ciclo de Krebs"] },
    { p: "Durante la metafase, los cromosomas se _____ en el centro de la célula, zona conocida como placa ecuatorial.", r: ["alinean", "separan", "duplican", "descondensan"] },
    { p: "¿Qué tipo de células forman los tejidos y órganos de los animales?", r: ["Somáticas", "Gametos", "Germinales", "Procariotas"] },
    { p: "Las moléculas _____ están constituidas principalmente por carbono, hidrógeno y oxígeno.", r: ["orgánicas", "iónicas", "metálicas", "inorgánicas"] },
    { p: "Un conjunto de panteras de la misma especie que habitan en la misma zona representa el nivel de organización llamado:", r: ["población", "individuo", "comunidad", "ecosistema"] },
    { p: "Selecciona la estructura que presentan todos los tipos de células.", r: ["Membrana celular", "Núcleo", "Cloroplastos", "Mitocondrias"] },
    { p: "Una célula con pared celular, cloroplastos y una gran vacuola central es de tipo:", r: ["vegetal", "animal", "fúngica", "procariota"] },
    { p: "Ordena la jerarquía taxonómica, de la categoría más amplia a la más específica.\n1. Dominio\n2. Especie\n3. Género\n4. Familia\n5. Reino", r: ["1, 5, 4, 3, 2", "1, 3, 2, 5, 4", "3, 5, 2, 1, 4", "5, 1, 4, 3, 2"] },
    { p: "Relaciona la fase de la división celular con su evento.\n1. Profase\n2. Metafase\n3. Anafase\n4. Telofase\n5. Citocinesis\n\nA. Las cromátidas llegan a los polos y se descondensan\nB. Las cromátidas hermanas se separan hacia los polos\nC. Los cromosomas se alinean en el centro de la célula\nD. La cromatina se condensa y forma cromosomas visibles\nE. La célula termina de dividirse y forma dos células", r: ["1D, 2C, 3B, 4A, 5E", "1D, 2B, 3C, 4A, 5E", "1B, 2C, 3A, 4D, 5E", "1D, 2A, 3B, 4E, 5C"] },
    { p: "Selecciona el elemento que es un factor biótico de un ecosistema.", r: ["Las plantas con flores", "La temperatura", "El viento", "La luz solar"] },
    { p: "El anabolismo es un conjunto de reacciones que _____ moléculas complejas a partir de moléculas más simples.", r: ["sintetizan", "degradan", "acomodan", "oxidan"] },
    { p: "¿Qué ruta metabólica descompone una molécula compleja en moléculas simples y libera ATP?", r: ["Catabolismo", "Anabolismo", "Fotosíntesis", "Síntesis de proteínas"] },
    { p: "El proceso de trasladar sangre o componentes sanguíneos de un donante a un receptor se conoce como:", r: ["transfusión", "deleción", "transmisión", "transcripción"] },
    { p: "¿Qué estructura del sistema reproductor femenino es responsable de la producción de óvulos?", r: ["Ovarios", "Útero", "Vagina", "Trompas de Falopio"] },
    { p: "En el flujo de información genética, ¿cómo se llama el paso de ARN a proteína?", r: ["Traducción", "Replicación", "Transcripción", "Fermentación"] },
    { p: "¿Qué estructura de la célula animal contiene el material genético y está rodeada por una doble membrana con poros?", r: ["Núcleo", "Nucléolo", "Lisosoma", "Aparato de Golgi"] },
    { p: "Una esponja forma una pequeña yema en su cuerpo que después se desprende y crece como un nuevo individuo. ¿Qué tipo de reproducción es?", r: ["Gemación", "Fisión binaria", "Esporulación", "Reproducción sexual"] },
    { p: "El rechazo de un trasplante se debe a la reacción del sistema _____ del receptor, que percibe el órgano trasplantado como un cuerpo extraño.", r: ["inmunológico", "muscular", "nervioso", "excretor"] },
    { p: "Lo primero que ocurre en la respiración celular es la _____, en la que la glucosa se _____ para producir piruvato.", r: ["glucólisis – descompone", "fotosíntesis – descompone", "fermentación láctica – fusiona", "fermentación alcohólica – fusiona"] },
    { p: "¿Cuál es la fase del ciclo celular que sigue a la mitosis en las células que vuelven a dividirse?", r: ["G1", "S", "G2", "Profase"] },
    { p: "Gregor Mendel es conocido como el padre de la _____ por sus estudios sobre la herencia.", r: ["genética", "zoología", "botánica", "histología"] },
    { p: "¿Cuál es la primera etapa del método científico?", r: ["Observación", "Experimentación", "Análisis de datos", "Formulación de hipótesis"] },
    { p: "¿Qué estructura está presente en las células vegetales, pero no en las animales?", r: ["Pared celular", "Núcleo", "Ribosoma", "Mitocondria"] },
    { p: "¿Qué teoría postula que la célula es la unidad estructural y funcional de todos los seres vivos?", r: ["Celular", "Genética", "Metabólica", "Quimiosintética"] },
    { p: "Relaciona la biomolécula con su definición.\n1. Lípidos\n2. Proteínas\n3. Carbohidratos\n4. Ácidos nucleicos\n\nA. Compuestos de carbono, hidrógeno y oxígeno que son una fuente principal de energía\nB. Grupo diverso que incluye grasas, aceites, ceras y algunas vitaminas\nC. Moléculas formadas por nucleótidos\nD. Macromoléculas formadas por cadenas de aminoácidos", r: ["1B, 2D, 3A, 4C", "1A, 2B, 3C, 4D", "1B, 2A, 3D, 4C", "1A, 2C, 3B, 4D"] },
    { p: "Un frotis es una técnica que sirve para:", r: ["observar células bajo un microscopio", "clonar células", "congelar células", "cultivar células en un laboratorio"] },
    { p: "¿Qué tipo de material genético puede contener un virus?", r: ["ADN o ARN", "Lípidos", "Proteínas", "Aminoácidos"] },
    { p: "Además del ATP, ¿qué otra sustancia se produce en la fase de liberación de energía de la glucólisis?", r: ["NADH", "Dióxido de carbono", "Oxígeno", "Glucosa"] },
    { p: "¿Qué biomolécula metabolizan primero los organismos para obtener energía de manera rápida?", r: ["Carbohidratos", "Grasas", "Proteínas", "Vitaminas"] },
    { p: "La función principal del núcleo celular es:", r: ["almacenar la información genética", "digerir nutrientes", "producir ATP", "realizar la fotosíntesis"] },
    { p: "¿Qué teoría propone que la vida en la Tierra pudo originarse a partir de sustancias orgánicas que llegaron en meteoritos?", r: ["Panspermia", "Generación espontánea", "Selección natural", "Big Bang"] },
    { p: "¿Cuál es la función principal de las trompas de Falopio?", r: ["Ser el lugar de la fecundación", "Producir hormonas", "Implantar el embrión", "Producir moco cervical"] },
    { p: "Según la presencia o ausencia de un núcleo definido, las células se clasifican en:", r: ["procariotas y eucariotas", "animales y vegetales", "autótrofas y heterótrofas", "haploides y diploides"] },
    { p: "¿Cuál de las siguientes es una molécula inorgánica necesaria para la vida?", r: ["Agua", "ADN", "Glucosa", "Proteína"] },
    { p: "Relaciona la biomolécula con su función en los seres vivos.\n1. Grasas\n2. Proteínas\n3. Vitaminas\n4. Carbohidratos\n\nA. Actúan como enzimas que catalizan reacciones químicas\nB. Se requieren en pequeñas cantidades y tienen funciones específicas\nC. Son una reserva de energía que se almacena en el tejido adiposo\nD. Son la principal fuente de energía rápida", r: ["1C, 2A, 3B, 4D", "1A, 2D, 3C, 4B", "1A, 2C, 3D, 4B", "1C, 2B, 3A, 4D"] },
  ],
};
