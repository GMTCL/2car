const axios = require('axios');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function testCategoriesAndCar() {
    console.log('Testing Categories and Car Model APIs...\n');

    let authToken = null;

    try {
        // Test 1: Login
        console.log('1. Testing Login...');
        const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'admin@example.com',
            password: 'admin123'
        });
        
        if (loginResponse.data.success) {
            authToken = loginResponse.data.data.token;
            console.log('✅ Login successful');
            console.log('Token:', authToken.substring(0, 50) + '...');
        } else {
            console.log('❌ Login failed:', loginResponse.data.message);
            return;
        }
        console.log('');

        // Test 2: Access categories
        console.log('2. Testing Categories API...');
        const categoriesResponse = await axios.get(`${API_BASE_URL}/admins/categories`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (categoriesResponse.data.status) {
            console.log('✅ Categories API accessible');
            console.log('Categories count:', categoriesResponse.data.data.length);
        } else {
            console.log('❌ Categories API failed:', categoriesResponse.data.msg);
        }
        console.log('');

        // Test 3: Access car_model
        console.log('3. Testing Car Model API...');
        const carModelResponse = await axios.get(`${API_BASE_URL}/admins/car_model?page=1&limit=20&search=`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (carModelResponse.data.status) {
            console.log('✅ Car Model API accessible');
            console.log('Car models count:', carModelResponse.data.response.length);
        } else {
            console.log('❌ Car Model API failed:', carModelResponse.data.msg);
        }
        console.log('');

        // Test 4: Access cars
        console.log('4. Testing Cars API...');
        const carsResponse = await axios.get(`${API_BASE_URL}/admins/car`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (carsResponse.data.status) {
            console.log('✅ Cars API accessible');
            console.log('Cars count:', carsResponse.data.response.length);
        } else {
            console.log('❌ Cars API failed:', carsResponse.data.msg);
        }
        console.log('');

    } catch (error) {
        console.error('Test failed:', error.response ? {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data
        } : error.message);
    }
}

testCategoriesAndCar(); 