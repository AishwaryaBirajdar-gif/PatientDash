// src/services/api.js

import axios from 'axios';

const api = axios.create({
  // This is the URL of your backend server.
  // The `/api` part is often used as a prefix for all backend API routes.
  baseURL: 'http://localhost:5000/api', 
  
  // This header tells the backend that all data you send will be in JSON format.
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;