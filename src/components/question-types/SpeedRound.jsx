import { useState, useEffect, useRef, useCallback } from 'react';

export default function SpeedRound({ question }) {
  const [state, setState] = useState('ready');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(question.timeLimit);
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  const total = question.questions.length;

  const endRound = useCallback(() => {
    clearInterval(timerRef.current);
    setState('done');
  }, []);

  useEffect(() => {
    if (state === 'active') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            endRound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [state, endRound]);

  useEffect(() => {
    if (state === 'active' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [state, currentIdx]);

  const startRound = () => {
    setState('active');
    setCurrentIdx(0);
    setAnswers([]);
    setInput('');
    setTimeLeft(question.timeLimit);
  };

  const checkAnswer = (userInput, correctAnswer) => {
    const normalized = userInput.trim().toLowerCase();
    if (correctAnswer.includes(', ') || correctAnswer.includes(' or ')) {
      const alts = correctAnswer.split(/,\s*|\s+or\s+/).map(s => s.trim().toLowerCase());
      return alts.some(alt => normalized === alt || normalized.includes(alt));
    }
    return normalized === correctAnswer.toLowerCase();
  };

  const submitAnswer = () => {
    const q = question.questions[currentIdx];
    const isCorrect = checkAnswer(input, q.correctAnswer);
    const newAnswers = [...answers, { question: q.prompt, answer: input, correct: q.correctAnswer, isCorrect }];
    setAnswers(newAnswers);
    setInput('');

    if (currentIdx + 1 >= total) {
      endRound();
    } else {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      submitAnswer();
    }
  };

  const numCorrect = answers.filter(a => a.isCorrect).length;

  if (state === 'ready') {
    return (
      <div>
        <div className="question-prompt">{question.prompt || `Speed Round — ${total} questions in ${question.timeLimit} seconds`}</div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
          Answer as many as you can before time runs out. Press Enter to submit each answer.
        </p>
        <button className="btn btn-primary" onClick={startRound}>Start Speed Round</button>
      </div>
    );
  }

  if (state === 'active') {
    const q = question.questions[currentIdx];
    return (
      <div>
        <div className="speed-header">
          <span className={`speed-timer ${timeLeft <= 10 ? 'warning' : ''}`}>{timeLeft}s</span>
          <span className="speed-progress">{currentIdx + 1} / {total}</span>
        </div>
        <div className="timer-bar-container">
          <div
            className={`timer-bar ${timeLeft <= 15 ? (timeLeft <= 5 ? 'danger' : 'warning') : ''}`}
            style={{ width: `${(timeLeft / question.timeLimit) * 100}%` }}
          />
        </div>
        <div className="speed-question">{q.prompt}</div>
        <input
          ref={inputRef}
          className="speed-input"
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your answer and press Enter..."
          autoFocus
        />
        <div className="btn-row" style={{ marginTop: 12 }}>
          <button className="btn btn-primary btn-sm" onClick={submitAnswer} disabled={!input.trim()}>
            Next →
          </button>
          <button className="btn btn-secondary btn-sm" onClick={endRound}>
            End Round
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="question-prompt">Speed Round Complete</div>
      <div className={`feedback ${numCorrect >= total / 2 ? 'correct' : 'incorrect'}`}>
        <div className="feedback-label">{numCorrect} / {answers.length} correct</div>
        <div>Time remaining: {timeLeft}s</div>
      </div>
      <div style={{ marginTop: 16 }}>
        {answers.map((a, i) => (
          <div key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
            <div style={{ fontWeight: 600 }}>{a.question}</div>
            <div>
              Your answer: <span style={{ color: a.isCorrect ? 'var(--green)' : 'var(--red)' }}>{a.answer || '(skipped)'}</span>
              {!a.isCorrect && <span> → Correct: <strong>{a.correct}</strong></span>}
            </div>
          </div>
        ))}
      </div>
      <div className="btn-row" style={{ marginTop: 16 }}>
        <button className="btn btn-secondary" onClick={startRound}>Retry</button>
      </div>
    </div>
  );
}
