import './TurnIndicator.css';

export default function TurnIndicator({ pickerName, speakerName, phase, language }) {
  const text = {
    en: {
      picking: `${pickerName} - Pick a problem for ${speakerName}`,
      speaking: `${speakerName} - You have 90 seconds to solve the problem!`,
      scoring: `${pickerName} - Score ${speakerName}'s response`
    },
    es: {
      picking: `${pickerName} - Escoge un problema para ${speakerName}`,
      speaking: `${speakerName} - ¡Tienes 90 segundos para resolver el problema!`,
      scoring: `${pickerName} - Califica la respuesta de ${speakerName}`
    }
  };

  return (
    <div className="turn-indicator">
      <div className="turn-content">
        {text[language][phase]}
      </div>
    </div>
  );
}
