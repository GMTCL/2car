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
    return axios.get('admins/car', { params });
}

export const serviceGetCarById = async (car_id) => {
    try {
        const response = await axios.get(`admins/car/${car_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceCreateCar = async (formData) => {
    try {
        // console.log('=== Form Data Details ===');
        // for (let pair of formData.entries()) {
        //     console.log(`${pair[0]}: ${pair[1]} (${typeof pair[1]})`);
        // }
        // console.log('=======================');

        const response = await axios.post(`admins/car`, formData, {
            headers: {
                // 'Content-Type': 'multipart/form-data',
                'Accept': 'application/json'
            }
        });

        // console.log('=== Response Data ===');
        // console.log(response.data);
        // console.log('====================');

        return response;
    } catch (error) {
        console.log('=== Error Details ===');
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Data:', error.response.data);
            console.log('Headers:', error.response.headers);
        } else if (error.request) {
            console.log('Request:', error.request);
        } else {
            console.log('Error Message:', error.message);
        }
        console.log('====================');
        throw error;
    }
}

export const serviceUpdateCar = async (formData, car_id) => {
    try {
        console.log('=== Update Car FormData Details ===');
        for (let pair of formData.entries()) {
            console.log(`${pair[0]}: ${pair[1]} (${typeof pair[1]})`);
        }
        console.log('=======================');

        const response = await axios.patch(`admins/car/${car_id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Accept': 'application/json'
            },
        });
        return response;
    } catch (error) {
        console.log('=== Update Error Details ===');
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Data:', error.response.data);
            console.log('Headers:', error.response.headers);
        } else if (error.request) {
            console.log('Request:', error.request);
        } else {
            console.log('Error Message:', error.message);
        }
        console.log('====================');
        throw error;
    }
}

export const serviceDeleteCar = async (car_id) => {
    try {
        const response = await axios.delete(`admins/car/${car_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceGetCarByCarModel = async (car_model_id) => {
    try {
        const response = await axios.get(`admins/car/car_model/${car_model_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}