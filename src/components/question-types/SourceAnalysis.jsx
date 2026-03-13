import { useState } from 'react';
import { sourceA, sourceB, flawedEssayExcerpt } from '../../data/content';

const sourceMap = {
  'Source A': sourceA,
  'Source B': sourceB,
  'Flawed Essay': flawedEssayExcerpt,
};

export default function SourceAnalysis({ question }) {
  const [fields, setFields] = useState(() => {
    const init = {};
    (question.fields || []).forEach((f, i) => { init[i] = ''; });
    return init;
  });
  const [submitted, setSubmitted] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const handleChange = (idx, val) => {
    if (submitted) return;
    setFields(prev => ({ ...prev, [idx]: val }));
  };

  const handleSubmit = () => {
    const anyFilled = Object.values(fields).some(v => v.trim());
    if (anyFilled) setSubmitted(true);
  };

  const handleReset = () => {
    const init = {};
    (question.fields || []).forEach((f, i) => { init[i] = ''; });
    setFields(init);
    setSubmitted(false);
    setShowSample(false);
  };

  const displaySource = question.stimulus
    ? null
    : (question.sourceLabel ? sourceMap[question.sourceLabel] : null);

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      {question.stimulus && (
        <div className="question-stimulus">{question.stimulus}</div>
      )}
      {displaySource && (
        <div className="question-stimulus">
          <span style={{ fontStyle: 'normal', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
            {question.sourceLabel}
          </span>
          {displaySource}
        </div>
      )}
      {question.fields && question.fields.map((field, i) => (
        <div className="input-group" key={i}>
          <label className="input-label">{field.label}</label>
          <textarea
            className="text-input"
            rows={3}
            placeholder={field.placeholder}
            value={fields[i]}
            onChange={e => handleChange(i, e.target.value)}
            disabled={submitted}
          />
        </div>
      ))}
      <div className="btn-row" style={{ marginTop: 8 }}>
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit}>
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
          <div>Compare your analysis to the sample response below.</div>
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
