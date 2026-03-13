import { useState } from 'react';
import { flawedEssayExcerpt } from '../../data/content';

export default function ErrorAnalysis({ question }) {
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const displayContent = question.flawedContent === 'USE_FLAWED_ESSAY'
    ? flawedEssayExcerpt
    : question.flawedContent;

  const handleSubmit = () => {
    if (answer.trim()) setSubmitted(true);
  };

  const handleReset = () => {
    setAnswer('');
    setSubmitted(false);
    setShowErrors(false);
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div className="flawed-content">{displayContent}</div>
      <textarea
        className="text-input"
        rows={5}
        placeholder="Identify the errors and explain what is incorrect..."
        value={answer}
        onChange={e => setAnswer(e.target.value)}
        disabled={submitted}
      />
      <div className="btn-row" style={{ marginTop: 14 }}>
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>
            Submit Analysis
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Redo
          </button>
        )}
      </div>
      {submitted && (
        <div className="feedback neutral">
          <div className="feedback-label">Analysis Submitted</div>
          <div>Review the actual errors below.</div>
        </div>
      )}
      {submitted && question.errors && (
        <div className="sample-toggle">
          <button className="sample-toggle-btn" onClick={() => setShowErrors(!showErrors)}>
            {showErrors ? 'Hide' : 'Show'} Error Key
          </button>
          {showErrors && (
            <div className="error-reveal" style={{ marginTop: 8 }}>
              {question.errors.map((err, i) => (
                <div key={i} className="error-item">
                  <div className="error-label">Error {i + 1}: {err.error}</div>
                  <div className="correction-label" style={{ marginTop: 2 }}>Correction: {err.correction}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
