const API_BASE_URL = 'http://localhost:8090/api';

export const quizApi = {
  getAllQuizzes: async () => {
    const response = await fetch(`${API_BASE_URL}/quizzes`);
    if (!response.ok) throw new Error('Failed to fetch quizzes');
    return response.json();
  },

  getQuizById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/quizzes/${id}`);
    if (!response.ok) throw new Error('Failed to fetch quiz');
    return response.json();
  },

  submitAnswers: async (userName, quizId, answers) => {
    const response = await fetch(`${API_BASE_URL}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userName,
        quizId,
        answers
      })
    });
    if (!response.ok) throw new Error('Failed to submit answers');
    return response.json();
  }
};

