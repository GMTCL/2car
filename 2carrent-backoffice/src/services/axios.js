import axios from 'axios'

const api = axios.create({
    baseURL: `${process.env.API_URL}/api/v1/admins`,
    timeout: 30000,
})

api.interceptors.request.use(async (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.token) {
        config.headers['Authorization'] = `Bearer ${user.token}`;
    }
    return config;
});

export default api;