import axios from './axios'

export const serviceGetCarAll = async (options = {}) => {
    const { page, limit, search, getAll = false, car_model_id, is_active } = options;
    const params = getAll ? 
        { all: true } : 
        { 
            page, 
            limit, 
            search,
            ...(car_model_id !== undefined && { car_model_id }),
            ...(is_active !== undefined && { is_active })
        };
    return axios.get('/car', { params });
}

export const serviceGetCarById = async (car_id) => {
    try {
        const response = await axios.get(`/car/${car_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceCreateCar = async (body) => {
    const formData = new FormData();
    for (const key in body) {
        formData.append(key, body[key]);
    }
    try {
        const response = await axios.post(`/car`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceUpdateCar = async (body, car_id) => {
    const formData = new FormData();
    for (const key in body) {
        formData.append(key, body[key]);
    }
    try {
        const response = await axios.patch(`/car/${car_id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceDeleteCar = async (car_id) => {
    try {
        const response = await axios.delete(`/car/${car_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceGetCarByCarModel = async (car_model_id) => {
    try {
        const response = await axios.get(`/car/car_model/${car_model_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}