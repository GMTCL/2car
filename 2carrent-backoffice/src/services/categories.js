import axios from './axios'

export const serviceGetCategoryAll = async () => {
    try {
        const response = await axios.get(`/categories`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceGetCategoryById = async (category_id) => {
    try {
        const response = await axios.get(`/categories/${category_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceCreateCategory = async (body) => {
    const formData = new FormData();
    for (const key in body) {
        formData.append(key, body[key]);
    }
    try {
        const response = await axios.post(`/categories`, formData, {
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

export const serviceUpdateCategory = async (body, category_id) => {
    const formData = new FormData();
    for (const key in body) {
        formData.append(key, body[key]);
    }
    try {
        const response = await axios.patch(`/categories/${category_id}`, formData, {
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

export const serviceDeleteCategory = async (category_id) => {
    try {
        const response = await axios.delete(`/categories/${category_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

