import { useEffect, useState } from 'react';
import './Timer.css';

export default function Timer({ duration = 90, onComplete, isActive, language }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onComplete]);

  const percentage = (timeLeft / duration) * 100;

  let colorClass = 'safe';
  if (percentage <= 33) colorClass = 'danger';
  else if (percentage <= 66) colorClass = 'warning';

  const text = {
    en: '⏱️ Speaking Time:',
    es: '⏱️ Tiempo para Hablar:'
  };

  return (
    <div className="timer-container">
      <div className="timer-label">{text[language]}</div>
      <div className="timer-bar">
        <div
          className={`timer-fill ${colorClass} ${timeLeft <= 10 ? 'pulse' : ''}`}
          style={{ width: `${percentage}%` }}
        >
          <span className="timer-text">{timeLeft}s</span>
        </div>
      </div>
    </div>
  );
}
