import { useState } from 'react';

export default function BranchingScenario({ question }) {
  const [currentNode, setCurrentNode] = useState(question.nodes[0].id);
  const [history, setHistory] = useState([]);
  const [finished, setFinished] = useState(false);

  const nodeMap = {};
  question.nodes.forEach(n => { nodeMap[n.id] = n; });

  const node = nodeMap[currentNode];

  const handleChoice = (choice) => {
    setHistory(prev => [...prev, { nodeId: currentNode, nodeText: node.text, choiceText: choice.text }]);
    if (choice.nextNode && nodeMap[choice.nextNode]) {
      setCurrentNode(choice.nextNode);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentNode(question.nodes[0].id);
    setHistory([]);
    setFinished(false);
  };

  return (
    <div>
      <div className="question-prompt">{question.intro || question.prompt}</div>

      {history.length > 0 && (
        <div className="branch-history">
          {history.map((h, i) => (
            <div key={i} className="branch-step">
              <div className="branch-step-label">Step {i + 1}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{h.nodeText}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--blue)', marginTop: 2 }}>→ {h.choiceText}</div>
            </div>
          ))}
        </div>
      )}

      {!finished && node && (
        <div className="branch-node">
          <div className="branch-text">{node.text}</div>
          {node.choices && node.choices.length > 0 ? (
            <div className="branch-choices">
              {node.choices.map(choice => (
                <button
                  key={choice.id}
                  className="branch-choice"
                  onClick={() => handleChoice(choice)}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          ) : (
            <div className="branch-outcome">
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{node.text}</div>
            </div>
          )}
        </div>
      )}

      {finished && (
        <>
          {node && !node.choices && (
            <div className="branch-outcome">
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Outcome</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{node.text}</div>
            </div>
          )}
          <div className="feedback neutral" style={{ marginTop: 16 }}>
            <div className="feedback-label">Scenario Complete</div>
            <div>You made {history.length} decision{history.length !== 1 ? 's' : ''}. Try different paths to explore alternative outcomes.</div>
          </div>
        </>
      )}

      {(finished || history.length > 0) && (
        <div className="btn-row" style={{ marginTop: 16 }}>
          <button className="btn btn-secondary" onClick={handleReset}>
            Restart Scenario
          </button>
        </div>
      )}
    </div>
  );
}
