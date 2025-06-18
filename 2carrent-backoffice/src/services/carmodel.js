import axios from './axios'


export const serviceGetCarModelAll = async (options = {}) => {
    const { page, limit, search, getAll = false } = options;
    const params = getAll ? { all: true } : { page, limit, search };
    return axios.get('admins/car_model', { params });
}

export const serviceGetCarModelById = async (car_model_id) => {
    try {
        const response = await axios.get(`admins/car_model/${car_model_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceCreateCarModel = async (body) => {
    const formData = new FormData();
    formData.append("car_model_name", body.car_model_name);
    formData.append("price_per_day", body.price_per_day);
    formData.append("is_active", body.is_active);
    formData.append("category_id", body.category_id);

    if (body.image && body.image) {
        formData.append("image", body.image);
    } else {
        console.warn("No image file to upload");
    }

    if (Array.isArray(body.imageMuti)) {
        body.imageMuti.forEach((img, idx) => {
            if (img) {
                // key ต้องเหมือนกันใน backend เช่น "imageMuti" หรือ "imageMuti[]" ขึ้นกับรับใน backend
                formData.append("imageMuti", img);
            }
        });
    } else {
        console.warn("No imageMuti files to upload");
    }
    try {
        const response = await axios.post(`admins/car_model`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error creating car model:', error);
        throw error;
    }
}

export const serviceUpdateCarModel = async (body, car_model_id) => {
    const formData = new FormData();
    for (const key in body) {
        formData.append(key, body[key]);
    }
    try {
        const response = await axios.patch(`admins/car_model/${car_model_id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error updating car model:', error);
        throw error;
    }
}

export const serviceDeleteCarModel = async (car_model_id) => {
    try {
        console.log('serviceDeleteCarModel called with car_model_id:', car_model_id);
        const response = await axios.delete(`/car_model/${car_model_id}`);
        console.log('serviceDeleteCarModel response:', response);
        return response;
    } catch (error) {
        console.error('Error deleting car model:', error);
        throw error;
    }
}

export const serviceGetCarModelByCategory = async (category_id) => {
    try {
        const response = await axios.get(`/admins/car_model/category/${category_id}`);
        if (response.data && response.data.status === false) {
            throw new Error(response.data.msg || 'Failed to get car models');
        }
        return response;
    } catch (error) {
        console.error('Error getting car models by category:', error);
        throw error;
    }
}


export const serviceFilterCarModel = async (body) => {
    try {
        const response = await axios.post(`/car_model/filter`, body);
        return response;
    } catch (error) {
        console.error('Error filtering car models:', error);
        throw error;
    }
}

