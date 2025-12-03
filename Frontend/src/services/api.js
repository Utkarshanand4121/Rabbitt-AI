import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const extractCRMData = async (summary) => {
  try {
    const response = await api.post('/api/extract', { summary });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 'Failed to extract CRM data'
    );
  }
};

export const syncToCRM = async (data) => {
  try {
    const response = await api.post('/api/crm/sync', data);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 'Failed to sync data to CRM'
    );
  }
};

export default api;