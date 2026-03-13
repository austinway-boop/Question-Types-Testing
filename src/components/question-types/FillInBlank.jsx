import { useState } from 'react';

export default function FillInBlank({ question }) {
  const [answers, setAnswers] = useState(() => {
    const init = {};
    question.blanks.forEach(b => { init[b.id] = ''; });
    return init;
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (id, val) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [id]: val }));
  };

  const handleSubmit = () => {
    const allFilled = Object.values(answers).every(v => v.trim() !== '');
    if (allFilled) setSubmitted(true);
  };

  const handleReset = () => {
    const init = {};
    question.blanks.forEach(b => { init[b.id] = ''; });
    setAnswers(init);
    setSubmitted(false);
  };

  const isBlankCorrect = (blank) => {
    return answers[blank.id].trim().toLowerCase() === blank.correctAnswer.toLowerCase();
  };

  const allCorrect = submitted && question.blanks.every(isBlankCorrect);

  const parts = question.template.split('___BLANK___');

  let blankIdx = 0;

  return (
    <div>
      <div className="question-prompt">{question.prompt || 'Fill in the blanks:'}</div>
      <div style={{ fontSize: 14, lineHeight: 2.2, marginBottom: 20 }}>
        {parts.map((part, i) => {
          const blank = question.blanks[i];
          return (
            <span key={i}>
              {part}
              {blank && (
                <input
                  className={`blank-input ${submitted ? (isBlankCorrect(blank) ? 'correct' : 'incorrect') : ''}`}
                  type="text"
                  value={answers[blank.id]}
                  onChange={e => handleChange(blank.id, e.target.value)}
                  placeholder={`(${blank.id})`}
                  disabled={submitted}
                />
              )}
            </span>
          );
        })}
      </div>
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={Object.values(answers).some(v => !v.trim())}>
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
          <div className="feedback-label">{allCorrect ? 'All correct!' : 'Some blanks are incorrect'}</div>
          <div style={{ marginTop: 4 }}>
            {question.blanks.map(b => (
              <div key={b.id} style={{ fontSize: 13 }}>
                Blank {b.id}: <strong>{b.correctAnswer}</strong>
                {isBlankCorrect(b) ? ' ✓' : ' ✗'}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
