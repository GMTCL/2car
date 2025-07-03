import axios from './axios';

// Get admin profile
export const serviceGetProfile = async () => {
    try {
        const response = await axios.get('/profile');
        return response;
    } catch (error) {
        console.error('Error fetching profile:', error);
        throw error;
    }
};

// Update admin profile
export const serviceUpdateProfile = async (data) => {
    try {
        // Create FormData if there's a file
        let formData = new FormData();
        
        // Add all form fields to FormData
        Object.keys(data).forEach(key => {
            if (data[key] !== undefined) {
                formData.append(key, data[key]);
            }
        });

        const response = await axios.put('/profile', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error updating profile:', error);
        throw error;
    }
}; 