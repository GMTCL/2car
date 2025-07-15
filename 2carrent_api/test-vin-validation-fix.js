const axios = require('axios');
const FormData = require('form-data');

const API_BASE_URL = 'http://localhost:7200/api/v1';

// Test data
const testCarData = {
  car_model_id: 1,
  license_plate: 'ABC1234',
  vin: '-', // This should now be accepted
  is_active: 'true'
};

async function testVinValidation() {
  try {
    console.log('=== Testing VIN Validation Fix ===');
    console.log('Test data:', testCarData);
    
    // Create FormData
    const formData = new FormData();
    formData.append('car_model_id', testCarData.car_model_id);
    formData.append('license_plate', testCarData.license_plate);
    formData.append('vin', testCarData.vin);
    formData.append('is_active', testCarData.is_active);
    
    console.log('Sending request to create car...');
    
    const response = await axios.post(`${API_BASE_URL}/admins/car`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
      },
      timeout: 10000
    });
    
    console.log('✅ SUCCESS: Car created successfully');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.log('❌ ERROR: Test failed');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error message:', error.response.data);
    } else {
      console.log('Error:', error.message);
    }
  }
}

async function testUpdateWithVin() {
  try {
    console.log('\n=== Testing Car Update with VIN ===');
    
    // Create FormData for update
    const formData = new FormData();
    formData.append('car_model_id', testCarData.car_model_id);
    formData.append('license_plate', testCarData.license_plate);
    formData.append('vin', testCarData.vin);
    formData.append('is_active', testCarData.is_active);
    formData.append('keep_existing_images', 'true');
    
    console.log('Sending PATCH request to update car...');
    
    const response = await axios.patch(`${API_BASE_URL}/admins/car/252`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
      },
      timeout: 10000
    });
    
    console.log('✅ SUCCESS: Car updated successfully');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.log('❌ ERROR: Update test failed');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error message:', error.response.data);
    } else {
      console.log('Error:', error.message);
    }
  }
}

// Run tests
async function runTests() {
  console.log('🚀 Starting VIN validation tests...\n');
  
  await testVinValidation();
  await testUpdateWithVin();
  
  console.log('\n🏁 Tests completed');
}

runTests().catch(console.error); 