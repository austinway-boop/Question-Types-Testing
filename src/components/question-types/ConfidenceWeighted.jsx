import { useState } from 'react';

export default function ConfidenceWeighted({ question }) {
  const [selected, setSelected] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected && confidence) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(null);
    setConfidence(null);
    setSubmitted(false);
  };

  const isCorrect = selected === question.correctAnswer;

  const getScore = () => {
    if (isCorrect && confidence === 'high') return '3/3 — Correct + High Confidence';
    if (isCorrect && confidence === 'medium') return '2/3 — Correct + Medium Confidence';
    if (isCorrect && confidence === 'low') return '1/3 — Correct + Low Confidence';
    if (!isCorrect && confidence === 'high') return '0/3 — Critical gap: confidently wrong';
    if (!isCorrect && confidence === 'medium') return '0/3 — Incorrect + Medium Confidence';
    return '0/3 — Incorrect + Low Confidence';
  };

  const getClass = (optId) => {
    if (!submitted) return selected === optId ? 'selected' : '';
    if (optId === question.correctAnswer) return 'correct';
    if (optId === selected && !isCorrect) return 'incorrect';
    return '';
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div className="options-list">
        {question.options.map(opt => (
          <button
            key={opt.id}
            className={`option-btn ${getClass(opt.id)}`}
            onClick={() => !submitted && setSelected(opt.id)}
            disabled={submitted}
          >
            <span className="option-letter">{opt.id}</span>
            <span>{opt.text}</span>
          </button>
        ))}
      </div>
      <div className="confidence-group">
        <div className="confidence-label">How confident are you?</div>
        <div className="confidence-options">
          {['low', 'medium', 'high'].map(level => (
            <button
              key={level}
              className={`confidence-btn ${confidence === level ? 'selected' : ''}`}
              onClick={() => !submitted && setConfidence(level)}
              disabled={submitted}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 16 }}>
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!selected || !confidence}>
            Submit
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Try Again
          </button>
        )}
      </div>
      {submitted && (
        <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
          <div className="feedback-label">{getScore()}</div>
          {!isCorrect && <div>The correct answer is ({question.correctAnswer}).</div>}
        </div>
      )}
    </div>
  );
}
