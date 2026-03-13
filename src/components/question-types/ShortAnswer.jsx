import { useState } from 'react';

export default function ShortAnswer({ question }) {
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const handleSubmit = () => {
    if (answer.trim()) setSubmitted(true);
  };

  const handleReset = () => {
    setAnswer('');
    setSubmitted(false);
    setShowSample(false);
  };

  return (
    <div>
      {question.isOral && <div className="oral-badge">Oral / Discussion Format</div>}
      {question.spacedMeta && (
        <div className="spaced-meta">
          <span>Days since last review: <strong>{question.spacedMeta.daysSinceLast}</strong></span>
          <span>Predicted recall: <strong>{question.spacedMeta.predictedRecall}</strong></span>
        </div>
      )}
      <div className="question-prompt">{question.prompt}</div>
      {question.guidelines && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontStyle: 'italic' }}>
          {question.guidelines}
        </div>
      )}
      <textarea
        className="text-input"
        rows={question.isOral ? 6 : 5}
        placeholder="Type your response..."
        value={answer}
        onChange={e => setAnswer(e.target.value)}
        disabled={submitted}
      />
      {question.aiRubric && (
        <div className="ai-rubric" style={{ marginTop: 12 }}>
          <div className="ai-rubric-title">AI Scoring Criteria</div>
          <ul className="rubric-list">
            {question.aiRubric.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
      )}
      <div className="btn-row" style={{ marginTop: 14 }}>
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!answer.trim()}>
            Submit Response
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Rewrite
          </button>
        )}
      </div>
      {submitted && (
        <div className="feedback neutral">
          <div className="feedback-label">Response Submitted</div>
          <div>Self-assess your response against the sample answer below.</div>
        </div>
      )}
      {submitted && question.sampleAnswer && (
        <div className="sample-toggle">
          <button className="sample-toggle-btn" onClick={() => setShowSample(!showSample)}>
            {showSample ? 'Hide' : 'Show'} Sample Answer
          </button>
          {showSample && (
            <div className="sample-answer">{question.sampleAnswer}</div>
          )}
        </div>
      )}
    </div>
  );
}
