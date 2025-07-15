// Test script to verify car creation API
const axios = require('axios');
const FormData = require('form-data');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function testCarCreation() {
    try {
        console.log('=== Testing Car Creation API ===');
        
        // Test 1: Get car models first
        console.log('\n1. Testing GET /admins/car_model (getAll=true)');
        const carModelResponse = await axios.get(`${API_BASE_URL}/admins/car_model`, {
            params: { all: true }
        });
        
        console.log('Car models status:', carModelResponse.status);
        console.log('Car models data:', carModelResponse.data);
        
        if (!carModelResponse.data.response?.data?.length) {
            console.error('No car models available for testing');
            return;
        }
        
        const firstCarModel = carModelResponse.data.response.data[0];
        console.log('Using car model:', firstCarModel);
        
        // Test 2: Create a test car
        console.log('\n2. Testing POST /admins/car');
        const formData = new FormData();
        formData.append('car_model_id', firstCarModel.car_model_id);
        formData.append('license_plate', 'TEST-1234');
        formData.append('vin', 'TESTVIN12345');
        formData.append('is_active', 'false');
        
        console.log('FormData contents:');
        for (let [key, value] of formData.entries()) {
            console.log(`${key}: ${value}`);
        }
        
        const createResponse = await axios.post(`${API_BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Accept': 'application/json'
            }
        });
        
        console.log('Create car status:', createResponse.status);
        console.log('Create car response:', createResponse.data);
        
        // Test 3: Get all cars to verify creation
        console.log('\n3. Testing GET /admins/car (verify creation)');
        const carsResponse = await axios.get(`${API_BASE_URL}/admins/car`, {
            params: {
                page: 1,
                limit: 10
            }
        });
        
        console.log('Cars status:', carsResponse.status);
        console.log('Total cars:', carsResponse.data.response?.data?.length);
        
        // Find our test car
        const testCar = carsResponse.data.response?.data?.find(car => 
            car.license_plate === 'TEST-1234'
        );
        
        if (testCar) {
            console.log('✅ Test car created successfully:', testCar);
        } else {
            console.log('❌ Test car not found in list');
        }
        
    } catch (error) {
        console.error('=== Error Testing Car Creation ===');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testCarCreation(); 