// src/services/api.ts
import axios from 'axios';
import type { Note, NoteCreate, AuthResponse, LoginForm, RegisterForm, User } from '../types';

// -----------------------------
// FastAPI backend URL
// -----------------------------
const API_BASE_URL = 'http://127.0.0.1:9000';

// -----------------------------
// Axios instance
// -----------------------------
const api = axios.create({
  baseURL: API_BASE_URL,
});

// -----------------------------
// Add token to requests
// -----------------------------
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// -----------------------------
// Handle 401 Unauthorized globally
// -----------------------------
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login'; // redirect to login page
    }
    return Promise.reject(error);
  }
);

// -----------------------------
// Auth API
// -----------------------------
export const authAPI = {
  login: (data: LoginForm): Promise<AuthResponse> =>
    api.post('/login', data).then((res) => res.data),

  register: (data: RegisterForm): Promise<User> =>
    api.post('/register', data).then((res) => res.data),

  getCurrentUser: (): Promise<User> =>
    api.get('/users/me').then((res) => res.data),
};

// -----------------------------
// Notes API
// -----------------------------
export const notesAPI = {
  getNotes: (search?: string): Promise<Note[]> =>
    api
      .get(`/notes${search ? `?search=${encodeURIComponent(search)}` : ''}`)
      .then((res) => res.data),

  createNote: (data: NoteCreate): Promise<Note> =>
    api.post('/notes', data).then((res) => res.data),

  deleteNote: (id: string): Promise<void> =>
    api.delete(`/notes/${id}`).then(() => {}),
};
