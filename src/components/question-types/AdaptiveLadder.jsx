import { useState } from 'react';

export default function AdaptiveLadder({ question }) {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);

  const level = question.levels[currentLevel];

  const handleSubmit = () => {
    if (!selected) return;
    const isCorrect = selected === level.correctAnswer;
    const newResults = [...results, { level: level.level, prompt: level.prompt, selected, correct: level.correctAnswer, isCorrect }];
    setResults(newResults);
    setSubmitted(true);

    setTimeout(() => {
      if (isCorrect && currentLevel + 1 < question.levels.length) {
        setCurrentLevel(currentLevel + 1);
        setSelected(null);
        setSubmitted(false);
      } else {
        setFinished(true);
      }
    }, 1200);
  };

  const handleReset = () => {
    setCurrentLevel(0);
    setSelected(null);
    setSubmitted(false);
    setResults([]);
    setFinished(false);
  };

  const getClass = (optId) => {
    if (!submitted) return selected === optId ? 'selected' : '';
    if (optId === level.correctAnswer) return 'correct';
    if (optId === selected && selected !== level.correctAnswer) return 'incorrect';
    return '';
  };

  const levelLabels = ['Recall', 'Analysis', 'Synthesis'];
  const levelClasses = ['l1', 'l2', 'l3'];

  if (finished) {
    const maxReached = results.filter(r => r.isCorrect).length;
    return (
      <div>
        <div className="question-prompt">Adaptive Ladder Complete</div>
        <div className={`feedback ${maxReached === question.levels.length ? 'correct' : 'neutral'}`}>
          <div className="feedback-label">
            You reached Level {maxReached} of {question.levels.length}
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          {results.map((r, i) => (
            <div key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <span className={`adaptive-level-badge ${levelClasses[i]}`}>Level {r.level} — {levelLabels[i]}</span>
              <div style={{ fontWeight: 600, marginTop: 4 }}>{r.prompt}</div>
              <div style={{ color: r.isCorrect ? 'var(--green)' : 'var(--red)', marginTop: 2 }}>
                {r.isCorrect ? '✓ Correct' : `✗ Incorrect — correct answer: (${r.correct})`}
              </div>
            </div>
          ))}
        </div>
        <div className="btn-row" style={{ marginTop: 16 }}>
          <button className="btn btn-secondary" onClick={handleReset}>Restart Ladder</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className={`adaptive-level-badge ${levelClasses[currentLevel]}`}>
        Level {level.level} — {levelLabels[currentLevel]}
      </div>
      <div className="question-prompt">{level.prompt}</div>
      <div className="options-list">
        {level.options.map(opt => (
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
        <button className="btn btn-primary" onClick={handleSubmit} disabled={!selected || submitted}>
          {submitted ? (selected === level.correctAnswer ? 'Advancing...' : 'Reviewing...') : 'Check Answer'}
        </button>
      </div>
    </div>
  );
}
