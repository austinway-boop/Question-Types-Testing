import { useState } from 'react';

export default function OddOneOut({ question }) {
  const [selected, setSelected] = useState(null);
  const [justification, setJustification] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected !== null) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(null);
    setJustification('');
    setSubmitted(false);
  };

  const isCorrect = submitted && selected === question.correctIndex;

  const getClass = (idx) => {
    if (!submitted) return selected === idx ? 'selected' : '';
    if (idx === question.correctIndex) return 'correct';
    if (idx === selected && !isCorrect) return 'incorrect';
    return '';
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div className="ooo-items">
        {question.items.map((item, idx) => (
          <button
            key={idx}
            className={`ooo-item ${getClass(idx)}`}
            onClick={() => !submitted && setSelected(idx)}
            disabled={submitted}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="input-group">
        <label className="input-label">Justify your choice</label>
        <textarea
          className="text-input"
          rows={2}
          placeholder="Explain why this one doesn't belong..."
          value={justification}
          onChange={e => setJustification(e.target.value)}
          disabled={submitted}
        />
      </div>
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={selected === null}>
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
          <div className="feedback-label">{isCorrect ? 'Correct!' : 'Incorrect'}</div>
          <div>The odd one out is: <strong>{question.items[question.correctIndex]}</strong></div>
          <div style={{ marginTop: 4 }}>{question.explanation}</div>
        </div>
      )}
    </div>
  );
}
