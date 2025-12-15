import axios from 'axios';

/**
 * Cliente Axios configurado para comunicación con JSON Server
 * Base URL: http://localhost:3000
 */
const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // 5 segundos timeout
});

// Interceptor de request - para logging y debug
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 [API Request] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ [API Request Error]', error);
    return Promise.reject(error);
  }
);

// Interceptor de response - para manejo de errores centralizado
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ [API Response] ${response.config.url} - Status: ${response.status}`);
    return response;
  },
  (error) => {
    if (error.response) {
      // El servidor respondió con un status code fuera del rango 2xx
      console.error(`❌ [API Error] ${error.response.status}: ${error.response.statusText}`);
      console.error('Response data:', error.response.data);
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      console.error('❌ [Network Error] No response received from server');
      console.error('Posible causa: JSON Server no está corriendo en el puerto 3000');
    } else {
      // Algo pasó al configurar la petición
      console.error('❌ [Request Error]', error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
