const axios = require('axios');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function debugTokenIssue() {
    console.log('=== Debugging Token Issue ===\n');

    try {
        // Test 1: Login
        console.log('1. Testing Login...');
        const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'admin@example.com',
            password: 'admin123'
        });
        
        if (loginResponse.data.success) {
            const token = loginResponse.data.data.token;
            console.log('✅ Login successful');
            console.log('Token:', token.substring(0, 50) + '...');
            console.log('Token length:', token.length);
            console.log('Full response:', JSON.stringify(loginResponse.data, null, 2));
        } else {
            console.log('❌ Login failed:', loginResponse.data.message);
            return;
        }
        console.log('');

        // Test 2: Check token in database
        console.log('2. Checking token in database...');
        const knex = require('./config/knex.config');
        const tokenRecord = await knex.knex("access_token")
            .where({ token: loginResponse.data.data.token })
            .first();
        
        if (tokenRecord) {
            console.log('✅ Token found in database');
            console.log('Token record:', tokenRecord);
        } else {
            console.log('❌ Token NOT found in database');
        }
        console.log('');

        // Test 3: Test categories API with token
        console.log('3. Testing Categories API with token...');
        const categoriesResponse = await axios.get(`${API_BASE_URL}/admins/categories`, {
            headers: {
                'Authorization': `Bearer ${loginResponse.data.data.token}`
            }
        });
        
        console.log('Categories response status:', categoriesResponse.status);
        console.log('Categories response data:', JSON.stringify(categoriesResponse.data, null, 2));
        console.log('');

        // Test 4: Test car_model API with token
        console.log('4. Testing Car Model API with token...');
        const carModelResponse = await axios.get(`${API_BASE_URL}/admins/car_model?page=1&limit=20&search=`, {
            headers: {
                'Authorization': `Bearer ${loginResponse.data.data.token}`
            }
        });
        
        console.log('Car Model response status:', carModelResponse.status);
        console.log('Car Model response data:', JSON.stringify(carModelResponse.data, null, 2));
        console.log('');

        // Test 5: Test cars API with token
        console.log('5. Testing Cars API with token...');
        const carsResponse = await axios.get(`${API_BASE_URL}/admins/car?page=1&limit=20&search=`, {
            headers: {
                'Authorization': `Bearer ${loginResponse.data.data.token}`
            }
        });
        
        console.log('Cars response status:', carsResponse.status);
        console.log('Cars response data:', JSON.stringify(carsResponse.data, null, 2));
        console.log('');

    } catch (error) {
        console.error('Test failed:', error.response ? {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data,
            headers: error.response.headers
        } : error.message);
    }
}

debugTokenIssue(); 