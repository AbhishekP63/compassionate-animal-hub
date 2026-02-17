import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Animals
export const getAnimals         = (filters = {}) => api.get(`/animals${Object.keys(filters).length ? '?' + new URLSearchParams(filters) : ''}`);
export const getAnimalById      = (id)            => api.get(`/animals/${id}`);
export const createAnimal       = (data)          => api.post('/animals', data);
export const updateAnimal       = (id, data)      => api.put(`/animals/${id}`, data);
export const deleteAnimal       = (id)            => api.delete(`/animals/${id}`);

// Adoptions
export const createAdoptionRequest  = (data)          => api.post('/adoptions', data);
export const getAdoptionRequests    = ()               => api.get('/adoptions');
export const getAdoptionRequestById = (id)            => api.get(`/adoptions/${id}`);
export const updateAdoptionStatus   = (id, status)    => api.put(`/adoptions/${id}/status`, { status });

// Volunteers
export const createVolunteer      = (data)          => api.post('/volunteers', data);
export const getVolunteers        = ()               => api.get('/volunteers');
export const updateVolunteerStatus= (id, status)    => api.put(`/volunteers/${id}/status`, { status });

// Auth
export const loginUser    = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);
export const getMe        = ()     => api.get('/auth/me');
export const getAllUsers   = ()     => api.get('/auth/users');

export default api;
