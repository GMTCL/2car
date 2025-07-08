import axios from './axios'

export const serviceGetCategoryAll = async () => {
    try {
        console.log('Making API call to:', `${axios.defaults.baseURL}/admins/categories`);
        const response = await axios.get(`admins/categories`);
        console.log('API response:', response);
        return response;
    } catch (error) {
        console.error('Error fetching categories:', error);
        console.error('Error response:', error.response);
        throw error;
    }
}

export const serviceGetCategoryById = async (category_id) => {
    try {
        const response = await axios.get(`admins/categories/${category_id}`);
        return response;
    } catch (error) {
        console.error('Error fetching category:', error);
        throw error;
    }
}

export const serviceCreateCategory = async (body) => {
    try {
        const formData = new FormData();
        
        // Add all fields to formData
        Object.keys(body).forEach(key => {
            if (body[key] !== null && body[key] !== undefined) {
                if (key === 'image' && body[key] instanceof File) {
                    formData.append('image', body[key]);
                } else {
                    formData.append(key, body[key]);
                }
            }
        });

        const response = await axios.post(`admins/categories`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error creating category:', error);
        throw error;
    }
}

export const serviceUpdateCategory = async (body, category_id) => {
    try {
        const formData = new FormData();
        
        // Add all fields to formData
        Object.keys(body).forEach(key => {
            if (body[key] !== null && body[key] !== undefined) {
                if (key === 'image' && body[key] instanceof File) {
                    formData.append('image', body[key]);
                } else {
                    formData.append(key, body[key]);
                }
            }
        });

        const response = await axios.patch(`admins/categories/${category_id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error updating category:', error);
        throw error;
    }
}

export const serviceDeleteCategory = async (category_id) => {
    try {
        const response = await axios.delete(`admins/categories/${category_id}`);
        return response;
    } catch (error) {
        console.error('Error deleting category:', error);
        throw error;
    }
}

