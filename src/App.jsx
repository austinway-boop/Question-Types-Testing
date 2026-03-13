import { useState } from 'react';
import { questions } from './data/questions';
import Sidebar from './components/Sidebar';
import ContentPassage from './components/ContentPassage';
import QuestionRenderer from './components/QuestionRenderer';

export default function App() {
  const [activeId, setActiveId] = useState(1);
  const question = questions.find(q => q.id === activeId) || questions[0];

  const goTo = (id) => {
    setActiveId(id);
    const el = document.querySelector('.main-content');
    if (el) el.scrollTop = 0;
  };

  const currentIdx = questions.findIndex(q => q.id === activeId);

  return (
    <div className="app-layout">
      <Sidebar questions={questions} activeId={activeId} onSelect={goTo} />
      <main className="main-content">
        <div className="content-container">
          <ContentPassage question={question} />
          <QuestionRenderer question={question} />
          <div className="nav-arrows">
            <button
              className="btn btn-secondary"
              onClick={() => currentIdx > 0 && goTo(questions[currentIdx - 1].id)}
              disabled={currentIdx === 0}
            >
              ← Previous
            </button>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', alignSelf: 'center' }}>
              {currentIdx + 1} of {questions.length}
            </span>
            <button
              className="btn btn-secondary"
              onClick={() => currentIdx < questions.length - 1 && goTo(questions[currentIdx + 1].id)}
              disabled={currentIdx === questions.length - 1}
            >
              Next →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
