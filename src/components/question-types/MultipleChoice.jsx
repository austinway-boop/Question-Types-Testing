import { useState } from 'react';

export default function MultipleChoice({ question }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const isCorrect = submitted && selected === question.correctAnswer;

  const getClass = (optId) => {
    if (!submitted) return selected === optId ? 'selected' : '';
    if (optId === question.correctAnswer) return 'correct';
    if (optId === selected && selected !== question.correctAnswer) return 'incorrect';
    return '';
  };

  return (
    <div>
      {question.stimulus && (
        <div className="question-stimulus">{question.stimulus}</div>
      )}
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
          <div className="feedback-label">{isCorrect ? 'Correct!' : 'Incorrect'}</div>
          {!isCorrect && <div>The correct answer is ({question.correctAnswer}).</div>}
        </div>
      )}
      {question.isMasteryGate && (
        <div className="mastery-badge gate">Mastery Gate — Must pass to proceed</div>
      )}
    </div>
  );
}
