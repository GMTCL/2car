const axios = require('axios');

const BASE_URL = 'http://localhost:7200/api/v1';

async function testLocalhostAuth() {
    try {
        console.log('🔍 Testing localhost authentication...');
        
        // 1. Login
        console.log('\n1. Attempting login...');
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
            email: 'admin11@gmail.com',
            password: 'your_password_here' // แทนที่ด้วย password จริง
        });
        
        console.log('✅ Login successful');
        console.log('Token:', loginResponse.data.token);
        
        // 2. Test car API
        console.log('\n2. Testing car API...');
        const carResponse = await axios.get(`${BASE_URL}/admins/car`, {
            headers: {
                'Authorization': `Bearer ${loginResponse.data.token}`
            }
        });
        
        console.log('✅ Car API successful');
        console.log('Response:', carResponse.data);
        
        // 3. Test car test endpoint
        console.log('\n3. Testing car test endpoint...');
        const testResponse = await axios.get(`${BASE_URL}/admins/car/test`, {
            headers: {
                'Authorization': `Bearer ${loginResponse.data.token}`
            }
        });
        
        console.log('✅ Car test endpoint successful');
        console.log('Response:', testResponse.data);
        
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

// Run test
testLocalhostAuth(); 