import React, { useState, useEffect } from 'react';
import { quizApi } from './api';
import QuizList from './components/QuizList';
import QuizDetail from './components/QuizDetail';
import Results from './components/Results';

export default function App() {
  const [currentPage, setCurrentPage] = useState('list'); // 'list', 'detail', 'results'
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    if (currentPage === 'list') {
      fetchQuizzes();
    }
  }, [currentPage]);

  const fetchQuizzes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await quizApi.getAllQuizzes();
      setQuizzes(data);
    } catch (err) {
      setError('Failed to load quizzes. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = async (quizId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await quizApi.getQuizById(quizId);
      setSelectedQuiz(data);
      setCurrentPage('detail');
    } catch (err) {
      setError('Failed to load quiz details.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = (result, name) => {
    setResults(result);
    setUserName(name);
    setCurrentPage('results');
  };

  const handleBackToList = () => {
    setCurrentPage('list');
    setSelectedQuiz(null);
    setResults(null);
    setUserName('');
  };

  return (
    <div className="app">
      <header>
        <h1>📝 Quiz Master</h1>
      </header>

      <div className="container">
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}

        {!loading && !error && currentPage === 'list' && (
          <QuizList quizzes={quizzes} onStartQuiz={handleStartQuiz} />
        )}

        {!loading && !error && currentPage === 'detail' && selectedQuiz && (
          <QuizDetail
            quiz={selectedQuiz}
            onSubmit={handleSubmitQuiz}
            onBack={handleBackToList}
          />
        )}

        {!loading && !error && currentPage === 'results' && results && (
          <Results
            result={results}
            userName={userName}
            quizTitle={selectedQuiz?.title}
            onBack={handleBackToList}
          />
        )}
      </div>
    </div>
  );
}

