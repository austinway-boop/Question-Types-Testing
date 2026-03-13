import { useState } from 'react';

export default function TrueFalseJustify({ question }) {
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

  const isCorrect = selected === question.correctAnswer;

  const getClass = (val) => {
    if (!submitted) return selected === val ? 'selected' : '';
    if (val === question.correctAnswer) return 'correct';
    if (val === selected && !isCorrect) return 'incorrect';
    return '';
  };

  return (
    <div>
      <div className="question-prompt">{question.statement}</div>
      <div className="tf-options">
        <button
          className={`tf-btn ${getClass(true)}`}
          onClick={() => !submitted && setSelected(true)}
          disabled={submitted}
        >
          TRUE
        </button>
        <button
          className={`tf-btn ${getClass(false)}`}
          onClick={() => !submitted && setSelected(false)}
          disabled={submitted}
        >
          FALSE
        </button>
      </div>
      <div className="input-group">
        <label className="input-label">Justification</label>
        <textarea
          className="text-input"
          rows={3}
          placeholder="Explain why this statement is true or false..."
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
          <div>The statement is <strong>{question.correctAnswer ? 'TRUE' : 'FALSE'}</strong>.</div>
          <div style={{ marginTop: 4 }}>{question.correctJustification}</div>
        </div>
      )}
    </div>
  );
}
