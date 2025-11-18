const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  },

  // Auth
  login: (credentials) => api.request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  register: (userData) => api.request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // Skills
  getSkills: () => api.request('/skills'),
  createSkill: (data) => api.request('/skills', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  updateSkill: (id, data) => api.request(`/skills/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  deleteSkill: (id) => api.request(`/skills/${id}`, { method: 'DELETE' }),

  // Questions
  getQuestions: (skillId) => api.request(`/questions${skillId ? `?skillId=${skillId}` : ''}`),
  createQuestion: (data) => api.request('/questions', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  updateQuestion: (id, data) => api.request(`/questions/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  deleteQuestion: (id) => api.request(`/questions/${id}`, { method: 'DELETE' }),

  // Quiz
  startQuiz: (skillId) => api.request('/quiz/start', {
    method: 'POST',
    body: JSON.stringify({ skillId }),
  }),
  submitAnswer: (attemptId, data) => api.request(`/quiz/attempts/${attemptId}/answer`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  completeQuiz: (attemptId) => api.request(`/quiz/attempts/${attemptId}/complete`, {
    method: 'POST',
  }),

  // Reports
  getUserPerformance: () => api.request('/reports/user-performance'),
  getSkillGaps: () => api.request('/reports/skill-gaps'),
  getAllUsersPerformance: () => api.request('/reports/all-users'),
  getUsers: () => api.request('/users'),
};