import React, { useState, useEffect } from 'react';
import { quizApi } from '../api';

export default function QuizDetail({ quiz, onSubmit, onBack }) {
  const [answers, setAnswers] = useState({});
  const [userName, setUserName] = useState('');
  const [showNameInput, setShowNameInput] = useState(true);
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit * 60); // in seconds
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!showNameInput) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 0) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [showNameInput]);

  const handleAnswerSelect = (questionId, optionId) => {
    setAnswers({
      ...answers,
      [questionId]: optionId
    });
  };

  const handleSubmit = async () => {
    if (!userName.trim()) {
      alert('Please enter your name');
      return;
    }

    setLoading(true);
    try {
      const result = await quizApi.submitAnswers(userName, quiz.id, answers);
      onSubmit(result, userName);
    } catch (err) {
      alert('Failed to submit quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = () => {
    if (!userName.trim()) {
      alert('Please enter your name');
      return;
    }
    setShowNameInput(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = quiz.questions?.length || 0;
  const progressPercent = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  if (showNameInput) {
    return (
      <div className="user-input-container">
        <h2>Welcome to {quiz.title}</h2>
        <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#666' }}>
          {quiz.description}
        </p>
        <div className="input-group">
          <label style={{ fontWeight: 600, color: '#333' }}>Enter your name:</label>
          <input
            type="text"
            placeholder="Your Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleStartQuiz()}
          />
          <button
            className="submit-user-btn"
            onClick={handleStartQuiz}
          >
            Start Quiz
          </button>
          <button
            className="btn btn-secondary"
            style={{ marginTop: '0.5rem' }}
            onClick={onBack}
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-detail">
      <div className="quiz-header">
        <h2>{quiz.title}</h2>
        <p>Candidate: <strong>{userName}</strong></p>
      </div>

      <div className="timer" style={{ color: timeLeft < 60 ? '#ff6b6b' : '#667eea' }}>
        ⏱️ Time Left: {formatTime(timeLeft)}
      </div>

      <div className="progress-container">
        <div className="progress-label">
          <span>Progress: {answeredCount} of {totalQuestions} answered</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {quiz.questions && quiz.questions.map((question, idx) => (
        <div key={question.id} className="question-card">
          <h3>Q{question.questionNumber}: {question.questionText}</h3>
          <div className="options">
            {question.options && question.options.map((option) => (
              <label
                key={option.id}
                className={`option ${answers[question.id] === option.id ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option.id}
                  checked={answers[question.id] === option.id}
                  onChange={() => handleAnswerSelect(question.id, option.id)}
                />
                <span className="option-text">{option.optionText}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <div className="button-group">
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Quiz'}
        </button>
        <button className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}

