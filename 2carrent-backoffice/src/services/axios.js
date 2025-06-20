import axios from 'axios'

const api = axios.create({
    // baseURL: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7200'}/api/v1/admins`
    baseURL: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7200'}/api/v1`,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        // 'Accept'
        
    }
})

api.interceptors.request.use(async (config) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.token) {
            config.headers['Authorization'] = `Bearer ${user.token} ${window.location.pathname}`;
            // config.headers['Accept'] = window.location.pathname;
        }
        return config;
    } catch (error) {
        console.error('Error in request interceptor:', error);
        return Promise.reject(error);
    }
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            console.error('Response Error:', error.response.data);
        } else if (error.request) {
            // The request was made but no response was received
            console.error('Request Error:', error.request);
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error('Error:', error.message);
        }
        return Promise.reject(error);
    }
);

export default api;