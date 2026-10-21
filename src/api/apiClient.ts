import axios from 'axios';
import localStorageService from '../util/storageService';
const apiClient = axios.create({
  baseURL: 'https://api-spring-init.janrent.com/api', // Replace with your API base URL
  headers: {
    'Content-Type': 'application/json',
  },
});
// api/user
apiClient.interceptors.request.use(
  (config) => {
    // Get access token from localStorage
    const token = localStorageService.get("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;