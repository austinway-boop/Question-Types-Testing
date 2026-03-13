import { useState, useRef } from 'react';

export default function DragDropSequence({ question }) {
  const correctOrder = question.items;
  const [items, setItems] = useState(() => [...correctOrder].sort(() => Math.random() - 0.5));
  const [submitted, setSubmitted] = useState(false);
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (idx) => {
    dragItem.current = idx;
  };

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
    setItems([...correctOrder].sort(() => Math.random() - 0.5));
    setSubmitted(false);
  };

  const allCorrect = submitted && items.every((item, i) => item === correctOrder[i]);

  const getClass = (item, idx) => {
    if (!submitted) return '';
    return item === correctOrder[idx] ? 'correct-pos' : 'incorrect-pos';
  };

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      <div className="drag-list">
        {items.map((item, idx) => (
          <div
            key={item + idx}
            className={`drag-item ${getClass(item, idx)}`}
            draggable={!submitted}
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDrop={handleDrop}
          >
            <span className="drag-handle">⠿</span>
            <span className="drag-number">{idx + 1}</span>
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
      <div className="btn-row">
        {!submitted ? (
          <button className="btn btn-primary" onClick={handleSubmit}>
            Check Order
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleReset}>
            Try Again
          </button>
        )}
      </div>
      {submitted && (
        <div className={`feedback ${allCorrect ? 'correct' : 'incorrect'}`}>
          <div className="feedback-label">{allCorrect ? 'Perfect order!' : 'Not quite right'}</div>
          {!allCorrect && (
            <div style={{ marginTop: 4 }}>
              <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 4 }}>Correct order:</div>
              {correctOrder.map((item, i) => (
                <div key={i} style={{ fontSize: 13 }}>{i + 1}. {item}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
