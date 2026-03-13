import { useState } from 'react';

export default function SelfAssessment({ question }) {
  const isSort = question.assessmentType === 'sort';
  const isRating = question.assessmentType === 'rating';

  const [selections, setSelections] = useState(() => {
    const init = {};
    question.items.forEach((item, i) => { init[i] = null; });
    return init;
  });
  const [submitted, setSubmitted] = useState(false);

  const categories = isSort ? (question.categories || ['Confident', 'Somewhat Familiar', 'Not Sure']) : null;

  const handleSelect = (itemIdx, value) => {
    if (submitted) return;
    setSelections(prev => ({ ...prev, [itemIdx]: value }));
  };

  const allSelected = Object.values(selections).every(v => v !== null);

  const handleSubmit = () => {
    if (allSelected) setSubmitted(true);
  };

  const handleReset = () => {
    const init = {};
    question.items.forEach((item, i) => { init[i] = null; });
    setSelections(init);
    setSubmitted(false);
  };

  if (isSort) {
    return (
      <div>
        <div className="question-prompt">{question.prompt || 'Sort each topic by your confidence level.'}</div>
        <div className="sa-grid">
          {question.items.map((item, i) => (
            <div key={i} className="sa-row">
              <div className="sa-item-label">{item}</div>
              <div className="sa-options">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`sa-option-btn ${selections[i] === cat ? 'selected' : ''}`}
                    onClick={() => handleSelect(i, cat)}
                    disabled={submitted}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="btn-row">
          {!submitted ? (
            <button className="btn btn-primary" onClick={handleSubmit} disabled={!allSelected}>
              Submit Assessment
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={handleReset}>
              Reassess
            </button>
          )}
        </div>
        {submitted && (
          <div className="feedback neutral">
            <div className="feedback-label">Self-Assessment Complete</div>
            <div style={{ marginTop: 4 }}>
              {categories.map(cat => {
                const items = question.items.filter((_, i) => selections[i] === cat);
                return items.length > 0 ? (
                  <div key={cat} style={{ fontSize: 13, marginTop: 4 }}>
                    <strong>{cat}:</strong> {items.join(', ')}
                  </div>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (isRating) {
    return (
      <div>
        <div className="question-prompt">{question.prompt || 'Rate your expected difficulty for each topic (1-5).'}</div>
        <div className="sa-grid">
          {question.items.map((item, i) => (
            <div key={i} className="sa-row">
              <div className="sa-item-label">{item}</div>
              <div className="rating-row">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    className={`rating-btn ${selections[i] === n ? 'selected' : ''}`}
                    onClick={() => handleSelect(i, n)}
                    disabled={submitted}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="btn-row">
          {!submitted ? (
            <button className="btn btn-primary" onClick={handleSubmit} disabled={!allSelected}>
              Submit Ratings
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={handleReset}>
              Re-rate
            </button>
          )}
        </div>
        {submitted && (
          <div className="feedback neutral">
            <div className="feedback-label">Difficulty Ratings Submitted</div>
            <div style={{ marginTop: 4 }}>
              {question.items.map((item, i) => (
                <div key={i} style={{ fontSize: 13 }}>
                  {item}: <strong>{selections[i]}/5</strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return <div className="question-prompt">Unknown assessment type.</div>;
}
