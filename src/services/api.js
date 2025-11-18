import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Biases API
export const biasesAPI = {
  getAll: () => api.get('/biases'),
  getById: (id) => api.get(`/biases/${id}`),
  create: (data) => api.post('/biases', data),
};

// Users API
export const usersAPI = {
  register: (data) => api.post('/users/register', data),
  login: (data) => api.post('/users/login', data),
};

// Quiz API
export const quizAPI = {
  submit: (data) => api.post('/quiz', data),
};

export default api;
