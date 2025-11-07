import { useState } from 'react';
import { FaGlobe } from 'react-icons/fa';
import WelcomeScreen from './components/WelcomeScreen';
import GameHeader from './components/GameHeader';
import TurnIndicator from './components/TurnIndicator';
import ScenarioSelector from './components/ScenarioSelector';
import QuestionDisplay from './components/QuestionDisplay';
import Timer from './components/Timer';
import ScoringButtons from './components/ScoringButtons';
import EndScreen from './components/EndScreen';
import { scenarios } from './data/scenarios';
import './App.css';

function App() {
  const [language, setLanguage] = useState('en');
  const [screen, setScreen] = useState('welcome'); // welcome | game | end
  const [gamePhase, setGamePhase] = useState('picking'); // picking | speaking | scoring

  const [player1, setPlayer1] = useState({ name: '', score: 0 });
  const [player2, setPlayer2] = useState({ name: '', score: 0 });

  const [currentRound, setCurrentRound] = useState(1);
  const [currentPlayer, setCurrentPlayer] = useState(1); // whose turn to SPEAK
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [usedScenarios, setUsedScenarios] = useState([]);
  const [timerActive, setTimerActive] = useState(false);

  const totalRounds = 8;

  // Shuffle scenarios to show 3 random options
  const getAvailableScenarios = () => {
    const unused = scenarios.filter(s => !usedScenarios.includes(s.id));
    return unused.sort(() => Math.random() - 0.5).slice(0, 3);
  };

  // Start the game
  const handleStartGame = (p1Name, p2Name) => {
    setPlayer1({ name: p1Name, score: 0 });
    setPlayer2({ name: p2Name, score: 0 });
    setCurrentPlayer(Math.random() < 0.5 ? 1 : 2);
    setCurrentRound(1);
    setUsedScenarios([]);
    setScreen('game');
    setGamePhase('picking');
  };

  // Scenario selected
  const handleScenarioSelect = (scenario) => {
    setSelectedScenario(scenario);
    setUsedScenarios([...usedScenarios, scenario.id]);
    setGamePhase('speaking');
    setTimerActive(true);
  };

  // Timer complete
  const handleTimerComplete = () => {
    setTimerActive(false);
    setGamePhase('scoring');
  };

  // Score the response
  const handleScore = (points) => {
    // Update score for current speaker
    if (currentPlayer === 1) {
      setPlayer1({ ...player1, score: player1.score + points });
    } else {
      setPlayer2({ ...player2, score: player2.score + points });
    }

    // Check if game is over
    if (currentRound >= totalRounds) {
      setTimeout(() => {
        setScreen('end');
      }, 500);
    } else {
      // Next round
      setCurrentRound(currentRound + 1);
      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
      setSelectedScenario(null);
      setGamePhase('picking');
      setTimerActive(false);
    }
  };

  // Play again
  const handlePlayAgain = () => {
    setPlayer1({ name: player1.name, score: 0 });
    setPlayer2({ name: player2.name, score: 0 });
    setCurrentPlayer(Math.random() < 0.5 ? 1 : 2);
    setCurrentRound(1);
    setUsedScenarios([]);
    setSelectedScenario(null);
    setScreen('game');
    setGamePhase('picking');
  };

  // Toggle language
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  // Determine picker and speaker
  const pickerPlayer = currentPlayer === 1 ? player2 : player1;
  const speakerPlayer = currentPlayer === 1 ? player1 : player2;

  const languageButton = (
    <button className="language-toggle" onClick={toggleLanguage}>
      <FaGlobe /> {language === 'en' ? 'Español' : 'English'}
    </button>
  );

  if (screen === 'welcome') {
    return (
      <div className="app-container">
        {languageButton}
        <WelcomeScreen onStart={handleStartGame} language={language} />
      </div>
    );
  }

  if (screen === 'end') {
    return (
      <div className="app-container">
        {languageButton}
        <EndScreen
          player1={player1}
          player2={player2}
          onPlayAgain={handlePlayAgain}
          language={language}
        />
      </div>
    );
  }

  // Game screen
  return (
    <div className="app-container">
      {languageButton}

      <div className="game-screen">
        <GameHeader
          player1={player1}
          player2={player2}
          currentRound={currentRound}
          totalRounds={totalRounds}
          currentPlayer={currentPlayer}
          language={language}
        />

        <TurnIndicator
          pickerName={pickerPlayer.name}
          speakerName={speakerPlayer.name}
          phase={gamePhase}
          language={language}
        />

        {gamePhase === 'picking' && (
          <ScenarioSelector
            scenarios={getAvailableScenarios()}
            onSelect={handleScenarioSelect}
            language={language}
          />
        )}

        {(gamePhase === 'speaking' || gamePhase === 'scoring') && selectedScenario && (
          <>
            <QuestionDisplay
              scenario={selectedScenario}
              language={language}
              speakerName={speakerPlayer.name}
            />

            <Timer
              duration={90}
              onComplete={handleTimerComplete}
              isActive={timerActive}
              language={language}
            />

            <ScoringButtons
              onScore={handleScore}
              disabled={gamePhase !== 'scoring'}
              language={language}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
