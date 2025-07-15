// Test script to verify authentication token is working
const axios = require('axios');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function testAuthToken() {
    try {
        console.log('=== Testing Authentication Token ===');
        
        // Test 1: Login to get a token
        console.log('\n1. Testing login to get token');
        const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'admin@2carrent.com',
            password: 'admin123'
        });
        
        console.log('Login status:', loginResponse.status);
        console.log('Login response:', loginResponse.data);
        
        if (!loginResponse.data.success) {
            console.error('Login failed');
            return;
        }
        
        const token = loginResponse.data.data.token;
        console.log('Token received:', token.substring(0, 20) + '...');
        
        // Test 2: Test car API with token
        console.log('\n2. Testing car API with token');
        const carResponse = await axios.get(`${API_BASE_URL}/admins/car`, {
            params: {
                page: 1,
                limit: 5
            },
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('Car API status:', carResponse.status);
        console.log('Car API response:', carResponse.data);
        
        // Test 3: Test car creation with token
        console.log('\n3. Testing car creation with token');
        const FormData = require('form-data');
        const formData = new FormData();
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'TEST-AUTH-123');
        formData.append('vin', 'TESTVIN12345');
        formData.append('is_active', 'false');
        
        const createResponse = await axios.post(`${API_BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        
        console.log('Create car status:', createResponse.status);
        console.log('Create car response:', createResponse.data);
        
        // Test 4: Test without token (should fail)
        console.log('\n4. Testing car API without token (should fail)');
        try {
            const noTokenResponse = await axios.get(`${API_BASE_URL}/admins/car`, {
                params: {
                    page: 1,
                    limit: 5
                }
            });
            console.log('❌ This should have failed but succeeded:', noTokenResponse.status);
        } catch (error) {
            console.log('✅ Correctly failed without token:', error.response?.status);
            console.log('Error message:', error.response?.data?.msg);
        }
        
        console.log('\n✅ Authentication test completed!');
        
    } catch (error) {
        console.error('=== Authentication Test Error ===');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testAuthToken(); 