import { useState } from 'react';

export default function MatchingPairs({ question }) {
  const [selections, setSelections] = useState(() => {
    const init = {};
    question.leftItems.forEach(item => { init[item] = ''; });
    return init;
  });
  const [submitted, setSubmitted] = useState(false);

  const correctMap = {};
  question.pairs.forEach(p => { correctMap[p.left] = p.right; });

  const handleChange = (left, value) => {
    if (submitted) return;
    setSelections(prev => ({ ...prev, [left]: value }));
  };

  const handleSubmit = () => {
    const allFilled = Object.values(selections).every(v => v !== '');
    if (allFilled) setSubmitted(true);
  };

  const handleReset = () => {
    const init = {};
    question.leftItems.forEach(item => { init[item] = ''; });
    setSelections(init);
    setSubmitted(false);
  };

  const allFilled = Object.values(selections).every(v => v !== '');
  const numCorrect = submitted
    ? Object.entries(selections).filter(([l, r]) => correctMap[l] === r).length
    : 0;
  const allCorrect = submitted && numCorrect === question.leftItems.length;

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div className="matching-grid">
        {question.leftItems.map(left => {
          const isRight = submitted && selections[left] === correctMap[left];
          const isWrong = submitted && selections[left] !== correctMap[left];
          return (
            <div className="matching-row" key={left}>
              <div className="matching-left">{left}</div>
              <div className="matching-arrow">→</div>
              <select
                className={`matching-select ${isRight ? 'correct' : ''} ${isWrong ? 'incorrect' : ''}`}
                value={selections[left]}
                onChange={e => handleChange(left, e.target.value)}
                disabled={submitted}
              >
                <option value="">Select...</option>
                {question.rightItems.map(right => (
                  <option key={right} value={right}>{right}</option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!allFilled}>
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
          <div className="feedback-label">{allCorrect ? 'All correct!' : `${numCorrect}/${question.leftItems.length} correct`}</div>
          {!allCorrect && (
            <div style={{ marginTop: 4 }}>
              {question.pairs.map(p => (
                <div key={p.left} style={{ fontSize: 13 }}>{p.left} → {p.right}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
