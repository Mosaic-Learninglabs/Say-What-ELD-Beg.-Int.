// Import React Icons
import { FaBook, FaUserFriends, FaQuestionCircle, FaSadTear, FaHandsHelping,
         FaPalette, FaExclamationTriangle, FaUsers, FaHeart, FaRunning,
         FaFrown, FaShieldAlt, FaComments, FaStar } from 'react-icons/fa';
import { MdSchool, MdWarning, MdEmojiPeople, MdCopyAll } from 'react-icons/md';

export const scenarios = [
  // MAKING REQUESTS & ASKING FOR HELP
  {
    id: 1,
    icon: FaBook,
    color1: '#f97316',
    color2: '#fb923c',
    name: 'Return My Book',
    nameEs: 'Devolver Mi Libro',
    speechFunction: 'Request',
    question: "Your friend borrowed your book two weeks ago and hasn't returned it. You need it for homework. Ask for it back politely.",
    questionEs: "Tu amigo pidió prestado tu libro hace dos semanas y no lo ha devuelto. Lo necesitas para la tarea. Pídelo de vuelta cortésmente.",
    starters: ["Could I have... back?", "I need... for...", "Do you still have...?", "When can you return...?"],
    startersEs: ["¿Podría recuperar...?", "Necesito... para...", "¿Todavía tienes...?", "¿Cuándo puedes devolver...?"],
    vocabulary: ["return", "borrow", "need", "homework", "tomorrow", "please"],
    vocabularyEs: ["devolver", "pedir prestado", "necesitar", "tarea", "mañana", "por favor"]
  },
  {
    id: 2,
    icon: MdCopyAll,
    color1: '#ec4899',
    color2: '#f472b6',
    name: 'Copying Problem',
    nameEs: 'Problema de Copiar',
    speechFunction: 'Request',
    question: "Someone keeps copying your answers during tests. You want it to stop. Ask your teacher for help privately.",
    questionEs: "Alguien sigue copiando tus respuestas durante los exámenes. Quieres que pare. Pide ayuda a tu maestro en privado.",
    starters: ["Can I talk to you about...?", "I have a problem with...", "Someone is...", "I need help with..."],
    startersEs: ["¿Puedo hablar contigo sobre...?", "Tengo un problema con...", "Alguien está...", "Necesito ayuda con..."],
    vocabulary: ["copying", "cheating", "uncomfortable", "private", "help", "fair"],
    vocabularyEs: ["copiar", "hacer trampa", "incómodo", "privado", "ayuda", "justo"]
  },
  {
    id: 3,
    icon: FaQuestionCircle,
    color1: '#8b5cf6',
    color2: '#a78bfa',
    name: 'Confused About Homework',
    nameEs: 'Confundido con la Tarea',
    speechFunction: 'Request',
    question: "You don't understand the homework assignment. Everyone else seems to get it. Ask the teacher to explain it again.",
    questionEs: "No entiendes la tarea. Todos los demás parecen entenderla. Pide al maestro que la explique otra vez.",
    starters: ["I'm confused about...", "Could you explain... again?", "I don't understand...", "What does... mean?"],
    startersEs: ["Estoy confundido sobre...", "¿Podrías explicar... otra vez?", "No entiendo...", "¿Qué significa...?"],
    vocabulary: ["confused", "explain", "understand", "instructions", "help", "repeat"],
    vocabularyEs: ["confundido", "explicar", "entender", "instrucciones", "ayuda", "repetir"]
  },

  // OFFERING SUGGESTIONS & ADVICE
  {
    id: 4,
    icon: FaSadTear,
    color1: '#06b6d4',
    color2: '#22d3ee',
    name: 'Friend Being Bullied',
    nameEs: 'Amigo Acosado',
    speechFunction: 'Suggestion',
    question: "Your friend is being bullied but won't tell anyone. Suggest what they should do.",
    questionEs: "Están molestando a tu amigo pero no quiere decirle a nadie. Sugiere qué debería hacer.",
    starters: ["You should tell...", "Why don't you talk to...?", "I think you need to...", "It's important to..."],
    startersEs: ["Deberías decirle a...", "¿Por qué no hablas con...?", "Creo que necesitas...", "Es importante..."],
    vocabulary: ["bullying", "tell", "adult", "counselor", "safe", "help"],
    vocabularyEs: ["acoso", "decir", "adulto", "consejero", "seguro", "ayuda"]
  },
  {
    id: 5,
    icon: MdWarning,
    color1: '#eab308',
    color2: '#facc15',
    name: 'Skip Class?',
    nameEs: '¿Faltar a Clase?',
    speechFunction: 'Suggestion',
    question: "Your friend wants you to skip class with them. You don't think it's a good idea. Give them advice.",
    questionEs: "Tu amigo quiere que faltes a clase con él. No crees que sea buena idea. Dale consejos.",
    starters: ["I don't think we should...", "That's not a good idea because...", "We could get in trouble...", "Why don't we... instead?"],
    startersEs: ["No creo que debamos...", "No es buena idea porque...", "Podríamos meternos en problemas...", "¿Por qué no... en su lugar?"],
    vocabulary: ["skip", "trouble", "consequences", "catch", "detention", "better"],
    vocabularyEs: ["faltar", "problemas", "consecuencias", "atrapar", "detención", "mejor"]
  },
  {
    id: 6,
    icon: FaHandsHelping,
    color1: '#10b981',
    color2: '#34d399',
    name: 'Offer to Help',
    nameEs: 'Ofrecer Ayuda',
    speechFunction: 'Suggestion',
    question: "You notice a classmate struggling with an assignment. Offer to help them.",
    questionEs: "Notas que un compañero está luchando con una tarea. Ofrécele ayuda.",
    starters: ["Do you need help with...?", "I can show you how to...", "Would you like me to...?", "We could work together..."],
    startersEs: ["¿Necesitas ayuda con...?", "Puedo mostrarte cómo...", "¿Te gustaría que yo...?", "Podríamos trabajar juntos..."],
    vocabulary: ["struggling", "help", "explain", "together", "understand", "support"],
    vocabularyEs: ["luchando", "ayuda", "explicar", "juntos", "entender", "apoyo"]
  },

  // EXPRESSING OPINIONS & PREFERENCES
  {
    id: 7,
    icon: FaPalette,
    color1: '#f43f5e',
    color2: '#fb7185',
    name: 'Group Project Topic',
    nameEs: 'Tema de Proyecto Grupal',
    speechFunction: 'Opinion',
    question: "Your group can't decide on a project topic. Everyone has different ideas. Share your opinion on which topic is best.",
    questionEs: "Tu grupo no puede decidir sobre un tema de proyecto. Todos tienen ideas diferentes. Comparte tu opinión sobre cuál tema es mejor.",
    starters: ["I think we should...", "In my opinion...", "I prefer... because...", "My choice would be..."],
    startersEs: ["Creo que deberíamos...", "En mi opinión...", "Prefiero... porque...", "Mi elección sería..."],
    vocabulary: ["decide", "topic", "opinion", "better", "choose", "reason"],
    vocabularyEs: ["decidir", "tema", "opinión", "mejor", "elegir", "razón"]
  },
  {
    id: 8,
    icon: FaExclamationTriangle,
    color1: '#f59e0b',
    color2: '#fbbf24',
    name: 'Is Cheating Okay?',
    nameEs: '¿Está Bien Hacer Trampa?',
    speechFunction: 'Opinion',
    question: "Your friend says 'Everyone cheats, so it's okay.' Share your perspective on cheating.",
    questionEs: "Tu amigo dice 'Todos hacen trampa, así que está bien.' Comparte tu perspectiva sobre hacer trampa.",
    starters: ["I don't agree because...", "I believe...", "Cheating is wrong because...", "I think..."],
    startersEs: ["No estoy de acuerdo porque...", "Yo creo...", "Hacer trampa está mal porque...", "Pienso que..."],
    vocabulary: ["cheating", "wrong", "honest", "learn", "fair", "consequences"],
    vocabularyEs: ["trampa", "mal", "honesto", "aprender", "justo", "consecuencias"]
  },
  {
    id: 9,
    icon: FaHeart,
    color1: '#db2777',
    color2: '#f472b6',
    name: 'Invite New Student?',
    nameEs: '¿Invitar Estudiante Nuevo?',
    speechFunction: 'Opinion',
    question: "There's a new student who sits alone at lunch. Your friends are deciding whether to invite them. Give your view.",
    questionEs: "Hay un estudiante nuevo que se sienta solo en el almuerzo. Tus amigos están decidiendo si invitarlo. Da tu opinión.",
    starters: ["I think we should invite...", "It would be nice to...", "We should include...", "I feel we should..."],
    startersEs: ["Creo que deberíamos invitar...", "Sería bueno...", "Deberíamos incluir...", "Siento que deberíamos..."],
    vocabulary: ["new", "alone", "invite", "include", "friendly", "welcome"],
    vocabularyEs: ["nuevo", "solo", "invitar", "incluir", "amigable", "bienvenida"]
  },

  // PROVIDING EXPLANATIONS & REASONS
  {
    id: 10,
    icon: FaFrown,
    color1: '#6366f1',
    color2: '#818cf8',
    name: 'Friend is Mad',
    nameEs: 'Amigo Está Enojado',
    speechFunction: 'Explanation',
    question: "Your friend is upset with you because of a misunderstanding. Explain what really happened.",
    questionEs: "Tu amigo está molesto contigo por un malentendido. Explica qué pasó realmente.",
    starters: ["Let me explain...", "What really happened was...", "I didn't mean to...", "There's a misunderstanding..."],
    startersEs: ["Déjame explicar...", "Lo que pasó realmente fue...", "No quise...", "Hay un malentendido..."],
    vocabulary: ["upset", "misunderstanding", "explain", "accident", "sorry", "meant"],
    vocabularyEs: ["molesto", "malentendido", "explicar", "accidente", "disculpa", "quise"]
  },
  {
    id: 11,
    icon: FaRunning,
    color1: '#14b8a6',
    color2: '#2dd4bf',
    name: "Can't Participate",
    nameEs: 'No Puedo Participar',
    speechFunction: 'Explanation',
    question: "Your PE teacher wants you to run, but you hurt your ankle yesterday. Explain why you can't participate today.",
    questionEs: "Tu maestro de educación física quiere que corras, pero te lastimaste el tobillo ayer. Explica por qué no puedes participar hoy.",
    starters: ["I can't because...", "I injured my...", "The problem is...", "Yesterday I..."],
    startersEs: ["No puedo porque...", "Me lastimé el...", "El problema es...", "Ayer yo..."],
    vocabulary: ["injured", "hurt", "ankle", "yesterday", "doctor", "careful"],
    vocabularyEs: ["lastimado", "doler", "tobillo", "ayer", "doctor", "cuidado"]
  },
  {
    id: 12,
    icon: MdSchool,
    color1: '#a855f7',
    color2: '#c084fc',
    name: 'Made a Mistake',
    nameEs: 'Cometí un Error',
    speechFunction: 'Explanation',
    question: "You accidentally broke your friend's phone charger. Apologize and explain what happened.",
    questionEs: "Accidentalmente rompiste el cargador del teléfono de tu amigo. Discúlpate y explica qué pasó.",
    starters: ["I'm really sorry...", "It was an accident...", "I didn't mean to...", "I'll replace it..."],
    startersEs: ["Lo siento mucho...", "Fue un accidente...", "No quise...", "Lo reemplazaré..."],
    vocabulary: ["accident", "broke", "sorry", "replace", "careful", "mistake"],
    vocabularyEs: ["accidente", "rompió", "disculpa", "reemplazar", "cuidado", "error"]
  },

  // RESPONDING IN CONVERSATIONS
  {
    id: 13,
    icon: FaShieldAlt,
    color1: '#0ea5e9',
    color2: '#38bdf8',
    name: 'Defend Yourself',
    nameEs: 'Defiéndete',
    speechFunction: 'Response',
    question: "Someone accuses you of starting a rumor, but you didn't do it. Defend yourself calmly.",
    questionEs: "Alguien te acusa de empezar un rumor, pero tú no lo hiciste. Defiéndete con calma.",
    starters: ["That's not true...", "I didn't say...", "I would never...", "You're mistaken because..."],
    startersEs: ["Eso no es verdad...", "Yo no dije...", "Yo nunca...", "Estás equivocado porque..."],
    vocabulary: ["accuse", "rumor", "truth", "never", "calm", "misunderstanding"],
    vocabularyEs: ["acusar", "rumor", "verdad", "nunca", "calma", "malentendido"]
  },
  {
    id: 14,
    icon: FaComments,
    color1: '#84cc16',
    color2: '#a3e635',
    name: 'Friend Has Problem',
    nameEs: 'Amigo Tiene Problema',
    speechFunction: 'Response',
    question: "Your friend tells you they're worried about failing a class. Respond with understanding and support.",
    questionEs: "Tu amigo te dice que está preocupado por reprobar una clase. Responde con comprensión y apoyo.",
    starters: ["I understand how you feel...", "That must be difficult...", "I'm here for you...", "We can figure this out..."],
    startersEs: ["Entiendo cómo te sientes...", "Eso debe ser difícil...", "Estoy aquí para ti...", "Podemos resolver esto..."],
    vocabulary: ["worried", "failing", "understand", "support", "together", "help"],
    vocabularyEs: ["preocupado", "reprobar", "entender", "apoyo", "juntos", "ayuda"]
  },
  {
    id: 15,
    icon: FaStar,
    color1: '#f59e0b',
    color2: '#fbbf24',
    name: 'Accept Compliment',
    nameEs: 'Aceptar Cumplido',
    speechFunction: 'Response',
    question: "Your teacher says 'Your presentation was excellent!' in front of the class. Respond graciously.",
    questionEs: "Tu maestro dice '¡Tu presentación fue excelente!' frente a la clase. Responde con gracia.",
    starters: ["Thank you so much...", "I really appreciate...", "I worked hard on...", "That means a lot..."],
    startersEs: ["Muchas gracias...", "Realmente aprecio...", "Trabajé mucho en...", "Eso significa mucho..."],
    vocabulary: ["thank you", "appreciate", "worked hard", "proud", "effort", "kind"],
    vocabularyEs: ["gracias", "apreciar", "trabajé duro", "orgulloso", "esfuerzo", "amable"]
  }
];

// Feedback messages for scoring
export const feedbackMessages = {
  3: {
    en: ["Excellent problem solving! 🌟", "Amazing communication! 🎯", "Your English is getting stronger! 💪", "Wonderful response! 🗣️"],
    es: ["¡Excelente resolución de problemas! 🌟", "¡Increíble comunicación! 🎯", "¡Tu inglés está mejorando! 💪", "¡Respuesta maravillosa! 🗣️"]
  },
  2: {
    en: ["Good effort! Keep going! 👍", "Nice try! You're improving! 📈", "Well done! Practice makes perfect! 🎯"],
    es: ["¡Buen esfuerzo! ¡Sigue así! 👍", "¡Buen intento! ¡Estás mejorando! 📈", "¡Bien hecho! ¡La práctica hace al maestro! 🎯"]
  },
  1: {
    en: ["Good attempt! Don't give up! 💪", "You're brave for trying! 🌟", "Every try makes you better! 📚"],
    es: ["¡Buen intento! ¡No te rindas! 💪", "¡Eres valiente por intentar! 🌟", "¡Cada intento te hace mejor! 📚"]
  }
};
