import React from 'react';

export default function Results({ result, userName, quizTitle, onBack }) {
  const isPassed = result.passed;

  return (
    <div className="results-container">
      <div className="results-icon">
        {isPassed ? '🎉' : '📚'}
      </div>

      <h2>{isPassed ? 'Congratulations!' : 'Quiz Complete'}</h2>

      <div className="score-display">
        <div className="score-value">{result.score}%</div>
        <div className="score-label">Your Score</div>
      </div>

      <div className="result-message">
        <p><strong>Quiz:</strong> {quizTitle}</p>
        <p><strong>Candidate:</strong> {userName}</p>
        <p>
          <strong>Result:</strong> {result.score} out of 100
          ({result.score} correct out of {result.totalQuestions} questions)
        </p>
      </div>

      <p style={{ fontSize: '1.1rem', color: '#667eea', fontWeight: 600 }}>
        {result.message}
      </p>

      <button className="back-btn" onClick={onBack}>
        Back to Quizzes
      </button>
    </div>
  );
}

