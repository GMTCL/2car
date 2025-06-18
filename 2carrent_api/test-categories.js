const axios = require('axios');

const API_BASE_URL = 'http://localhost:7200/api/v1/admins';

// Test function to check if the API is accessible
async function testCategoriesAPI() {
    try {
        console.log('Testing Categories API...');
        
        // Test GET all categories (should work without auth for now)
        console.log('\n1. Testing GET /categories');
        const getAllResponse = await axios.get(`${API_BASE_URL}/categories`);
        console.log('GET /categories response:', getAllResponse.status, getAllResponse.data);
        
        if (getAllResponse.data.data && getAllResponse.data.data.length > 0) {
            const firstCategory = getAllResponse.data.data[0];
            console.log('First category:', firstCategory);
            
            // Test GET category by ID
            console.log('\n2. Testing GET /categories/:id');
            const getByIdResponse = await axios.get(`${API_BASE_URL}/categories/${firstCategory.category_id}`);
            console.log('GET /categories/:id response:', getByIdResponse.status, getByIdResponse.data);
        }
        
    } catch (error) {
        console.error('API Test Error:', {
            message: error.message,
            status: error.response?.status,
            data: error.response?.data
        });
    }
}

// Run the test
testCategoriesAPI(); 