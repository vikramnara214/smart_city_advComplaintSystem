// frontend/src/config.js
// Logic: Use VITE_API_URL if set (Production), otherwise localhost (Development)
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
