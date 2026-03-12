import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api'
});

export const searchResult = (rollNumber, semester) => api.post('/results/search', { rollNumber, semester });
export const getHistory = (rollNumber) => api.get(`/results/${rollNumber}`);
export const addResult = (data) => api.post('/admin/add-result', data);

export default api;
