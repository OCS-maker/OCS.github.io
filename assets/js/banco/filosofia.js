/* ==========================================================================
   BANCO DE PREGUNTAS · FILOSOFÍA   (35 preguntas)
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

BANCO["filosofia"] = {
  nombre: "Filosofía",
  preguntas: [
    { p: "¿Qué filósofo griego propuso el método de la mayéutica, que ayuda a «dar a luz» el conocimiento por medio de preguntas?", r: ["Sócrates", "Aristóteles", "Epicuro", "Heráclito"] },
    { p: "Según Platón, el mundo que percibimos con los sentidos es", r: ["Una copia imperfecta del mundo de las ideas", "La única realidad que existe", "Una creación de la voluntad humana", "El resultado del azar de los átomos"] },
    { p: "¿Qué representa la salida del prisionero en la alegoría de la caverna de Platón?", r: ["El paso de la opinión al conocimiento verdadero", "La conquista del poder político", "El rechazo de la razón", "La vida después de la muerte"] },
    { p: "¿Qué filósofo presocrático afirmó que el agua es el principio de todas las cosas?", r: ["Tales de Mileto", "Anaxímenes", "Parménides", "Empédocles"] },
    { p: "La frase «nadie se baña dos veces en el mismo río» expresa la idea de cambio constante de", r: ["Heráclito", "Parménides", "Pitágoras", "Zenón de Elea"] },
    { p: "Para Parménides, el ser es", r: ["Uno, eterno e inmutable", "Cambiante y múltiple", "Una ilusión de la razón", "Un compuesto de átomos y vacío"] },
    { p: "Según Aristóteles, todo ser se explica por cuatro causas. ¿Cuáles son?", r: ["Material, formal, eficiente y final", "Natural, social, moral y divina", "Primera, segunda, tercera y cuarta", "Lógica, física, ética y estética"] },
    { p: "De acuerdo con la ética de Aristóteles, la virtud consiste en", r: ["El término medio entre dos extremos", "La búsqueda del placer inmediato", "La obediencia a la ley divina", "La renuncia a toda emoción"] },
    { p: "Rama de la filosofía que estudia la moral y los actos humanos en cuanto buenos o malos.", r: ["Ética", "Estética", "Ontología", "Lógica"] },
    { p: "Rama de la filosofía que estudia el origen, la validez y los límites del conocimiento.", r: ["Epistemología", "Ética", "Axiología", "Antropología"] },
    { p: "Rama de la filosofía que reflexiona sobre la belleza y el arte.", r: ["Estética", "Metafísica", "Lógica", "Ética"] },
    { p: "Disciplina filosófica que estudia las reglas del razonamiento correcto.", r: ["Lógica", "Estética", "Ontología", "Ética"] },
    { p: "La ontología es la parte de la filosofía que estudia", r: ["El ser en cuanto tal", "Las formas de gobierno", "Las normas de conducta", "Los juicios de gusto"] },
    { p: "¿Qué filósofo llegó a la conclusión «pienso, luego existo» mediante la duda metódica?", r: ["René Descartes", "John Locke", "David Hume", "Immanuel Kant"] },
    { p: "La corriente que sostiene que la razón es la principal fuente del conocimiento es el", r: ["Racionalismo", "Empirismo", "Escepticismo", "Pragmatismo"] },
    { p: "Para John Locke, al nacer la mente es como", r: ["Una hoja en blanco que la experiencia va llenando", "Un conjunto de ideas innatas", "Un reflejo de la mente divina", "Una máquina de deducir verdades"] },
    { p: "¿Cuál de los siguientes filósofos pertenece al empirismo?", r: ["David Hume", "Baruch Spinoza", "René Descartes", "Gottfried Leibniz"] },
    { p: "El imperativo categórico de Kant pide actuar de modo que", r: ["La máxima de la acción pueda volverse ley universal", "Se obtenga el mayor placer posible", "Se cumpla siempre la voluntad del gobernante", "El resultado beneficie a quien actúa"] },
    { p: "Según el utilitarismo de Bentham y Mill, una acción es buena cuando", r: ["Produce la mayor felicidad para el mayor número", "Cumple un deber sin importar el resultado", "Imita a la naturaleza", "Respeta la tradición"] },
    { p: "¿Qué filósofo afirmó que «el hombre es el lobo del hombre» y defendió un Estado fuerte?", r: ["Thomas Hobbes", "Jean-Jacques Rousseau", "John Locke", "Montesquieu"] },
    { p: "En «El contrato social», Rousseau sostiene que la soberanía reside en", r: ["El pueblo", "El monarca", "La Iglesia", "El ejército"] },
    { p: "Para Karl Marx, el motor de la historia es", r: ["La lucha de clases", "El espíritu absoluto", "La selección natural", "El progreso de la ciencia"] },
    { p: "¿Qué filósofo anunció la «muerte de Dios» y propuso la figura del superhombre?", r: ["Friedrich Nietzsche", "Arthur Schopenhauer", "Søren Kierkegaard", "G. W. F. Hegel"] },
    { p: "En la dialéctica de Hegel, los tres momentos son", r: ["Tesis, antítesis y síntesis", "Inicio, nudo y desenlace", "Sensación, percepción e idea", "Causa, medio y efecto"] },
    { p: "La frase «la existencia precede a la esencia» corresponde al existencialismo de", r: ["Jean-Paul Sartre", "Santo Tomás de Aquino", "Auguste Comte", "Platón"] },
    { p: "Según el positivismo de Auguste Comte, la humanidad atraviesa tres estados:", r: ["Teológico, metafísico y positivo", "Salvaje, bárbaro y civilizado", "Antiguo, medieval y moderno", "Sensible, racional y espiritual"] },
    { p: "Filósofo medieval que buscó armonizar la fe cristiana con el pensamiento de Aristóteles.", r: ["Santo Tomás de Aquino", "San Agustín de Hipona", "Guillermo de Ockham", "Plotino"] },
    { p: "Lee el argumento: «Todos los seres humanos son mortales; Sócrates es un ser humano; por lo tanto, Sócrates es mortal». Se trata de", r: ["Un silogismo", "Una falacia", "Una inducción", "Una analogía"] },
    { p: "Pasar de casos particulares a una conclusión general es un razonamiento", r: ["Inductivo", "Deductivo", "Circular", "Contradictorio"] },
    { p: "Rechazar un argumento atacando a la persona que lo dice, y no sus razones, es la falacia", r: ["Ad hominem", "Ad populum", "De falsa causa", "De petición de principio"] },
    { p: "Para Epicuro, el fin de la vida es", r: ["El placer moderado y la ausencia de dolor", "El poder político", "La fama y la riqueza", "El sufrimiento como purificación"] },
    { p: "Corriente helenística que propone aceptar con serenidad lo que no depende de uno mismo.", r: ["Estoicismo", "Hedonismo", "Sofística", "Escolástica"] },
    { p: "¿A quiénes se conocía como maestros de retórica que cobraban por enseñar y sostenían que la verdad es relativa?", r: ["Los sofistas", "Los estoicos", "Los pitagóricos", "Los escolásticos"] },
    { p: "Filósofo mexicano que en «El perfil del hombre y la cultura en México» analizó el carácter del mexicano.", r: ["Samuel Ramos", "José Vasconcelos", "Leopoldo Zea", "Gabino Barreda"] },
    { p: "La axiología es la disciplina filosófica que estudia", r: ["Los valores", "El lenguaje", "La materia", "Las formas de gobierno"] },
  ],
};
