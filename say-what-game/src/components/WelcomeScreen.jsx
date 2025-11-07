import { useState } from 'react';
import { FaGamepad } from 'react-icons/fa';
import './WelcomeScreen.css';

export default function WelcomeScreen({ onStart, language }) {
  const [player1, setPlayer1] = useState('');
  const [player2, setPlayer2] = useState('');

  const canStart = player1.trim() && player2.trim();

  const handleStart = () => {
    if (canStart) {
      onStart(player1.trim(), player2.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && canStart) {
      handleStart();
    }
  };

  const text = {
    en: {
      title: 'Say What?! Problem Solvers',
      subtitle: 'Practice Speaking & Problem Solving!',
      player1: 'Player 1 Name',
      player2: 'Player 2 Name',
      placeholder: 'Enter name',
      howToPlay: 'How to Play:',
      instructions: [
        <><strong>Take turns:</strong> One person picks a problem, the other solves it</>,
        <><strong>Support each other:</strong> Use the helper words and sentences</>,
        <><strong>Listen carefully:</strong> Score your partner fairly</>,
        <><strong>Practice makes perfect:</strong> 90 seconds to speak, 8 rounds total!</>
      ],
      startButton: 'START GAME!'
    },
    es: {
      title: 'Say What?! Resolvedores de Problemas',
      subtitle: '¡Practica Hablar y Resolver Problemas!',
      player1: 'Nombre Jugador 1',
      player2: 'Nombre Jugador 2',
      placeholder: 'Ingresa nombre',
      howToPlay: 'Cómo Jugar:',
      instructions: [
        <><strong>Tomen turnos:</strong> Una persona escoge el problema, la otra lo resuelve</>,
        <><strong>Apóyense:</strong> Usen las palabras y frases de ayuda</>,
        <><strong>Escuchen con atención:</strong> Califiquen justamente</>,
        <><strong>La práctica hace al maestro:</strong> 90 segundos para hablar, 8 rondas!</>
      ],
      startButton: '¡COMENZAR JUEGO!'
    }
  };

  const t = text[language];

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="title-section">
          <FaGamepad className="game-icon bounce" />
          <h1 className="game-title">🧩 {t.title} 🗣️</h1>
          <p className="game-subtitle">{t.subtitle}</p>
        </div>

        <div className="name-inputs">
          <div className="input-group player1-input">
            <label>{t.player1}</label>
            <input
              type="text"
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t.placeholder}
              maxLength={15}
              autoFocus
            />
          </div>
          <div className="input-group player2-input">
            <label>{t.player2}</label>
            <input
              type="text"
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t.placeholder}
              maxLength={15}
            />
          </div>
        </div>

        <button
          className="start-button"
          onClick={handleStart}
          disabled={!canStart}
        >
          {t.startButton}
        </button>

        <div className="instructions">
          <h3>{t.howToPlay}</h3>
          <div className="instruction-list">
            {t.instructions.map((instruction, i) => (
              <div key={i} className="instruction-item">
                {instruction}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
