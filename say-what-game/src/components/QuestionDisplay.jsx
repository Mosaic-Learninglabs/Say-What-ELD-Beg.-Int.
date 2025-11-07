import { useState } from 'react';
import './QuestionDisplay.css';

export default function QuestionDisplay({ scenario, language, speakerName }) {
  const [isHovering, setIsHovering] = useState(false);

  const text = {
    en: {
      header: '📖 READ THIS PROBLEM TO YOUR PARTNER:',
      hoverHint: '👆 Hover for Spanish / Pasa el cursor para español',
      spanishLabel: 'Español:',
      helperTitle: '💡 Helper Phrases (Speaker can use these!):',
      vocabTitle: '📝 Useful Words:',
      listening: `👂 Listen to ${speakerName} carefully. Think about: Did they solve the problem? Could you understand them?`
    },
    es: {
      header: '📖 LEE ESTE PROBLEMA A TU COMPAÑERO:',
      hoverHint: '👆 Pasa el cursor para español / Hover for Spanish',
      spanishLabel: 'Español:',
      helperTitle: '💡 Frases de Ayuda (¡El que habla puede usarlas!):',
      vocabTitle: '📝 Palabras Útiles:',
      listening: `👂 Escucha a ${speakerName} con atención. Piensa: ¿Resolvió el problema? ¿Pudiste entenderlo?`
    }
  };

  const t = text[language];
  const IconComponent = scenario.icon;

  return (
    <div className="question-display">
      <div className="question-header">{t.header}</div>

      <div
        className="question-box"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="scenario-icon-corner">
          <IconComponent />
        </div>

        {!isHovering && (
          <div className="hover-hint">{t.hoverHint}</div>
        )}

        <div className={`question-text ${isHovering ? 'hovering' : ''}`}>
          {scenario.question}
        </div>

        <div className={`spanish-overlay ${isHovering ? 'visible' : ''}`}>
          <span className="spanish-label">{t.spanishLabel}</span>
          <span className="spanish-text">{scenario.questionEs}</span>
        </div>
      </div>

      <div className="language-support">
        <div className="support-section">
          <div className="support-title">{t.helperTitle}</div>
          <div className="starter-chips">
            {scenario.starters.map((starter, i) => (
              <div key={i} className="starter-chip">
                <div className="chip-english">{starter}</div>
                {scenario.startersEs && (
                  <div className="chip-spanish">{scenario.startersEs[i]}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="support-section">
          <div className="support-title">{t.vocabTitle}</div>
          <div className="vocab-chips">
            {scenario.vocabulary.map((word, i) => (
              <div key={i} className="vocab-chip">
                <div className="chip-english">{word}</div>
                {scenario.vocabularyEs && (
                  <div className="chip-spanish">{scenario.vocabularyEs[i]}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="listening-reminder">
        {t.listening}
      </div>
    </div>
  );
}
