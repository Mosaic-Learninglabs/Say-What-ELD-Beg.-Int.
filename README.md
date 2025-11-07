# Say What?! Problem Solvers - ELD Speaking Game

An interactive game designed for beginning-intermediate English Language Development (ELD) students to practice speaking and problem-solving skills through realistic social scenarios.

## 📁 Project Structure

```
Say What!! ELD Beg/
├── index.html              # Standalone HTML version (no build required)
├── game.js                 # Game logic for standalone version
├── say-what-game/          # React/Vite version (modular development)
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── data/           # Scenarios and game data
│   │   └── App.jsx         # Main app component
│   └── package.json
└── Context.mdfiles/        # Teaching context and documentation
```

## 🎮 Two Versions Available

### 1. **Standalone HTML Version** (Recommended for classroom use)
- **Files:** `index.html` + `game.js`
- **Benefits:**
  - No installation required
  - Works offline
  - Just double-click `index.html` to play
  - Perfect for Chromebooks and school networks
- **Use when:** Deploying to students or sharing with teachers

### 2. **React Version** (Recommended for development)
- **Location:** `say-what-game/` folder
- **Benefits:**
  - Modular code structure
  - Hot-reload development
  - Easier to maintain and extend
- **Use when:** Adding features or customizing the game

## 🚀 Quick Start

### For Teachers (Just Play the Game)
1. Open `index.html` in any web browser
2. Enter player names and click "START GAME!"
3. Take turns picking scenarios and speaking

### For Developers (Modify the Game)
```bash
cd say-what-game
npm install
npm run dev
```

## ✨ Game Features

- **15 Real-Life Scenarios** across 5 speech functions:
  - Requests (asking for help, making polite requests)
  - Suggestions (giving advice, offering help)
  - Opinions (sharing perspectives, making choices)
  - Explanations (describing situations, giving reasons)
  - Responses (defending yourself, showing empathy, accepting compliments)

- **Bilingual Support:** Full English/Spanish throughout
- **Language Scaffolding:** Sentence starters and vocabulary support
- **90-Second Timer:** Keeps practice focused
- **Peer Scoring:** Students evaluate each other (1-3 points)
- **8 Rounds:** Perfect for one class period

## 🎯 Educational Design

Built following ELD best practices:
- ✅ Scaffolded language support
- ✅ Authentic, real-world scenarios
- ✅ Collaborative peer interaction
- ✅ Low-stakes practice environment
- ✅ Immediate feedback
- ✅ Honors home language (Spanish support)

## 🔧 Customization

### Adding New Scenarios
Edit either:
- `game.js` (for standalone version) - Line 7
- `say-what-game/src/data/scenarios.js` (for React version)

### Changing Game Settings
**Standalone version** (`game.js`):
- Timer duration: Line 310 (`gameState.timerSecondsLeft = 90`)
- Total rounds: Line 226 (`totalRounds: 8`)

**React version** (`say-what-game/src/App.jsx`):
- Timer duration: Line 174 (`duration={90}`)
- Total rounds: Line 28 (`const totalRounds = 8`)

## 📚 Documentation

See `Context.mdfiles/` for:
- Teaching philosophy and context
- Student demographics
- Technical constraints
- Project templates

## 🎓 Created For

- **Target Audience:** Beginning-intermediate ELD students (grades 6-12)
- **Optimized For:** Low-end Chromebooks, school networks
- **Designed By:** Teacher on Special Assignment (TSA) supporting 130+ ELL students

## 📝 License

Created for educational use in ELD classrooms.

---

**Questions?** Check the detailed README in `say-what-game/README.md` for more technical details.
