import React from 'react';

export default function QuizList({ quizzes, onStartQuiz }) {
  if (quizzes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: 'white' }}>
        <p>No quizzes available. Please check back later!</p>
      </div>
    );
  }

  return (
    <div className="quiz-list">
      {quizzes.map((quiz) => (
        <div key={quiz.id} className="quiz-card">
          <h3>{quiz.title}</h3>
          <p>{quiz.description || 'Test your knowledge with this quiz'}</p>
          <div className="quiz-info">
            <span>📚 {quiz.totalQuestions} Questions</span>
            <span>⏱️ {quiz.timeLimit} mins</span>
          </div>
          <div className="quiz-info">
            <span>✅ Pass: {quiz.passingScore}%</span>
          </div>
          <button
            className="start-btn"
            onClick={() => onStartQuiz(quiz.id)}
          >
            Start Quiz
          </button>
        </div>
      ))}
    </div>
  );
}

