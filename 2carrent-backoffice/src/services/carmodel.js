import axios from './axios'


export const serviceGetCarModelAll = async (options = {}) => {
    const { page, limit, search, getAll = false } = options;
    const params = getAll ? { all: true } : { page, limit, search };
    return axios.get('admins/car_model', { params });
}

export const serviceGetCarModelById = async (car_model_id) => {
    try {
        const response = await axios.get(`admins/car_model/${car_model_id}`);
        console.log("serviceGetCarModelById response", response);       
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

    if (body.image && body.image instanceof File) {
        formData.append("image", body.image);
    } else {
        console.warn("No image file to upload");
    }

    if (Array.isArray(body.imageMuti)) {
        body.imageMuti.forEach((img, idx) => {
            if (img && img instanceof File) {
                console.log("img", img);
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
    
    // Add basic fields
    formData.append("car_model_name", body.car_model_name);
    formData.append("price_per_day", body.price_per_day);
    formData.append("is_active", body.is_active);
    formData.append("category_id", body.category_id);

    // Add image if exists
    if (body.image && body.image instanceof File) {
        formData.append("image", body.image);
        console.log('Adding image to formData:', body.image.name);
    }

    // Add multiple images if exists
    if (Array.isArray(body.imageMuti)) {
        body.imageMuti.forEach((img, idx) => {
            if (img && img instanceof File) {
                formData.append("imageMuti", img);
                console.log(`Adding imageMuti[${idx}] to formData:`, img.name);
            }
        });
    }

    console.log('Sending update request for car_model_id:', car_model_id);
    console.log('FormData contents:', {
        car_model_name: body.car_model_name,
        price_per_day: body.price_per_day,
        is_active: body.is_active,
        category_id: body.category_id,
        hasImage: body.image && body.image instanceof File,
        imageMutiCount: Array.isArray(body.imageMuti) ? body.imageMuti.filter(img => img instanceof File).length : 0
    });
    
    // Debug FormData contents
    for (let [key, value] of formData.entries()) {
        console.log(`FormData entry - ${key}:`, value);
    }

    try {
        const response = await axios.patch(`admins/car_model/${car_model_id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Accept': 'application/json'
            }
        });
        console.log('Update response received:', response.data);
        return response;
    } catch (error) {
        console.log('=== Update CarModel Error Details ===');
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Data:', error.response.data);
            console.log('Headers:', error.response.headers);
        } else if (error.request) {
            console.log('Request:', error.request);
        } else {
            console.log('Error Message:', error.message);
        }
        console.log('=====================================');
        throw error;
    }
}

export const serviceDeleteCarModel = async (car_model_id) => {
    try {
        console.log('serviceDeleteCarModel called with car_model_id:', car_model_id);
        const response = await axios.delete(`admins/car_model/${car_model_id}`);
        console.log('serviceDeleteCarModel response:', response);
        return response;
    } catch (error) {
        console.error('Error deleting car model:', error);
        throw error;
    }
}

export const serviceGetCarModelByCategory = async (category_id) => {
    try {
        const response = await axios.get(`admins/car_model/category/${category_id}`);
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
        const response = await axios.post(`admins/car_model/filter`, body);
        return response;
    } catch (error) {
        console.error('Error filtering car models:', error);
        throw error;
    }
}

