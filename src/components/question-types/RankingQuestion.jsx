import { useState, useRef } from 'react';

export default function RankingQuestion({ question }) {
  const [items, setItems] = useState(() => [...question.items]);
  const [justification, setJustification] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (idx) => { dragItem.current = idx; };

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    dragOverItem.current = idx;
  };

  const handleDrop = () => {
    if (submitted) return;
    const from = dragItem.current;
    const to = dragOverItem.current;
    if (from === null || to === null || from === to) return;
    const copy = [...items];
    const [removed] = copy.splice(from, 1);
    copy.splice(to, 0, removed);
    setItems(copy);
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const moveItem = (idx, direction) => {
    if (submitted) return;
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[newIdx]] = [copy[newIdx], copy[idx]];
    setItems(copy);
  };

  const handleSubmit = () => setSubmitted(true);

  const handleReset = () => {
    setItems([...question.items]);
    setJustification('');
    setSubmitted(false);
    setShowSample(false);
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600 }}>
        Drag to reorder from most important (#1) to least important
      </div>
      <div className="drag-list">
        {items.map((item, idx) => (
          <div
            key={item}
            className="drag-item"
            draggable={!submitted}
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDrop={handleDrop}
          >
            <span className="drag-handle">⠿</span>
            <span className="drag-number">#{idx + 1}</span>
            <span style={{ flex: 1 }}>{item}</span>
            {!submitted && (
              <span style={{ display: 'flex', gap: 4 }}>
                <button className="btn btn-secondary btn-sm" onClick={() => moveItem(idx, -1)} disabled={idx === 0}>↑</button>
                <button className="btn btn-secondary btn-sm" onClick={() => moveItem(idx, 1)} disabled={idx === items.length - 1}>↓</button>
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="ranking-justify">
        <div className="input-group">
          <label className="input-label">Defend your #1 and last-place choices</label>
          <textarea
            className="text-input"
            rows={4}
            placeholder="Explain why you ranked the top and bottom items as you did..."
            value={justification}
            onChange={e => setJustification(e.target.value)}
            disabled={submitted}
          />
        </div>
      </div>
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit}>
            Submit Ranking
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Re-rank
          </button>
        )}
      </div>
      {submitted && (
        <div className="feedback neutral">
          <div className="feedback-label">Ranking Submitted</div>
          <div>Your ranking: {items.map((item, i) => `${i + 1}. ${item}`).join(' → ')}</div>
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
