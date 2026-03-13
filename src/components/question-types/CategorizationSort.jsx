import { useState } from 'react';

export default function CategorizationSort({ question }) {
  const allItems = question.categories.flatMap(c => c.items);
  const [pool, setPool] = useState(() => [...allItems].sort(() => Math.random() - 0.5));
  const [buckets, setBuckets] = useState(() => {
    const init = {};
    question.categories.forEach(c => { init[c.name] = []; });
    return init;
  });
  const [submitted, setSubmitted] = useState(false);

  const correctMap = {};
  question.categories.forEach(c => {
    c.items.forEach(item => { correctMap[item] = c.name; });
  });

  const addToBucket = (item, catName) => {
    if (submitted) return;
    setPool(prev => prev.filter(p => p !== item));
    setBuckets(prev => ({ ...prev, [catName]: [...prev[catName], item] }));
  };

  const removeFromBucket = (item, catName) => {
    if (submitted) return;
    setBuckets(prev => ({ ...prev, [catName]: prev[catName].filter(i => i !== item) }));
    setPool(prev => [...prev, item]);
  };

  const handleSubmit = () => {
    if (pool.length === 0) setSubmitted(true);
  };

  const handleReset = () => {
    setPool([...allItems].sort(() => Math.random() - 0.5));
    const init = {};
    question.categories.forEach(c => { init[c.name] = []; });
    setBuckets(init);
    setSubmitted(false);
  };

  const numCorrect = submitted
    ? Object.entries(buckets).reduce((acc, [cat, items]) =>
        acc + items.filter(item => correctMap[item] === cat).length, 0)
    : 0;
  const allCorrect = submitted && numCorrect === allItems.length;

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>

      {pool.length > 0 && (
        <div className="cat-sort-pool">
          {pool.map(item => (
            <div key={item} className="cat-sort-pool-item">
              {item}
              <span style={{ marginLeft: 8, display: 'inline-flex', gap: 4 }}>
                {question.categories.map(c => (
                  <button
                    key={c.name}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '2px 8px', fontSize: 10 }}
                    onClick={() => addToBucket(item, c.name)}
                    disabled={submitted}
                  >
                    → {c.name.split(' ')[0]}
                  </button>
                ))}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="cat-sort-container">
        {question.categories.map(cat => (
          <div key={cat.name} className="cat-sort-bucket">
            <div className="cat-sort-bucket-title">{cat.name}</div>
            {buckets[cat.name].map(item => (
              <div
                key={item}
                className="cat-sort-item"
                style={submitted ? {
                  borderColor: correctMap[item] === cat.name ? 'var(--green)' : 'var(--red)',
                  background: correctMap[item] === cat.name ? 'var(--green-light)' : 'var(--red-light)',
                } : {}}
              >
                {item}
                {!submitted && (
                  <button
                    style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14 }}
                    onClick={() => removeFromBucket(item, cat.name)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={pool.length > 0}>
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
          <div className="feedback-label">{allCorrect ? 'All correct!' : `${numCorrect}/${allItems.length} correctly sorted`}</div>
          {!allCorrect && (
            <div style={{ marginTop: 4 }}>
              {question.categories.map(c => (
                <div key={c.name} style={{ fontSize: 13, marginTop: 4 }}>
                  <strong>{c.name}:</strong> {c.items.join(', ')}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
