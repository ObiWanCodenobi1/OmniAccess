import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const adaptContent = async (text, profile) => {
  const response = await api.post('/adapt', { text, profile });
  return response.data;
};

export const chatWithTutor = async (message, context, profile, history) => {
  const response = await api.post('/chat', { message, context, profile, history });
  return response.data;
};

export default api;
