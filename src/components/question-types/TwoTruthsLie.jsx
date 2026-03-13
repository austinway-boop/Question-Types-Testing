import { useState } from 'react';

export default function TwoTruthsLie({ question }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const lieId = question.statements.find(s => s.isLie).id;

  const handleSubmit = () => {
    if (selected !== null) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const isCorrect = submitted && selected === lieId;

  const getClass = (stmt) => {
    if (!submitted) return selected === stmt.id ? 'selected' : '';
    if (stmt.isLie) return 'lie';
    return 'truth';
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt || 'Two of these statements are true. One is a lie. Identify the lie.'}</div>
      <div className="ttl-statements">
        {question.statements.map(stmt => (
          <button
            key={stmt.id}
            className={`ttl-statement ${getClass(stmt)}`}
            onClick={() => !submitted && setSelected(stmt.id)}
            disabled={submitted}
          >
            <span style={{ fontWeight: 600, marginRight: 8 }}>({stmt.id})</span>
            {stmt.text}
          </button>
        ))}
      </div>
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={selected === null}>
            Identify the Lie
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
          <div>Statement ({lieId}) is the lie. The other two are true.</div>
        </div>
      )}
    </div>
  );
}
