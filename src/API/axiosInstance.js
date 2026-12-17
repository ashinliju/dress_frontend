
import axios from 'axios';

export const API_BASE_URL = (
    import.meta.env.VITE_API_URL ||
    'https://dress-backend-3-3aqd.onrender.com'
).replace(/\/+$/, '');

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000
});

// Request interceptor
axiosInstance.interceptors.request.use(
    function (config) {
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);

// Response interceptor
axiosInstance.interceptors.response.use(
    function (response) {
        console.log('API response received...');
        return response;
    },
    function (error) {
        if (error.response) {
            const status = error.response.status;

            console.log('Status:', status);
            console.log('Server Response:', error.response.data);

            if (status === 401) {
                console.log('Unauthorized error');
            } else if (status === 404) {
                console.log('API not found');
            } else if (status === 500) {
                console.log('Something went wrong on server');
            }
        } else if (error.request) {
            console.log('No response from the server');
        } else {
            console.log('Error:', error.message);
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
