import { useState } from 'react';

export default function HintScaffolded({ question }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  const handleSubmit = () => {
    if (selected) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
    setHintsUsed(0);
  };

  const revealHint = () => {
    if (hintsUsed < question.hints.length) {
      setHintsUsed(hintsUsed + 1);
    }
  };

  const isCorrect = submitted && selected === question.correctAnswer;
  const maxPoints = 3;
  const points = Math.max(0, maxPoints - hintsUsed);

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

      {!submitted && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <button
              className="hint-btn"
              onClick={revealHint}
              disabled={hintsUsed >= question.hints.length}
            >
              {hintsUsed >= question.hints.length ? 'No more hints' : `Show Hint (${hintsUsed}/${question.hints.length} used)`}
            </button>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              Points available: {points}/{maxPoints}
            </span>
          </div>
          {question.hints.slice(0, hintsUsed).map((hint, i) => (
            <div key={i} className="hint-box" style={{ marginBottom: 4 }}>
              <strong>Hint {i + 1}:</strong> {hint}
            </div>
          ))}
        </div>
      )}

      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!selected}>
            Check Answer
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Try Again
          </button>
        )}
      </div>
      {submitted && (
        <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
          <div className="feedback-label">
            {isCorrect ? `Correct! (${points}/${maxPoints} points — ${hintsUsed} hint${hintsUsed !== 1 ? 's' : ''} used)` : 'Incorrect'}
          </div>
          {!isCorrect && <div>The correct answer is ({question.correctAnswer}).</div>}
        </div>
      )}
    </div>
  );
}
