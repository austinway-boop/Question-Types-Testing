import { useState } from 'react';

export default function MultipleSelect({ question }) {
  const [selected, setSelected] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);

  const toggle = (id) => {
    if (submitted) return;
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = () => {
    if (selected.size > 0) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(new Set());
    setSubmitted(false);
  };

  const correctSet = new Set(question.correctAnswers);
  const allCorrect = submitted &&
    selected.size === correctSet.size &&
    [...selected].every(s => correctSet.has(s));

  const getClass = (optId) => {
    if (!submitted) return selected.has(optId) ? 'selected' : '';
    const isRight = correctSet.has(optId);
    const wasPicked = selected.has(optId);
    if (wasPicked && isRight) return 'correct';
    if (wasPicked && !isRight) return 'incorrect';
    if (!wasPicked && isRight) return 'revealed-correct';
    return '';
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600 }}>
        Select all that apply
      </div>
      <div className="options-list">
        {question.options.map(opt => (
          <button
            key={opt.id}
            className={`option-btn ${getClass(opt.id)}`}
            onClick={() => toggle(opt.id)}
            disabled={submitted}
          >
            <span className="option-letter" style={{ borderRadius: 3, border: `1.5px solid ${selected.has(opt.id) ? 'var(--blue)' : 'var(--border-strong)'}`, width: 16, height: 16, minWidth: 16, fontSize: 10 }}>
              {selected.has(opt.id) ? '✓' : ''}
            </span>
            <span>{opt.text}</span>
          </button>
        ))}
      </div>
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={selected.size === 0}>
            Check Answer
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Try Again
          </button>
        )}
      </div>
      {submitted && (
        <div className={`feedback ${allCorrect ? 'correct' : 'incorrect'}`}>
          <div className="feedback-label">
            {allCorrect ? 'Correct!' : `Partial — ${[...selected].filter(s => correctSet.has(s)).length}/${correctSet.size} correct selections`}
          </div>
          <div>Correct answers: {question.correctAnswers.join(', ')}</div>
        </div>
      )}
    </div>
  );
}
