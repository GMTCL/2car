const axios = require('axios');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function testAuthSystem() {
    console.log('Testing Authentication System with access_token table...\n');

    let authToken = null;

    try {
        // Test 1: Login
        console.log('1. Testing Login...');
        const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'admin@example.com',
            password: 'admin123'
        });
        
        if (loginResponse.data.status) {
            authToken = loginResponse.data.data.token;
            console.log('✅ Login successful');
            console.log('Token:', authToken.substring(0, 50) + '...');
        } else {
            console.log('❌ Login failed:', loginResponse.data.msg);
            return;
        }
        console.log('');

        // Test 2: Access protected endpoint (categories)
        console.log('2. Testing Protected Endpoint (Categories)...');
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

        // Test 3: Access without token (should fail)
        console.log('3. Testing Access Without Token (should fail)...');
        try {
            await axios.get(`${API_BASE_URL}/admins/categories`);
            console.log('❌ Should have failed without token');
        } catch (error) {
            if (error.response && error.response.status === 401) {
                console.log('✅ Correctly rejected without token');
            } else {
                console.log('❌ Unexpected error:', error.response?.status);
            }
        }
        console.log('');

        // Test 4: Logout
        console.log('4. Testing Logout...');
        const logoutResponse = await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (logoutResponse.data.status) {
            console.log('✅ Logout successful');
        } else {
            console.log('❌ Logout failed:', logoutResponse.data.msg);
        }
        console.log('');

        // Test 5: Try to access with logged out token (should fail)
        console.log('5. Testing Access After Logout (should fail)...');
        try {
            await axios.get(`${API_BASE_URL}/admins/categories`, {
                headers: {
                    'Authorization': `Bearer ${authToken}`
                }
            });
            console.log('❌ Should have failed with logged out token');
        } catch (error) {
            if (error.response && error.response.status === 401) {
                console.log('✅ Correctly rejected logged out token');
            } else {
                console.log('❌ Unexpected error:', error.response?.status);
            }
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

testAuthSystem(); 