import './ScenarioSelector.css';

export default function ScenarioSelector({ scenarios, onSelect, language }) {
  const text = {
    en: {
      title: 'Choose a Problem to Solve:',
      speechTag: (func) => func
    },
    es: {
      title: 'Elige un Problema para Resolver:',
      speechTag: {
        'Request': 'Petición',
        'Suggestion': 'Sugerencia',
        'Opinion': 'Opinión',
        'Explanation': 'Explicación',
        'Response': 'Respuesta'
      }
    }
  };

  const t = text[language];

  return (
    <div className="scenario-container">
      <h3 className="scenario-title">{t.title}</h3>
      <div className="scenario-grid">
        {scenarios.map((scenario) => {
          const IconComponent = scenario.icon;
          const displayName = language === 'es' && scenario.nameEs ? scenario.nameEs : scenario.name;
          const speechFunction = language === 'es' && t.speechTag[scenario.speechFunction]
            ? t.speechTag[scenario.speechFunction]
            : scenario.speechFunction;

          return (
            <div
              key={scenario.id}
              className="scenario-card"
              onClick={() => onSelect(scenario)}
              style={{
                background: `linear-gradient(135deg, ${scenario.color1}, ${scenario.color2})`
              }}
            >
              <div className="scenario-icon-wrapper">
                <IconComponent className="scenario-icon" />
              </div>
              <div className="scenario-name">{displayName}</div>
              <div className="scenario-tag">{speechFunction}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
