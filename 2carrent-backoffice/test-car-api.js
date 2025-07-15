// Test script to verify car API
const axios = require('axios');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function testCarAPI() {
    try {
        console.log('=== Testing Car API ===');
        
        // Test 1: Get all cars
        console.log('\n1. Testing GET /admins/car');
        const response = await axios.get(`${API_BASE_URL}/admins/car`, {
            params: {
                page: 1,
                limit: 10
            }
        });
        
        console.log('Status:', response.status);
        console.log('Data structure:', {
            status: response.data.status,
            hasResponse: !!response.data.response,
            hasData: !!response.data.response?.data,
            dataLength: response.data.response?.data?.length || 0,
            pagination: response.data.response?.pagination
        });
        
        if (response.data.response?.data?.length > 0) {
            console.log('\nFirst car data:');
            console.log(JSON.stringify(response.data.response.data[0], null, 2));
        }
        
        // Test 2: Get specific car by ID
        if (response.data.response?.data?.length > 0) {
            const firstCarId = response.data.response.data[0].car_id;
            console.log(`\n2. Testing GET /admins/car/${firstCarId}`);
            
            const carResponse = await axios.get(`${API_BASE_URL}/admins/car/${firstCarId}`);
            console.log('Car detail status:', carResponse.status);
            console.log('Car detail data:', JSON.stringify(carResponse.data, null, 2));
        }
        
    } catch (error) {
        console.error('Error testing API:', error.response?.data || error.message);
    }
}

testCarAPI(); 