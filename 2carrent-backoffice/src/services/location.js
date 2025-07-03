import axios from './axios';

// Get all locations
export const serviceGetLocationAll = async (options = {}) => {
    const { page, limit, search, getAll = false } = options;
    const params = getAll ? { all: true } : { page, limit, search };
    return axios.get('/location', { params });
};

// Get location by ID
export const serviceGetLocationById = async (location_id) => {
    try {
        const response = await axios.get(`/location/${location_id}`);
        return response;
    } catch (error) {
        console.error('Error getting location:', error);
        throw error;
    }
};

// Create new location
export const serviceCreateLocation = async (body) => {
    try {
        const response = await axios.post('/location', body);
        return response;
    } catch (error) {
        console.error('Error creating location:', error);
        throw error;
    }
};

// Update location
export const serviceUpdateLocation = async (location_id, body) => {
    try {
        const response = await axios.put(`/location/${location_id}`, {
            location_name: body.location_name,
            is_active: body.is_active
        });
        return response;
    } catch (error) {
        console.error('Error updating location:', error);
        throw error;
    }
};

// Delete location
export const serviceDeleteLocation = async (location_id) => {
    try {
        const response = await axios.delete(`/location/${location_id}`);
        return response;
    } catch (error) {
        console.error('Error deleting location:', error);
        throw error;
    }
}; 