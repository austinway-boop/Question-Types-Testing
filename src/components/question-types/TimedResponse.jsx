import { useState, useEffect, useRef } from 'react';

export default function TimedResponse({ question }) {
  const [state, setState] = useState('ready');
  const [answer, setAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(question.timeLimit);
  const [showSample, setShowSample] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (state === 'active') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setState('done');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [state]);

  const start = () => {
    setState('active');
    setTimeLeft(question.timeLimit);
    setAnswer('');
    setShowSample(false);
  };

  const submit = () => {
    clearInterval(timerRef.current);
    setState('done');
  };

  const reset = () => {
    setState('ready');
    setAnswer('');
    setTimeLeft(question.timeLimit);
    setShowSample(false);
  };

  if (state === 'ready') {
    return (
      <div>
        <div className="question-prompt">{question.prompt}</div>
        <div className="timer-display">Time limit: {question.timeLimit} seconds</div>
        <button className="btn btn-primary" onClick={start}>Start Timer</button>
      </div>
    );
  }

  const pct = (timeLeft / question.timeLimit) * 100;

  return (
    <div>
      <div className="question-prompt">{question.prompt}</div>
      {state === 'active' && (
        <>
          <div className="timer-bar-container">
            <div
              className={`timer-bar ${pct <= 33 ? 'danger' : pct <= 60 ? 'warning' : ''}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className={`timer-display ${timeLeft <= 10 ? 'warning' : ''}`} style={{ color: timeLeft <= 10 ? 'var(--red)' : undefined }}>
            {timeLeft}s remaining
          </div>
        </>
      )}
      <textarea
        className="text-input"
        rows={4}
        placeholder="Type quickly..."
        value={answer}
        onChange={e => state === 'active' && setAnswer(e.target.value)}
        disabled={state === 'done'}
        autoFocus
      />
      <div className="btn-row" style={{ marginTop: 12 }}>
        {state === 'active' ? (
          <button className="btn btn-primary" onClick={submit} disabled={!answer.trim()}>
            Submit
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={reset}>
            Retry
          </button>
        )}
      </div>
      {state === 'done' && (
        <div className="feedback neutral">
          <div className="feedback-label">Time's up! Response recorded.</div>
          <div>You used {question.timeLimit - timeLeft} of {question.timeLimit} seconds.</div>
        </div>
      )}
      {state === 'done' && question.sampleAnswer && (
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
