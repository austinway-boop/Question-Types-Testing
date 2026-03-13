import { useState } from 'react';
import { categories } from '../data/content';

export default function Sidebar({ questions, activeId, onSelect }) {
  const [openCats, setOpenCats] = useState(() => {
    const initial = {};
    categories.forEach(c => { initial[c.id] = true; });
    return initial;
  });

  const toggle = (catId) => {
    setOpenCats(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  const grouped = {};
  categories.forEach(c => { grouped[c.id] = []; });
  questions.forEach(q => {
    if (grouped[q.category]) grouped[q.category].push(q);
  });

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Question Vectors</h1>
        <p>APUSH — {questions.length} Types</p>
      </div>
      <div className="sidebar-body">
        {categories.map(cat => (
          <div className="category-group" key={cat.id}>
            <div className="category-header" onClick={() => toggle(cat.id)}>
              <span className={`chevron ${openCats[cat.id] ? 'open' : ''}`}>▶</span>
              <span className="cat-label">{cat.id}</span>
              <span>{cat.name}</span>
            </div>
            {openCats[cat.id] && (
              <div className="question-list">
                {(grouped[cat.id] || []).map(q => (
                  <div
                    key={q.id}
                    className={`question-item ${activeId === q.id ? 'active' : ''}`}
                    onClick={() => onSelect(q.id)}
                  >
                    <span className="q-num">#{q.id}</span>
                    <span>{q.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
