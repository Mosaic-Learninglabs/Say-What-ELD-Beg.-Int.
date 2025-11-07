import './GameHeader.css';

export default function GameHeader({ player1, player2, currentRound, totalRounds, currentPlayer, language }) {
  const text = {
    en: 'Round',
    es: 'Ronda'
  };

  return (
    <div className="score-header">
      <div className={`player-score ${currentPlayer === 1 ? 'active' : ''}`}>
        <span className="player-name">{player1.name}</span>
        <span className="player-points">{player1.score} pts</span>
      </div>

      <div className="round-counter">
        {text[language]} {currentRound} / {totalRounds}
      </div>

      <div className={`player-score ${currentPlayer === 2 ? 'active' : ''}`}>
        <span className="player-name">{player2.name}</span>
        <span className="player-points">{player2.score} pts</span>
      </div>
    </div>
  );
}
