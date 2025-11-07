// Say What?! Problem Solvers - Game Logic
// Standalone JavaScript for index.html

// ============================================
// DATA: Scenarios and Feedback Messages
// ============================================

const scenarios = [
  // MAKING REQUESTS & ASKING FOR HELP
  {
    id: 1,
    emoji: '📚',
    color1: '#f97316',
    color2: '#fb923c',
    name: 'Return My Book',
    nameEs: 'Devolver Mi Libro',
    speechFunction: 'Request',
    question: "Your friend borrowed your book two weeks ago and hasn't returned it. You need it for homework. Ask for it back politely.",
    questionEs: "Tu amigo pidió prestado tu libro hace dos semanas y no lo ha devuelto. Lo necesitas para la tarea. Pídelo de vuelta cortésmente.",
    startersBeginner: ["I need...", "Can I have...", "My book please"],
    startersBeginnerEs: ["Necesito...", "¿Puedo tener...?", "Mi libro por favor"],
    startersIntermediate: ["Could I have...", "I need it...", "Do you still..."],
    startersIntermediateEs: ["¿Podría tener...?", "Lo necesito para...", "¿Todavía tienes...?"],
    startersAdvanced: ["Would it be...", "I was wondering...", "Could you possibly..."],
    startersAdvancedEs: ["¿Sería posible...?", "Me preguntaba si...", "¿Podrías posiblemente...?"],
    vocabulary: ["return", "borrow", "need", "homework", "tomorrow", "please"],
    vocabularyEs: ["devolver", "pedir prestado", "necesitar", "tarea", "mañana", "por favor"]
  },
  {
    id: 2,
    emoji: '📋',
    color1: '#ec4899',
    color2: '#f472b6',
    name: 'Copying Problem',
    nameEs: 'Problema de Copiar',
    speechFunction: 'Request',
    question: "Someone keeps copying your answers during tests. You want it to stop. Ask your teacher for help privately.",
    questionEs: "Alguien sigue copiando tus respuestas durante los exámenes. Quieres que pare. Pide ayuda a tu maestro en privado.",
    startersBeginner: ["I need help", "Can I talk...", "Someone is copying"],
    startersBeginnerEs: ["Necesito ayuda", "¿Puedo hablar...?", "Alguien está copiando"],
    startersIntermediate: ["Can I talk...", "I have a...", "I need help..."],
    startersIntermediateEs: ["¿Puedo hablar contigo...?", "Tengo un problema...", "Necesito ayuda con..."],
    startersAdvanced: ["I'd like to...", "I'm experiencing an...", "Could we discuss..."],
    startersAdvancedEs: ["Me gustaría discutir...", "Estoy experimentando un...", "¿Podríamos discutir...?"],
    vocabulary: ["copying", "cheating", "uncomfortable", "private", "help", "fair"],
    vocabularyEs: ["copiar", "hacer trampa", "incómodo", "privado", "ayuda", "justo"]
  },
  {
    id: 3,
    emoji: '❓',
    color1: '#8b5cf6',
    color2: '#a78bfa',
    name: 'Confused About Homework',
    nameEs: 'Confundido con la Tarea',
    speechFunction: 'Request',
    question: "You don't understand the homework assignment. Everyone else seems to get it. Ask the teacher to explain it again.",
    questionEs: "No entiendes la tarea. Todos los demás parecen entenderla. Pide al maestro que la explique otra vez.",
    startersBeginner: ["I'm confused", "I don't understand", "Help please"],
    startersBeginnerEs: ["Estoy confundido", "No entiendo", "Ayuda por favor"],
    startersIntermediate: ["Could you explain...", "I'm confused about...", "What does... mean?"],
    startersIntermediateEs: ["¿Podrías explicar...?", "Estoy confundido sobre...", "¿Qué significa...?"],
    startersAdvanced: ["Could you clarify...", "I'm having difficulty...", "Would you mind..."],
    startersAdvancedEs: ["¿Podrías clarificar...?", "Tengo dificultad con...", "¿Te importaría...?"],
    vocabulary: ["confused", "explain", "understand", "instructions", "help", "repeat"],
    vocabularyEs: ["confundido", "explicar", "entender", "instrucciones", "ayuda", "repetir"]
  },
  {
    id: 4,
    emoji: '😢',
    color1: '#06b6d4',
    color2: '#22d3ee',
    name: 'Friend Being Bullied',
    nameEs: 'Amigo Acosado',
    speechFunction: 'Suggestion',
    question: "Your friend is being bullied but won't tell anyone. Suggest what they should do.",
    questionEs: "Están molestando a tu amigo pero no quiere decirle a nadie. Sugiere qué debería hacer.",
    startersBeginner: ["Tell someone", "You should tell", "Get help"],
    startersBeginnerEs: ["Dile a alguien", "Deberías decir", "Busca ayuda"],
    startersIntermediate: ["You should talk...", "I think you...", "You need to..."],
    startersIntermediateEs: ["Deberías hablar con...", "Creo que necesitas...", "Tienes que decir..."],
    startersAdvanced: ["I'd strongly suggest...", "It's crucial to...", "You deserve support..."],
    startersAdvancedEs: ["Sugiero fuertemente que...", "Es crucial que...", "Mereces apoyo de..."],
    vocabulary: ["bullying", "tell", "adult", "counselor", "safe", "help"],
    vocabularyEs: ["acoso", "decir", "adulto", "consejero", "seguro", "ayuda"]
  },
  {
    id: 5,
    emoji: '⚠️',
    color1: '#eab308',
    color2: '#facc15',
    name: 'Skip Class?',
    nameEs: '¿Faltar a Clase?',
    speechFunction: 'Suggestion',
    question: "Your friend wants you to skip class with them. You don't think it's a good idea. Give them advice.",
    questionEs: "Tu amigo quiere que faltes a clase con él. No crees que sea buena idea. Dale consejos.",
    startersBeginner: ["Don't skip", "Bad idea", "We'll get trouble"],
    startersBeginnerEs: ["No faltes", "Mala idea", "Tendremos problemas"],
    startersIntermediate: ["I don't think...", "That's not good...", "We could get..."],
    startersIntermediateEs: ["No creo que...", "Eso no es...", "Podríamos meternos en..."],
    startersAdvanced: ["I'd advise against...", "The consequences could...", "Let's reconsider because..."],
    startersAdvancedEs: ["Aconsejo en contra...", "Las consecuencias podrían...", "Reconsideremos porque..."],
    vocabulary: ["skip", "trouble", "consequences", "catch", "detention", "better"],
    vocabularyEs: ["faltar", "problemas", "consecuencias", "atrapar", "detención", "mejor"]
  },
  {
    id: 6,
    emoji: '🤝',
    color1: '#10b981',
    color2: '#34d399',
    name: 'Offer to Help',
    nameEs: 'Ofrecer Ayuda',
    speechFunction: 'Suggestion',
    question: "You notice a classmate struggling with an assignment. Offer to help them.",
    questionEs: "Notas que un compañero está luchando con una tarea. Ofrécele ayuda.",
    startersBeginner: ["Need help?", "I can help", "Let me show"],
    startersBeginnerEs: ["¿Necesitas ayuda?", "Puedo ayudar", "Déjame mostrar"],
    startersIntermediate: ["Do you need...", "I can show...", "Want me to..."],
    startersIntermediateEs: ["¿Necesitas ayuda con...?", "Puedo mostrarte cómo...", "¿Quieres que yo...?"],
    startersAdvanced: ["I'd be happy...", "Would you appreciate...", "Perhaps we could..."],
    startersAdvancedEs: ["Estaría feliz de...", "¿Apreciarías si yo...?", "Tal vez podríamos..."],
    vocabulary: ["struggling", "help", "explain", "together", "understand", "support"],
    vocabularyEs: ["luchando", "ayuda", "explicar", "juntos", "entender", "apoyo"]
  },
  {
    id: 7,
    emoji: '🎨',
    color1: '#f43f5e',
    color2: '#fb7185',
    name: 'Group Project Topic',
    nameEs: 'Tema de Proyecto Grupal',
    speechFunction: 'Opinion',
    question: "Your group can't decide on a project topic. Everyone has different ideas. Share your opinion on which topic is best.",
    questionEs: "Tu grupo no puede decidir sobre un tema de proyecto. Todos tienen ideas diferentes. Comparte tu opinión sobre cuál tema es mejor.",
    startersBeginner: ["I think...", "I like...", "This is better"],
    startersBeginnerEs: ["Yo creo...", "Me gusta...", "Esto es mejor"],
    startersIntermediate: ["I think we...", "In my opinion...", "I prefer... because"],
    startersIntermediateEs: ["Creo que deberíamos...", "En mi opinión...", "Prefiero... porque"],
    startersAdvanced: ["I'd strongly recommend...", "Considering everything, I'd...", "My perspective is..."],
    startersAdvancedEs: ["Recomiendo fuertemente que...", "Considerándolo todo, yo...", "Mi perspectiva es..."],
    vocabulary: ["decide", "topic", "opinion", "better", "choose", "reason"],
    vocabularyEs: ["decidir", "tema", "opinión", "mejor", "elegir", "razón"]
  },
  {
    id: 8,
    emoji: '⚡',
    color1: '#f59e0b',
    color2: '#fbbf24',
    name: 'Is Cheating Okay?',
    nameEs: '¿Está Bien Hacer Trampa?',
    speechFunction: 'Opinion',
    question: "Your friend says 'Everyone cheats, so it's okay.' Share your perspective on cheating.",
    questionEs: "Tu amigo dice 'Todos hacen trampa, así que está bien.' Comparte tu perspectiva sobre hacer trampa.",
    startersBeginner: ["I disagree", "It's wrong", "Don't cheat"],
    startersBeginnerEs: ["No estoy acuerdo", "Está mal", "No hagas trampa"],
    startersIntermediate: ["I don't agree...", "Cheating is wrong...", "I believe that..."],
    startersIntermediateEs: ["No estoy acuerdo...", "Hacer trampa es...", "Yo creo que..."],
    startersAdvanced: ["I strongly disagree...", "My moral position...", "Ethically speaking, cheating..."],
    startersAdvancedEs: ["Estoy en desacuerdo...", "Mi posición moral...", "Éticamente hablando, trampa..."],
    vocabulary: ["cheating", "wrong", "honest", "learn", "fair", "consequences"],
    vocabularyEs: ["trampa", "mal", "honesto", "aprender", "justo", "consecuencias"]
  },
  {
    id: 9,
    emoji: '❤️',
    color1: '#db2777',
    color2: '#f472b6',
    name: 'Invite New Student?',
    nameEs: '¿Invitar Estudiante Nuevo?',
    speechFunction: 'Opinion',
    question: "There's a new student who sits alone at lunch. Your friends are deciding whether to invite them. Give your view.",
    questionEs: "Hay un estudiante nuevo que se sienta solo en el almuerzo. Tus amigos están decidiendo si invitarlo. Da tu opinión.",
    startersBeginner: ["Let's invite them", "Be nice", "Include them"],
    startersBeginnerEs: ["Vamos a invitar", "Seamos amables", "Inclúyelos"],
    startersIntermediate: ["I think we...", "It would be...", "We should include..."],
    startersIntermediateEs: ["Creo que deberíamos...", "Sería bueno que...", "Deberíamos incluir a..."],
    startersAdvanced: ["I'd advocate for...", "It's important we...", "We have an..."],
    startersAdvancedEs: ["Abogo por que...", "Es importante que...", "Tenemos la oportunidad..."],
    vocabulary: ["new", "alone", "invite", "include", "friendly", "welcome"],
    vocabularyEs: ["nuevo", "solo", "invitar", "incluir", "amigable", "bienvenida"]
  },
  {
    id: 10,
    emoji: '😟',
    color1: '#6366f1',
    color2: '#818cf8',
    name: 'Friend is Mad',
    nameEs: 'Amigo Está Enojado',
    speechFunction: 'Explanation',
    question: "Your friend is upset with you because of a misunderstanding. Explain what really happened.",
    questionEs: "Tu amigo está molesto contigo por un malentendido. Explica qué pasó realmente.",
    startersBeginner: ["Let me explain", "I didn't mean", "Listen please"],
    startersBeginnerEs: ["Déjame explicar", "No quise", "Escucha por favor"],
    startersIntermediate: ["What really happened...", "I didn't mean...", "There's a misunderstanding..."],
    startersIntermediateEs: ["Lo que pasó...", "No quise decir...", "Hay un malentendido..."],
    startersAdvanced: ["Allow me to...", "I'd like to...", "There seems to..."],
    startersAdvancedEs: ["Permíteme clarificar que...", "Me gustaría explicar...", "Parece haber un..."],
    vocabulary: ["upset", "misunderstanding", "explain", "accident", "sorry", "meant"],
    vocabularyEs: ["molesto", "malentendido", "explicar", "accidente", "disculpa", "quise"]
  },
  {
    id: 11,
    emoji: '🏃',
    color1: '#14b8a6',
    color2: '#2dd4bf',
    name: "Can't Participate",
    nameEs: 'No Puedo Participar',
    speechFunction: 'Explanation',
    question: "Your PE teacher wants you to run, but you hurt your ankle yesterday. Explain why you can't participate today.",
    questionEs: "Tu maestro de educación física quiere que corras, pero te lastimaste el tobillo ayer. Explica por qué no puedes participar hoy.",
    startersBeginner: ["I can't", "I hurt my", "My ankle hurts"],
    startersBeginnerEs: ["No puedo", "Me lastimé el", "Me duele tobillo"],
    startersIntermediate: ["I can't because...", "I injured my...", "Yesterday I hurt..."],
    startersIntermediateEs: ["No puedo porque...", "Me lastimé el...", "Ayer me lastimé..."],
    startersAdvanced: ["I'm unable to...", "Unfortunately, I injured...", "I need to..."],
    startersAdvancedEs: ["No puedo participar...", "Desafortunadamente, me lastimé...", "Necesito descansar mi..."],
    vocabulary: ["injured", "hurt", "ankle", "yesterday", "doctor", "careful"],
    vocabularyEs: ["lastimado", "doler", "tobillo", "ayer", "doctor", "cuidado"]
  },
  {
    id: 12,
    emoji: '🎒',
    color1: '#a855f7',
    color2: '#c084fc',
    name: 'Made a Mistake',
    nameEs: 'Cometí un Error',
    speechFunction: 'Explanation',
    question: "You accidentally broke your friend's phone charger. Apologize and explain what happened.",
    questionEs: "Accidentalmente rompiste el cargador del teléfono de tu amigo. Discúlpate y explica qué pasó.",
    startersBeginner: ["I'm sorry", "It was accident", "I'll replace it"],
    startersBeginnerEs: ["Lo siento", "Fue accidente", "Lo reemplazaré"],
    startersIntermediate: ["I'm really sorry...", "It was accident...", "I didn't mean..."],
    startersIntermediateEs: ["Lo siento mucho...", "Fue un accidente...", "No quise hacerlo..."],
    startersAdvanced: ["I sincerely apologize...", "I take full...", "I'll absolutely replace..."],
    startersAdvancedEs: ["Me disculpo sinceramente...", "Asumo completa responsabilidad...", "Absolutamente lo reemplazaré..."],
    vocabulary: ["accident", "broke", "sorry", "replace", "careful", "mistake"],
    vocabularyEs: ["accidente", "rompió", "disculpa", "reemplazar", "cuidado", "error"]
  },
  {
    id: 13,
    emoji: '🛡️',
    color1: '#0ea5e9',
    color2: '#38bdf8',
    name: 'Defend Yourself',
    nameEs: 'Defiéndete',
    speechFunction: 'Response',
    question: "Someone accuses you of starting a rumor, but you didn't do it. Defend yourself calmly.",
    questionEs: "Alguien te acusa de empezar un rumor, pero tú no lo hiciste. Defiéndete con calma.",
    startersBeginner: ["That's not true", "I didn't", "I never said"],
    startersBeginnerEs: ["No es verdad", "Yo no", "Nunca dije"],
    startersIntermediate: ["That's not true...", "I didn't say...", "I would never..."],
    startersIntermediateEs: ["Eso no es...", "Yo no dije...", "Yo nunca haría..."],
    startersAdvanced: ["I categorically deny...", "That's completely inaccurate...", "You're misinformed because..."],
    startersAdvancedEs: ["Niego categóricamente que...", "Eso es completamente...", "Estás mal informado..."],
    vocabulary: ["accuse", "rumor", "truth", "never", "calm", "misunderstanding"],
    vocabularyEs: ["acusar", "rumor", "verdad", "nunca", "calma", "malentendido"]
  },
  {
    id: 14,
    emoji: '💬',
    color1: '#84cc16',
    color2: '#a3e635',
    name: 'Friend Has Problem',
    nameEs: 'Amigo Tiene Problema',
    speechFunction: 'Response',
    question: "Your friend tells you they're worried about failing a class. Respond with understanding and support.",
    questionEs: "Tu amigo te dice que está preocupado por reprobar una clase. Responde con comprensión y apoyo.",
    startersBeginner: ["I understand", "I'll help you", "Don't worry"],
    startersBeginnerEs: ["Yo entiendo", "Te ayudaré", "No te preocupes"],
    startersIntermediate: ["I understand how...", "That must be...", "I'm here for..."],
    startersIntermediateEs: ["Entiendo cómo te...", "Eso debe ser...", "Estoy aquí para..."],
    startersAdvanced: ["I completely empathize...", "That sounds incredibly...", "You have my..."],
    startersAdvancedEs: ["Empatizo completamente contigo...", "Eso suena increíblemente...", "Tienes mi completo..."],
    vocabulary: ["worried", "failing", "understand", "support", "together", "help"],
    vocabularyEs: ["preocupado", "reprobar", "entender", "apoyo", "juntos", "ayuda"]
  },
  {
    id: 15,
    emoji: '⭐',
    color1: '#f59e0b',
    color2: '#fbbf24',
    name: 'Accept Compliment',
    nameEs: 'Aceptar Cumplido',
    speechFunction: 'Response',
    question: "Your teacher says 'Your presentation was excellent!' in front of the class. Respond graciously.",
    questionEs: "Tu maestro dice '¡Tu presentación fue excelente!' frente a la clase. Responde con gracia.",
    // Tiered sentence frames
    startersBeginner: ["Thank you", "I'm happy", "I worked hard"],
    startersBeginnerEs: ["Gracias", "Estoy feliz", "Trabajé duro"],
    startersIntermediate: ["Thank you! I...", "I really appreciate...", "I'm proud of..."],
    startersIntermediateEs: ["¡Gracias! Yo...", "Realmente aprecio...", "Estoy orgulloso de..."],
    startersAdvanced: ["I genuinely appreciate...", "That means tremendously...", "I invested significant..."],
    startersAdvancedEs: ["Genuinamente aprecio...", "Eso significa tremendamente...", "Invertí un esfuerzo..."],
    vocabulary: ["thank you", "appreciate", "worked hard", "proud", "effort", "kind"],
    vocabularyEs: ["gracias", "apreciar", "trabajé duro", "orgulloso", "esfuerzo", "amable"]
  }
];

const feedbackMessages = {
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

// ============================================
// GAME STATE
// ============================================

const gameState = {
  language: 'en',
  difficultyLevel: 'intermediate', // beginner | intermediate | advanced
  screen: 'welcome', // welcome | game | transition | end
  phase: 'picking', // picking | speaking | scoring
  player1: { name: '', score: 0 },
  player2: { name: '', score: 0 },
  currentRound: 1,
  currentPlayer: 1, // whose turn to SPEAK
  totalRounds: 8,
  selectedScenario: null,
  usedScenarios: [],
  timerInterval: null,
  timerSecondsLeft: 120
};

// ============================================
// DOM ELEMENTS
// ============================================

const elements = {
  languageToggle: null,
  difficultyToggle: null,
  welcomeScreen: null,
  gameScreen: null,
  transitionScreen: null,
  endScreen: null,
  player1Input: null,
  player2Input: null,
  startButton: null,
  scenarioGrid: null,
  questionContainer: null,
  englishText: null,
  spanishText: null,
  sentenceStarters: null,
  vocabularyList: null,
  timerFill: null,
  timerSeconds: null,
  speakerName: null,
  scoreButtons: null,
  player1DisplayName: null,
  player2DisplayName: null,
  player1Points: null,
  player2Points: null,
  currentRound: null,
  currentPlayerAction: null,
  player1Score: null,
  player2Score: null,
  scenarioContainer: null,
  pointsEarned: null,
  feedbackMessage: null,
  nextTurn: null,
  finalScores: null,
  winnerAnnouncement: null,
  playAgainButton: null
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initializeElements();
  attachEventListeners();
  updateLanguage();
});

function initializeElements() {
  elements.languageToggle = document.getElementById('languageToggle');
  elements.difficultyToggle = document.getElementById('difficultyToggle');
  elements.welcomeScreen = document.getElementById('welcomeScreen');
  elements.gameScreen = document.getElementById('gameScreen');
  elements.transitionScreen = document.getElementById('transitionScreen');
  elements.endScreen = document.getElementById('endScreen');
  elements.player1Input = document.getElementById('player1Input');
  elements.player2Input = document.getElementById('player2Input');
  elements.startButton = document.getElementById('startButton');
  elements.scenarioGrid = document.getElementById('scenarioGrid');
  elements.questionContainer = document.getElementById('questionContainer');
  elements.englishText = document.getElementById('englishText');
  elements.spanishText = document.getElementById('spanishText');
  elements.sentenceStarters = document.getElementById('sentenceStarters');
  elements.vocabularyList = document.getElementById('vocabularyList');
  elements.timerFill = document.getElementById('timerFill');
  elements.timerSeconds = document.getElementById('timerSeconds');
  elements.speakerName = document.getElementById('speakerName');
  elements.scoreButtons = document.querySelectorAll('.score-button');
  elements.player1DisplayName = document.getElementById('player1DisplayName');
  elements.player2DisplayName = document.getElementById('player2DisplayName');
  elements.player1Points = document.getElementById('player1Points');
  elements.player2Points = document.getElementById('player2Points');
  elements.currentRound = document.getElementById('currentRound');
  elements.currentPlayerAction = document.getElementById('currentPlayerAction');
  elements.player1Score = document.getElementById('player1Score');
  elements.player2Score = document.getElementById('player2Score');
  elements.scenarioContainer = document.getElementById('scenarioContainer');
  elements.pointsEarned = document.getElementById('pointsEarned');
  elements.feedbackMessage = document.getElementById('feedbackMessage');
  elements.nextTurn = document.getElementById('nextTurn');
  elements.finalScores = document.getElementById('finalScores');
  elements.winnerAnnouncement = document.getElementById('winnerAnnouncement');
  elements.playAgainButton = document.getElementById('playAgainButton');
}

function attachEventListeners() {
  // Language toggle
  elements.languageToggle.addEventListener('click', toggleLanguage);

  // Difficulty toggle
  elements.difficultyToggle.addEventListener('click', toggleDifficulty);

  // Player name inputs
  elements.player1Input.addEventListener('input', checkStartButton);
  elements.player2Input.addEventListener('input', checkStartButton);

  // Start button
  elements.startButton.addEventListener('click', startGame);

  // Score buttons
  elements.scoreButtons.forEach(button => {
    button.addEventListener('click', () => {
      const points = parseInt(button.dataset.points);
      handleScore(points);
    });
  });

  // Play again button
  elements.playAgainButton.addEventListener('click', playAgain);
}

// ============================================
// LANGUAGE FUNCTIONS
// ============================================

function toggleLanguage() {
  gameState.language = gameState.language === 'en' ? 'es' : 'en';
  elements.languageToggle.textContent = gameState.language === 'en' ? '🌐 Español' : '🌐 English';
  updateLanguage();
}

function toggleDifficulty() {
  const levels = ['beginner', 'intermediate', 'advanced'];
  const currentIndex = levels.indexOf(gameState.difficultyLevel);
  const nextIndex = (currentIndex + 1) % 3;
  gameState.difficultyLevel = levels[nextIndex];

  // Update button text
  const levelLabels = {
    beginner: '🥉 Beginner',
    intermediate: '🥈 Intermediate',
    advanced: '🥇 Advanced'
  };
  elements.difficultyToggle.textContent = levelLabels[gameState.difficultyLevel];

  // If in game, refresh the sentence starters display
  if (gameState.selectedScenario) {
    displayQuestion();
  }
}

function updateLanguage() {
  const lang = gameState.language;

  // Update all elements with data-en and data-es attributes
  document.querySelectorAll('[data-en]').forEach(element => {
    if (element.innerHTML) {
      element.innerHTML = element.dataset[lang];
    }
  });
}

function getText(enText, esText) {
  return gameState.language === 'en' ? enText : esText;
}

// ============================================
// WELCOME SCREEN FUNCTIONS
// ============================================

function checkStartButton() {
  const p1 = elements.player1Input.value.trim();
  const p2 = elements.player2Input.value.trim();
  elements.startButton.disabled = !(p1 && p2);
}

function startGame() {
  gameState.player1.name = elements.player1Input.value.trim();
  gameState.player2.name = elements.player2Input.value.trim();
  gameState.player1.score = 0;
  gameState.player2.score = 0;
  gameState.currentPlayer = Math.random() < 0.5 ? 1 : 2;
  gameState.currentRound = 1;
  gameState.usedScenarios = [];
  gameState.phase = 'picking';

  switchScreen('game');
  updateGameHeader();
  updateTurnIndicator();
  displayScenarios();
}

// ============================================
// SCREEN MANAGEMENT
// ============================================

function switchScreen(screen) {
  elements.welcomeScreen.style.display = 'none';
  elements.gameScreen.style.display = 'none';
  elements.transitionScreen.style.display = 'none';
  elements.endScreen.style.display = 'none';

  gameState.screen = screen;

  if (screen === 'welcome') {
    elements.welcomeScreen.style.display = 'flex';
  } else if (screen === 'game') {
    elements.gameScreen.style.display = 'block';
  } else if (screen === 'transition') {
    elements.transitionScreen.style.display = 'flex';
  } else if (screen === 'end') {
    elements.endScreen.style.display = 'flex';
  }
}

// ============================================
// GAME HEADER FUNCTIONS
// ============================================

function updateGameHeader() {
  elements.player1DisplayName.textContent = gameState.player1.name;
  elements.player2DisplayName.textContent = gameState.player2.name;
  elements.player1Points.textContent = gameState.player1.score;
  elements.player2Points.textContent = gameState.player2.score;
  elements.currentRound.textContent = gameState.currentRound;

  // Highlight active player
  if (gameState.currentPlayer === 1) {
    elements.player1Score.classList.add('active');
    elements.player2Score.classList.remove('active');
  } else {
    elements.player2Score.classList.add('active');
    elements.player1Score.classList.remove('active');
  }
}

function updateTurnIndicator() {
  const picker = gameState.currentPlayer === 1 ? gameState.player2.name : gameState.player1.name;
  const speaker = gameState.currentPlayer === 1 ? gameState.player1.name : gameState.player2.name;

  if (gameState.phase === 'picking') {
    elements.currentPlayerAction.textContent = getText(
      `${picker} picks a problem → ${speaker} will solve it`,
      `${picker} elige un problema → ${speaker} lo resolverá`
    );
  } else if (gameState.phase === 'speaking') {
    elements.currentPlayerAction.textContent = getText(
      `${speaker} is speaking!`,
      `¡${speaker} está hablando!`
    );
  } else if (gameState.phase === 'scoring') {
    elements.currentPlayerAction.textContent = getText(
      `${picker} scores ${speaker}'s response`,
      `${picker} califica la respuesta de ${speaker}`
    );
  }
}

// ============================================
// SCENARIO FUNCTIONS
// ============================================

function displayScenarios() {
  const availableScenarios = getAvailableScenarios();
  elements.scenarioGrid.innerHTML = '';

  availableScenarios.forEach(scenario => {
    const card = document.createElement('div');
    card.className = 'scenario-card';
    card.style.background = `linear-gradient(135deg, ${scenario.color1}, ${scenario.color2})`;
    card.style.color = 'white';
    card.style.cursor = 'pointer';

    card.innerHTML = `
      <div class="scenario-emoji">${scenario.emoji}</div>
      <div class="scenario-name">${getText(scenario.name, scenario.nameEs)}</div>
    `;

    card.addEventListener('click', () => selectScenario(scenario));
    elements.scenarioGrid.appendChild(card);
  });

  elements.scenarioContainer.style.display = 'block';
  elements.questionContainer.style.display = 'none';
}

function getAvailableScenarios() {
  const unused = scenarios.filter(s => !gameState.usedScenarios.includes(s.id));
  return unused.sort(() => Math.random() - 0.5).slice(0, 3);
}

function selectScenario(scenario) {
  gameState.selectedScenario = scenario;
  gameState.usedScenarios.push(scenario.id);
  gameState.phase = 'speaking';

  displayQuestion();
  updateTurnIndicator();
  startTimer();
}

// ============================================
// QUESTION DISPLAY
// ============================================

function displayQuestion() {
  const scenario = gameState.selectedScenario;
  const speaker = gameState.currentPlayer === 1 ? gameState.player1.name : gameState.player2.name;

  elements.englishText.textContent = scenario.question;
  elements.spanishText.textContent = scenario.questionEs;
  elements.speakerName.textContent = speaker;

  // Sentence starters (tiered if available, otherwise use old format)
  elements.sentenceStarters.innerHTML = '';

  if (scenario.startersBeginner) {
    // New tiered format - show only selected difficulty level
    const lang = gameState.language;
    const level = gameState.difficultyLevel;

    // Get the appropriate starters based on difficulty level
    let starters, startersLabel, tierClass, emoji;

    if (level === 'beginner') {
      starters = lang === 'en' ? scenario.startersBeginner : scenario.startersBeginnerEs;
      startersLabel = lang === 'en' ? 'Beginner (1 pt each)' : 'Principiante (1 pt cada uno)';
      tierClass = 'beginner';
      emoji = '🥉';
    } else if (level === 'intermediate') {
      starters = lang === 'en' ? scenario.startersIntermediate : scenario.startersIntermediateEs;
      startersLabel = lang === 'en' ? 'Intermediate (2 pts each)' : 'Intermedio (2 pts cada uno)';
      tierClass = 'intermediate';
      emoji = '🥈';
    } else {
      starters = lang === 'en' ? scenario.startersAdvanced : scenario.startersAdvancedEs;
      startersLabel = lang === 'en' ? 'Advanced (3 pts each)' : 'Avanzado (3 pts cada uno)';
      tierClass = 'advanced';
      emoji = '🥇';
    }

    // Create single tier section
    const tierSection = document.createElement('div');
    tierSection.className = 'sentence-tier';
    tierSection.innerHTML = `<h4 class="tier-header ${tierClass}">${emoji} ${startersLabel}</h4>`;

    starters.forEach(starter => {
      const chip = document.createElement('div');
      chip.className = `starter-chip ${tierClass}`;
      chip.textContent = starter;
      tierSection.appendChild(chip);
    });

    elements.sentenceStarters.appendChild(tierSection);
  } else {
    // Old format (for scenarios not yet updated)
    scenario.starters.forEach((starter, index) => {
      const chip = document.createElement('div');
      chip.className = 'starter-chip';
      chip.innerHTML = `
        ${starter}
        <span class="spanish">${scenario.startersEs[index]}</span>
      `;
      elements.sentenceStarters.appendChild(chip);
    });
  }

  // Vocabulary
  elements.vocabularyList.innerHTML = '';
  scenario.vocabulary.forEach((word, index) => {
    const chip = document.createElement('div');
    chip.className = 'vocab-chip';
    chip.innerHTML = `
      ${word}
      <span class="spanish">${scenario.vocabularyEs[index]}</span>
    `;
    elements.vocabularyList.appendChild(chip);
  });

  elements.scenarioContainer.style.display = 'none';
  elements.questionContainer.style.display = 'block';

  // Disable scoring buttons
  elements.scoreButtons.forEach(button => button.disabled = true);
}

// ============================================
// TIMER FUNCTIONS
// ============================================

function startTimer() {
  gameState.timerSecondsLeft = 120;
  updateTimerDisplay();

  gameState.timerInterval = setInterval(() => {
    gameState.timerSecondsLeft--;
    updateTimerDisplay();

    if (gameState.timerSecondsLeft <= 0) {
      stopTimer();
      handleTimerComplete();
    }
  }, 1000);
}

function stopTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const seconds = gameState.timerSecondsLeft;
  const percentage = (seconds / 120) * 100;

  elements.timerFill.style.width = percentage + '%';
  elements.timerSeconds.textContent = seconds + 's';

  // Color changes
  elements.timerFill.classList.remove('warning', 'danger');
  if (seconds <= 30) {
    elements.timerFill.classList.add('danger');
  } else if (seconds <= 60) {
    elements.timerFill.classList.add('warning');
  }
}

function handleTimerComplete() {
  gameState.phase = 'scoring';
  updateTurnIndicator();

  // Enable scoring buttons
  elements.scoreButtons.forEach(button => button.disabled = false);
}

// ============================================
// SCORING FUNCTIONS
// ============================================

function handleScore(points) {
  // Update score
  if (gameState.currentPlayer === 1) {
    gameState.player1.score += points;
  } else {
    gameState.player2.score += points;
  }

  // Check if game is over
  if (gameState.currentRound >= gameState.totalRounds) {
    setTimeout(() => {
      showEndScreen();
    }, 500);
  } else {
    showTransition(points);
  }
}

function showTransition(points) {
  const messages = feedbackMessages[points][gameState.language];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  elements.pointsEarned.textContent = `+${points} ${getText('points', 'puntos')}!`;
  elements.feedbackMessage.textContent = randomMessage;

  const nextPlayer = gameState.currentPlayer === 1 ? gameState.player2.name : gameState.player1.name;
  elements.nextTurn.textContent = getText(
    `Next up: ${nextPlayer}!`,
    `¡Siguiente: ${nextPlayer}!`
  );

  switchScreen('transition');

  setTimeout(() => {
    advanceRound();
  }, 2500);
}

function advanceRound() {
  gameState.currentRound++;
  gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
  gameState.phase = 'picking';
  gameState.selectedScenario = null;

  switchScreen('game');
  updateGameHeader();
  updateTurnIndicator();
  displayScenarios();
}

// ============================================
// END SCREEN FUNCTIONS
// ============================================

function showEndScreen() {
  switchScreen('end');

  const winner = gameState.player1.score > gameState.player2.score ? gameState.player1 :
                 gameState.player2.score > gameState.player1.score ? gameState.player2 : null;

  // Display final scores
  elements.finalScores.innerHTML = `
    <div class="final-score-card ${winner === gameState.player1 ? 'winner' : ''}">
      <div class="final-player-name">${gameState.player1.name}</div>
      <div class="final-player-score">${gameState.player1.score} ${getText('pts', 'pts')}</div>
    </div>
    <div class="final-score-card ${winner === gameState.player2 ? 'winner' : ''}">
      <div class="final-player-name">${gameState.player2.name}</div>
      <div class="final-player-score">${gameState.player2.score} ${getText('pts', 'pts')}</div>
    </div>
  `;

  // Winner announcement
  if (winner) {
    elements.winnerAnnouncement.textContent = getText(
      `🎉 ${winner.name} wins! 🎉`,
      `🎉 ¡${winner.name} gana! 🎉`
    );
  } else {
    elements.winnerAnnouncement.textContent = getText(
      `🤝 It's a tie! Great teamwork! 🤝`,
      `🤝 ¡Empate! ¡Gran trabajo en equipo! 🤝`
    );
  }
}

function playAgain() {
  gameState.player1.score = 0;
  gameState.player2.score = 0;
  gameState.currentPlayer = Math.random() < 0.5 ? 1 : 2;
  gameState.currentRound = 1;
  gameState.usedScenarios = [];
  gameState.phase = 'picking';

  switchScreen('game');
  updateGameHeader();
  updateTurnIndicator();
  displayScenarios();
}
