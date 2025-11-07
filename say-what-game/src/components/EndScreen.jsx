import { FaTrophy, FaMedal } from 'react-icons/fa';
import './EndScreen.css';

export default function EndScreen({ player1, player2, onPlayAgain, language }) {
  const winner = player1.score > player2.score ? player1 :
                 player2.score > player1.score ? player2 : null;

  const isTie = player1.score === player2.score;

  const text = {
    en: {
      title: 'Great Problem Solving!',
      winner: winner ? `${winner.name} Wins!` : "It's a Tie!",
      playAgain: 'Play Again?',
      points: 'points'
    },
    es: {
      title: '¡Gran Resolución de Problemas!',
      winner: winner ? `¡${winner.name} Gana!` : '¡Empate!',
      playAgain: '¿Jugar de Nuevo?',
      points: 'puntos'
    }
  };

  return (
    <div className="end-screen">
      <div className="end-content">
        <h1 className="game-over-title">🎉 {text[language].title} 🎉</h1>

        <div className="final-scores">
          <div className={`final-score-card ${player1.score > player2.score ? 'winner' : ''}`}>
            {player1.score > player2.score && <FaTrophy className="winner-icon" />}
            {player1.score === player2.score && <FaMedal className="tie-icon" />}
            <div className="final-player-name">{player1.name}</div>
            <div className="final-player-score">{player1.score}</div>
            <div className="points-label">{text[language].points}</div>
          </div>

          <div className={`final-score-card ${player2.score > player1.score ? 'winner' : ''}`}>
            {player2.score > player1.score && <FaTrophy className="winner-icon" />}
            {player1.score === player2.score && <FaMedal className="tie-icon" />}
            <div className="final-player-name">{player2.name}</div>
            <div className="final-player-score">{player2.score}</div>
            <div className="points-label">{text[language].points}</div>
          </div>
        </div>

        <div className="winner-announcement">
          {text[language].winner}
        </div>

        <button className="play-again-button" onClick={onPlayAgain}>
          {text[language].playAgain}
        </button>
      </div>
    </div>
  );
}
