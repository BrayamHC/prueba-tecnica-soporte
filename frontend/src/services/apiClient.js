import axios from 'axios';

/**
 * Resolved example — centralized Axios client. All service modules must
 * consume the API through this instance, never with hardcoded URLs.
 */
const apiClient = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL,
  timeout: 8000
});

apiClient.interceptors.request.use(
  (config) => {
    const token = process.env.VUE_APP_AUTH_TOKEN;
    console.log('AUTH TOKEN:', process.env.VUE_APP_AUTH_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response && error.response.data && error.response.data.error
      ? error.response.data.error
      : 'Ocurrio un error de red inesperado.';
    return Promise.reject({ message, original: error });
  }
);


export default apiClient;
