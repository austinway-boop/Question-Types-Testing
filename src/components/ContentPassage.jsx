import { useState, useEffect } from 'react';
import { passage, sourceA, sourceB, unemploymentData } from '../data/content';

const TABS = {
  passage: { label: 'Passage', id: 'passage' },
  sourceA: { label: 'Source A', id: 'sourceA' },
  sourceB: { label: 'Source B', id: 'sourceB' },
  data: { label: 'Data', id: 'data' },
};

function getVisibleTabs(questionId) {
  const tabs = ['passage'];

  const needsSourceA = [4, 8, 30, 38, 47, 49, 50, 53, 54, 60].includes(questionId);
  const needsSourceB = [8, 34, 38, 48, 49, 51, 53, 86].includes(questionId);
  const needsData = [7, 38, 75].includes(questionId);

  if (needsSourceA) tabs.push('sourceA');
  if (needsSourceB) tabs.push('sourceB');
  if (needsData) tabs.push('data');

  return tabs;
}

function DataTable() {
  return (
    <div className="data-table-wrapper">
      <div className="data-table-title">U.S. Unemployment Rate, 1929–1941</div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Year</th>
            <th>Unemployment Rate</th>
          </tr>
        </thead>
        <tbody>
          {unemploymentData.map(row => (
            <tr key={row.year}>
              <td>{row.year}</td>
              <td>
                <span className="rate-value">{row.rate}%</span>
                <span className="rate-bar" style={{ width: `${(row.rate / 25) * 100}%` }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ContentPassage({ question }) {
  const visibleTabs = getVisibleTabs(question.id);
  const [activeTab, setActiveTab] = useState('passage');

  useEffect(() => {
    setActiveTab('passage');
  }, [question.id]);

  const hasTabs = visibleTabs.length > 1;

  return (
    <div className="passage-card">
      {hasTabs && (
        <div className="stimulus-tabs">
          {visibleTabs.map(tabId => (
            <button
              key={tabId}
              className={`stimulus-tab ${activeTab === tabId ? 'active' : ''}`}
              onClick={() => setActiveTab(tabId)}
            >
              {TABS[tabId].label}
            </button>
          ))}
        </div>
      )}

      {!hasTabs && <div className="passage-label">Source Passage</div>}

      <div className="stimulus-content">
        {activeTab === 'passage' && (
          <div className="passage-text">{passage}</div>
        )}

        {activeTab === 'sourceA' && (
          <div className="source-block">
            <span className="source-label">Source A — FDR, First Inaugural Address (1933)</span>
            {sourceA}
          </div>
        )}

        {activeTab === 'sourceB' && (
          <div className="source-block">
            <span className="source-label">Source B — Herbert Hoover, Campaign Speech (1928)</span>
            {sourceB}
          </div>
        )}

        {activeTab === 'data' && <DataTable />}
      </div>
    </div>
  );
}
