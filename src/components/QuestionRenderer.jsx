import MultipleChoice from './question-types/MultipleChoice';
import ConfidenceWeighted from './question-types/ConfidenceWeighted';
import TrueFalseJustify from './question-types/TrueFalseJustify';
import MultipleSelect from './question-types/MultipleSelect';
import MatchingPairs from './question-types/MatchingPairs';
import DragDropSequence from './question-types/DragDropSequence';
import CategorizationSort from './question-types/CategorizationSort';
import FillInBlank from './question-types/FillInBlank';
import ShortAnswer from './question-types/ShortAnswer';
import EssayResponse from './question-types/EssayResponse';
import SourceAnalysis from './question-types/SourceAnalysis';
import RankingQuestion from './question-types/RankingQuestion';
import TwoTruthsLie from './question-types/TwoTruthsLie';
import OddOneOut from './question-types/OddOneOut';
import SpeedRound from './question-types/SpeedRound';
import TimedResponse from './question-types/TimedResponse';
import HintScaffolded from './question-types/HintScaffolded';
import BranchingScenario from './question-types/BranchingScenario';
import AdaptiveLadder from './question-types/AdaptiveLadder';
import SelfAssessment from './question-types/SelfAssessment';
import ErrorAnalysis from './question-types/ErrorAnalysis';

const componentMap = {
  MultipleChoice,
  ConfidenceWeighted,
  TrueFalseJustify,
  MultipleSelect,
  MatchingPairs,
  DragDropSequence,
  CategorizationSort,
  FillInBlank,
  ShortAnswer,
  EssayResponse,
  SourceAnalysis,
  RankingQuestion,
  TwoTruthsLie,
  OddOneOut,
  SpeedRound,
  TimedResponse,
  HintScaffolded,
  BranchingScenario,
  AdaptiveLadder,
  SelfAssessment,
  ErrorAnalysis,
};

export default function QuestionRenderer({ question }) {
  const Component = componentMap[question.component];

  if (!Component) {
    return (
      <div className="question-card">
        <div className="question-meta">
          <span className="question-number">#{question.id}</span>
          <span className="question-type-label">{question.title}</span>
        </div>
        <div className="question-prompt">
          Component "{question.component}" not found for question #{question.id}.
        </div>
      </div>
    );
  }

  return (
    <div className="question-card">
      <div className="question-meta">
        <span className="question-number">#{question.id}</span>
        <span className="question-type-label">{question.title}</span>
      </div>
      {question.isMasteryGate && (
        <div className="mastery-badge gate">Mastery Gate</div>
      )}
      <Component key={question.id} question={question} />
    </div>
  );
}
