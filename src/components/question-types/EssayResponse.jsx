import { useState } from 'react';

export default function EssayResponse({ question }) {
  const [essay, setEssay] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;

  const handleSubmit = () => {
    if (essay.trim()) setSubmitted(true);
  };

  const handleReset = () => {
    setEssay('');
    setSubmitted(false);
    setShowSample(false);
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      {question.rubric && (
        <div className="rubric-block" style={{ marginBottom: 16 }}>
          <div className="rubric-title">Rubric</div>
          <ul className="rubric-list">
            {question.rubric.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      )}
      <textarea
        className="text-input"
        rows={12}
        placeholder="Write your essay response..."
        value={essay}
        onChange={e => setEssay(e.target.value)}
        disabled={submitted}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{wordCount} words</span>
      </div>
      <div className="btn-row" style={{ marginTop: 12 }}>
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={!essay.trim()}>
            Submit Essay
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Rewrite
          </button>
        )}
      </div>
      {submitted && (
        <div className="feedback neutral">
          <div className="feedback-label">Essay Submitted ({wordCount} words)</div>
          <div>Review your essay against the rubric criteria above.</div>
        </div>
      )}
      {submitted && question.sampleThesis && (
        <div className="sample-toggle">
          <button className="sample-toggle-btn" onClick={() => setShowSample(!showSample)}>
            {showSample ? 'Hide' : 'Show'} Sample Thesis
          </button>
          {showSample && (
            <div className="sample-answer">{question.sampleThesis}</div>
          )}
        </div>
      )}
    </div>
  );
}
