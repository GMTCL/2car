import axios from 'axios'

const api = axios.create({
    baseURL: `${process.env.API_URL}/api/v1/admins`,
    timeout: 5000,
})

api.interceptors.request.use(async (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers['x-access-token'] = localStorage.getItem('token');
    return config;
});

export default api;