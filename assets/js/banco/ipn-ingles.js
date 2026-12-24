/* ==========================================================================
   BANCO DE PREGUNTAS IPN · READING COMPREHENSION   (40 preguntas)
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

BANCO["ipn-ingles"] = {
  nombre: "Reading comprehension",
  idioma: "en",

  /* Textos de lectura. Cada examen trae los que se necesiten para completar las
     preguntas, siempre con todas las suyas: las que abajo dicen  lectura: "nombre"  */
  lecturas: {
    "family": "A house full of noise\nWe are five at home, and we live in a small apartment above my father's bakery. I share a room with my brother Leo. He plays the drums, so our room is never quiet. I like drawing, and I do it with my headphones on.\nMy mother is a nurse and works at night. When she gets home at seven in the morning, my father has already baked the first bread. That is why breakfast is the only meal we eat together every day.\nOn Sundays my grandmother cooks for everyone and Leo washes the dishes. Then we play cards until my mother falls asleep on the sofa. Nobody moves her.\nEmma",
    "collect": "Why do we keep things?\nLucía has more than 900 bus tickets in a shoebox. She has never sold one, and she does not plan to. \"They are not worth any money,\" she says, \"but each one reminds me of a trip.\"\nSome experts say that collecting is very old. Early humans saved food for the winter, and perhaps we still feel safer when we have plenty of something. Others think that collectors want to go back to their childhood, when a sticker or a marble was a treasure.\nFor Omar, who owns 60 old radios, the answer is simpler: he loves repairing them. Last year he gave twenty to a school, and now the students use them to learn about electronics.",
    "letter": "Dear Ms. Bennett,\nI am writing to apply for the job of tour guide at Blue Lagoon Adventures. I saw the advertisement on your website last Monday.\nI have worked as a lifeguard for two summers, and I have a first aid certificate. I speak Spanish and English, and I am learning French. Last year I organized a three-day camping trip for thirty students, so I know how to plan routes, meals and transport.\nI grew up near the coast and I know the local birds and plants well. I would be happy to talk about my experience in an interview. I am available from June 15th.\nYours sincerely,\nDaniel Ortega",
    "ads": "Read the three advertisements.\nA. RUN & JUMP SPORTS. End of season sale! 20% off all shoes and 40% off all jackets. Sale ends on August 31st. Open Monday to Saturday, 10 a.m. to 8 p.m.\nB. FOR SALE. Mountain bike, almost new. Used only three times. $4,000. Helmet included. Call Rosa after 5 p.m.\nC. GRAND OPENING! Corner Books, September 10th. Free coffee for the first 50 customers. Story time for children every Saturday at 11 a.m.",
    "camp": "CODE SUMMER CAMP at Riverside College\nAre you between 14 and 17 years old? Do you like computers? Join us for three weeks of technology and fun!\nYou will learn to program in Python, design your own video game and build a small robot. You don't need any experience.\nIn the afternoons, relax with swimming, chess or a photography workshop.\nThe fee is $350. It includes classes, lunch and materials, but not transport.\nSign up at our office before May 30th. There are only 40 places!",
    "film": "MOVIE BLOG: What did you watch this weekend?\nNina, Sunday 8:15 p.m. I saw The Last Lighthouse. It's a slow film about an old man who refuses to leave his island. Nothing explodes, but I cried twice. The photography is beautiful. 9/10.\nMarcus, Sunday 9:40 p.m. My sister chose Robot Chef 3. The jokes are silly and the story makes no sense, but my little cousins laughed from beginning to end. Good for families. 6/10.\nPriya, Monday 7:05 a.m. I watched Midnight Code. The first hour is exciting, but the ending is terrible. I read the novel last year and it is much better. 5/10.",
    "fake": "Think before you share\nA photo of a shark swimming on a flooded highway has appeared online after almost every big storm. It is not real. Someone edited it years ago, and people still share it.\nFalse stories travel fast because they surprise us or make us angry. When you feel a strong emotion, stop for a moment. Then ask three questions. Who wrote this? When was it published? Do other trustworthy websites say the same?\nYou can also check a picture with a reverse image search, which shows where the photo appeared before. And be careful with titles written in capital letters: they often want your click, not your attention.",
    "menu": "THE GREEN SPOON. Weekday lunch menu, 1 p.m. to 4 p.m., $150\nStarters: tomato soup or green salad\nMain dishes: grilled fish with rice, vegetable lasagna (V), or chicken with mushrooms (+$20)\nDesserts: chocolate cake or fresh fruit\nThe price includes one drink: water, lemonade or iced tea. Coffee is $25 extra.\n(V) = vegetarian. Please tell your waiter about any allergies. No reservations are needed for groups of fewer than eight people.",
  },

  preguntas: [
    { p: "Where does Emma's family live?", r: ["Above a bakery", "Next to a hospital", "In a large house", "Behind a music school"], lectura: "family" },
    { p: "Why does Emma wear headphones when she draws?", r: ["Because her brother plays the drums", "Because she studies music", "Because the street is noisy", "Because her mother is sleeping"], lectura: "family" },
    { p: "When does the whole family eat together every day?", r: ["At breakfast", "At lunch", "At dinner", "Only on Sundays"], lectura: "family" },
    { p: "Who washes the dishes on Sundays?", r: ["Leo", "Emma", "The grandmother", "The father"], lectura: "family" },
    { p: "We can infer that Emma's mother is _____ on Sunday afternoons.", r: ["tired", "angry", "hungry", "busy cooking"], lectura: "family" },
    { p: "What does Lucía collect?", r: ["Bus tickets", "Shoes", "Stickers", "Marbles"], lectura: "collect" },
    { p: "Lucía keeps her collection because it:", r: ["brings back memories", "is worth a lot of money", "keeps her warm in winter", "helps her at school"], lectura: "collect" },
    { p: "According to some experts, early humans saved:", r: ["food", "tickets", "radios", "toys"], lectura: "collect" },
    { p: "Why does Omar enjoy his collection?", r: ["He likes repairing the radios", "He wants to be famous", "He sells the radios to schools", "He listens to old music"], lectura: "collect" },
    { p: "How many radios did Omar give to a school?", r: ["Twenty", "Sixty", "Nine hundred", "Forty"], lectura: "collect" },
    { p: "Daniel wants to work as a:", r: ["tour guide", "lifeguard", "teacher", "cook"], lectura: "letter" },
    { p: "Where did Daniel find the job advertisement?", r: ["On a website", "In a newspaper", "On the radio", "At his school"], lectura: "letter" },
    { p: "Which language is Daniel still learning?", r: ["French", "Spanish", "English", "Italian"], lectura: "letter" },
    { p: "How long was the camping trip Daniel organized?", r: ["Three days", "Two summers", "Thirty days", "One week"], lectura: "letter" },
    { p: "The purpose of the letter is to:", r: ["ask for a job", "complain about a trip", "invite someone to a party", "describe a vacation"], lectura: "letter" },
    { p: "What is the discount on jackets at Run & Jump Sports?", r: ["40%", "20%", "31%", "50%"], lectura: "ads" },
    { p: "Run & Jump Sports is closed on:", r: ["Sundays", "Saturdays", "Mondays", "Fridays"], lectura: "ads" },
    { p: "What do you get for free if you buy the bike?", r: ["A helmet", "A jacket", "A lock", "A coffee"], lectura: "ads" },
    { p: "You should call Rosa:", r: ["in the evening", "early in the morning", "at noon", "only on Saturday"], lectura: "ads" },
    { p: "Who can get free coffee at Corner Books?", r: ["The first 50 customers", "All the children", "People who buy a book", "Everyone on Saturdays"], lectura: "ads" },
    { p: "How long is the camp?", r: ["Three weeks", "Two weeks", "Forty days", "One month"], lectura: "camp" },
    { p: "Who can go to the camp?", r: ["Teenagers from 14 to 17", "Only expert programmers", "Children under 14", "College students"], lectura: "camp" },
    { p: "What is NOT included in the fee?", r: ["Transport", "Lunch", "Materials", "Classes"], lectura: "camp" },
    { p: "Students can _____ in the afternoons.", r: ["swim or play chess", "build robots", "take English lessons", "cook lunch"], lectura: "camp" },
    { p: "To join the camp, you have to:", r: ["go to the office before May 30th", "send an e-mail in June", "pass a computer test", "bring your own robot"], lectura: "camp" },
    { p: "Which movie did Nina watch?", r: ["The Last Lighthouse", "Robot Chef 3", "Midnight Code", "The Old Island"], lectura: "film" },
    { p: "Who enjoyed Robot Chef 3 the most?", r: ["Marcus's cousins", "Marcus's sister", "Nina", "Priya"], lectura: "film" },
    { p: "What did Priya dislike about Midnight Code?", r: ["The ending", "The first hour", "The actors", "The music"], lectura: "film" },
    { p: "Which movie is based on a book, according to the blog?", r: ["Midnight Code", "Robot Chef 3", "The Last Lighthouse", "None of them"], lectura: "film" },
    { p: "Which movie got the highest score?", r: ["The Last Lighthouse", "Robot Chef 3", "Midnight Code", "They all got the same score"], lectura: "film" },
    { p: "What is true about the shark photo?", r: ["It was edited", "It was taken last year", "It won a prize", "It shows a real highway accident"], lectura: "fake" },
    { p: "According to the text, false stories spread quickly because they:", r: ["cause strong emotions", "are easy to read", "are written by experts", "appear in newspapers"], lectura: "fake" },
    { p: "A reverse image search helps you to:", r: ["find where a photo appeared before", "edit a photo", "delete a photo", "print a photo"], lectura: "fake" },
    { p: "Titles in capital letters often try to:", r: ["get your click", "give serious information", "help people read", "correct mistakes"], lectura: "fake" },
    { p: "What is the main purpose of the text?", r: ["To teach readers to check information", "To describe sharks", "To sell a website", "To report a storm"], lectura: "fake" },
    { p: "When can you order this menu?", r: ["On a Tuesday at 2 p.m.", "On a Sunday at 2 p.m.", "On a Friday at 6 p.m.", "On a Monday at noon"], lectura: "menu" },
    { p: "Which main dish is best for someone who doesn't eat meat or fish?", r: ["Vegetable lasagna", "Grilled fish with rice", "Chicken with mushrooms", "Tomato soup"], lectura: "menu" },
    { p: "How much do you pay for the menu with chicken?", r: ["$170", "$150", "$175", "$130"], lectura: "menu" },
    { p: "Which drink is NOT included in the price?", r: ["Coffee", "Water", "Lemonade", "Iced tea"], lectura: "menu" },
    { p: "A group of _____ people needs a reservation.", r: ["ten", "three", "five", "seven"], lectura: "menu" },
  ],
};
