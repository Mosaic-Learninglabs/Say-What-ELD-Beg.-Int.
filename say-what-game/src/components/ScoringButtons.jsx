import { FaStar, FaThumbsUp, FaDumbbell } from 'react-icons/fa';
import './ScoringButtons.css';

export default function ScoringButtons({ onScore, disabled, language }) {
  const scoringOptions = [
    {
      points: 3,
      emoji: <FaStar />,
      label: { en: 'Great Job!', es: '¡Excelente!' },
      criteria: {
        en: ['Answered completely', 'Used full sentences', 'Clear pronunciation'],
        es: ['Respondió completamente', 'Usó oraciones completas', 'Pronunciación clara']
      },
      className: 'excellent'
    },
    {
      points: 2,
      emoji: <FaThumbsUp />,
      label: { en: 'Good Try!', es: '¡Buen Intento!' },
      criteria: {
        en: ['Answered the question', 'Mostly understood', 'Some good sentences'],
        es: ['Respondió la pregunta', 'Mayormente entendible', 'Algunas oraciones buenas']
      },
      className: 'good'
    },
    {
      points: 1,
      emoji: <FaDumbbell />,
      label: { en: 'Keep Trying!', es: '¡Sigue Intentando!' },
      criteria: {
        en: ['Tried to answer', 'Used some English', "Didn't give up!"],
        es: ['Intentó responder', 'Usó algo de inglés', '¡No se rindió!']
      },
      className: 'needs-work'
    }
  ];

  const pointsText = {
    en: (points) => `(${points} ${points === 1 ? 'point' : 'points'})`,
    es: (points) => `(${points} ${points === 1 ? 'punto' : 'puntos'})`
  };

  return (
    <div className="scoring-container">
      {scoringOptions.map((option) => (
        <button
          key={option.points}
          className={`score-button ${option.className}`}
          onClick={() => onScore(option.points)}
          disabled={disabled}
        >
          <span className="score-emoji">{option.emoji}</span>
          <div className="score-label">{option.label[language]}</div>
          <div className="score-points">{pointsText[language](option.points)}</div>
          <div className="score-criteria">
            <ul>
              {option.criteria[language].map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </button>
      ))}
    </div>
  );
}
