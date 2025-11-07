# 🧩 Say What?! Problem Solvers 🗣️

A colorful, interactive React game for ELD (English Language Development) students to practice speaking and problem-solving skills through situational scenarios.

## 🎯 Purpose

This game helps beginning-intermediate English learners:
- Practice speaking in realistic social situations
- Build confidence in problem-solving
- Use sentence starters and vocabulary support
- Take turns and collaborate with partners
- Have fun while learning!

## ✨ Features

- **15 Real-Life Scenarios** - Problem-solving situations students face every day
- **Bilingual Support** - English/Spanish throughout the game
- **Visual Learning** - Colorful React Icons for each scenario
- **90-Second Timer** - Friendly time limit for speaking practice
- **Peer Scoring** - Students evaluate each other (1-3 points)
- **Language Support** - Sentence starters and vocabulary help
- **8 Rounds** - Perfect for a class period
- **Chromebook Friendly** - Optimized for low-end devices

## 🚀 Getting Started

### Installation

```bash
# Navigate to the project folder
cd say-what-game

# Install dependencies
npm install

# Install react-icons (if not already installed)
npm install react-icons

# Start the development server
npm run dev
```

The game will open in your browser at `http://localhost:5173`

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build
npm run preview
```

The build files will be in the `dist/` folder, ready to deploy or share.

## 🎮 How to Play

### Setup (Teacher)
1. Open the game on a projector or shared screen
2. Have two students come up as partners
3. They enter their names and click "START GAME!"

### Gameplay
1. **Pick a Problem** - One student (the picker) chooses one of 3 scenario cards
2. **Read & Speak** - The picker reads the problem aloud, the other student (speaker) has 90 seconds to respond
3. **Use Support** - The speaker can use the helper phrases and vocabulary provided
4. **Score** - The picker scores their partner's response (1-3 points)
5. **Switch** - Players switch roles for the next round
6. **Repeat** - Play for 8 rounds total

### Scoring Guide
- **⭐ 3 Points (Great Job!)** - Answered completely, used full sentences, clear pronunciation
- **👍 2 Points (Good Try!)** - Answered the question, mostly understood, some good sentences
- **💪 1 Point (Keep Trying!)** - Tried to answer, used some English, didn't give up!

## 📚 Scenario Types

The game includes 5 types of speech functions:
- **Requests** - Asking for help, making polite requests
- **Suggestions** - Giving advice, offering to help
- **Opinions** - Sharing perspectives, making choices
- **Explanations** - Describing situations, giving reasons
- **Responses** - Defending yourself, showing empathy, accepting compliments

## 🎨 Technology

- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **React Icons** - Beautiful, scalable icons
- **CSS3** - Colorful gradients and animations
- **No backend needed** - Runs entirely in the browser

## 🔧 Customization

### Adding New Scenarios

Edit `src/data/scenarios.js` to add more scenarios:

```javascript
{
  id: 16,
  icon: YourIconName,  // Import from react-icons
  color1: '#hex-color',
  color2: '#hex-color',
  name: 'English Name',
  nameEs: 'Nombre Español',
  speechFunction: 'Request',  // or Suggestion, Opinion, etc.
  question: "Your English question here",
  questionEs: "Tu pregunta en español aquí",
  starters: ["Sentence starter 1", "Sentence starter 2"],
  startersEs: ["Inicio de oración 1", "Inicio de oración 2"],
  vocabulary: ["word1", "word2"],
  vocabularyEs: ["palabra1", "palabra2"]
}
```

### Changing Game Settings

In `src/App.jsx`:
- **Timer Duration**: Change `duration={90}` in the Timer component (line 174)
- **Total Rounds**: Change `const totalRounds = 8` (line 28)
- **Default Language**: Change `useState('en')` to `useState('es')` (line 15)

## 📱 Chromebook Optimization

The app is optimized for low-end Chromebooks:
- Lightweight components
- Efficient animations
- No heavy libraries
- Responsive design
- Touch-friendly buttons

## 🌟 Educational Design Principles

This game follows best practices for ELD instruction:
- **Scaffolded Support** - Sentence starters reduce cognitive load
- **Peer Interaction** - Collaborative learning with turn-taking
- **Low-Stakes Practice** - Fun environment reduces anxiety
- **Authentic Language Use** - Real-life scenarios students face
- **Bilingual Bridges** - Spanish support honors home language
- **Visual Cues** - Icons help comprehension
- **Immediate Feedback** - Scoring happens right after speaking

## 📖 For Teachers

### Classroom Management Tips
- Model the game with a student first
- Emphasize fair, encouraging scoring
- Celebrate effort, not just fluency
- Allow students to use the helper words
- Keep energy high and positive
- Consider having audience vote on scores

### Differentiation
- **Beginners**: Focus on using sentence starters, 1-2 sentences okay
- **Intermediate**: Encourage full responses with details
- **Advanced**: Challenge them to explain reasoning, use complex sentences

### Extensions
- Have students create their own scenarios
- Record responses for self-assessment
- Create class vocabulary walls from scenarios
- Write follow-up reflections

## 🤝 Contributing

This game is designed for flexibility! Feel free to:
- Add scenarios relevant to your students
- Modify scoring rubrics
- Adjust difficulty levels
- Translate to other languages

## 📝 License

Created for educational use in ELD classrooms.

## 🙏 Credits

Designed for beginner ELD students by a Teacher on Special Assignment (TSA) supporting 130+ English Language Learners in California.

Built with ❤️ for student success and engagement.

---

**Need help?** Check the code comments in each component file for detailed explanations of how things work!
