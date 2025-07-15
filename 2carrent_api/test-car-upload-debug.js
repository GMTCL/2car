const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const axios = require('axios');

// Test configuration
const API_BASE_URL = 'http://localhost:7200/api/v1';
const TEST_TOKEN = 'your-test-token-here'; // Replace with actual token

// Create a test image file
const createTestImage = () => {
  const testImagePath = path.join(__dirname, 'test-image.jpg');
  
  // Create a simple test image (1x1 pixel JPEG)
  const testImageBuffer = Buffer.from([
    0xFF, 0xD8, 0xFF, 0xE0, 0x00, 0x10, 0x4A, 0x46, 0x49, 0x46, 0x00, 0x01,
    0x01, 0x01, 0x00, 0x48, 0x00, 0x48, 0x00, 0x00, 0xFF, 0xDB, 0x00, 0x43,
    0x00, 0x08, 0x06, 0x06, 0x07, 0x06, 0x05, 0x08, 0x07, 0x07, 0x07, 0x09,
    0x09, 0x08, 0x0A, 0x0C, 0x14, 0x0D, 0x0C, 0x0B, 0x0B, 0x0C, 0x19, 0x12,
    0x13, 0x0F, 0x14, 0x1D, 0x1A, 0x1F, 0x1E, 0x1D, 0x1A, 0x1C, 0x1C, 0x20,
    0x24, 0x2E, 0x27, 0x20, 0x22, 0x2C, 0x23, 0x1C, 0x1C, 0x28, 0x37, 0x29,
    0x2C, 0x30, 0x31, 0x34, 0x34, 0x34, 0x1F, 0x27, 0x39, 0x3D, 0x38, 0x32,
    0x3C, 0x2E, 0x33, 0x34, 0x32, 0xFF, 0xC0, 0x00, 0x11, 0x08, 0x00, 0x01,
    0x00, 0x01, 0x01, 0x01, 0x11, 0x00, 0x02, 0x11, 0x01, 0x03, 0x11, 0x01,
    0xFF, 0xC4, 0x00, 0x14, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0xFF, 0xC4,
    0x00, 0x14, 0x10, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xFF, 0xDA, 0x00, 0x0C,
    0x03, 0x01, 0x00, 0x02, 0x11, 0x03, 0x11, 0x00, 0x3F, 0x00, 0x8A, 0x00,
    0x00, 0xFF, 0xD9
  ]);
  
  fs.writeFileSync(testImagePath, testImageBuffer);
  return testImagePath;
};

// Test car creation with images
const testCarCreation = async () => {
  try {
    console.log('=== TESTING CAR CREATION WITH IMAGES ===');
    
    // Create test image
    const testImagePath = createTestImage();
    console.log('Created test image:', testImagePath);
    
    // Create FormData
    const formData = new FormData();
    
    // Add car data
    formData.append('car_model_id', '1'); // Assuming car_model_id 1 exists
    formData.append('license_plate', 'TEST123');
    formData.append('vin', 'TESTVIN123456');
    formData.append('is_active', 'true');
    
    // Add images
    formData.append('images[]', fs.createReadStream(testImagePath));
    formData.append('images[]', fs.createReadStream(testImagePath)); // Add second image
    
    console.log('FormData created with images');
    
    // Make request
    const response = await axios.post(`${API_BASE_URL}/admins/car`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${TEST_TOKEN}`
      },
      timeout: 30000
    });
    
    console.log('=== RESPONSE ===');
    console.log('Status:', response.status);
    console.log('Data:', response.data);
    
    // Clean up test file
    fs.unlinkSync(testImagePath);
    
    return response.data;
  } catch (error) {
    console.error('=== ERROR ===');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      console.error('Headers:', error.response.headers);
    } else if (error.request) {
      console.error('Request error:', error.request);
    } else {
      console.error('Error:', error.message);
    }
    throw error;
  }
};

// Test file upload middleware
const testFileUploadMiddleware = async () => {
  try {
    console.log('=== TESTING FILE UPLOAD MIDDLEWARE ===');
    
    const testImagePath = createTestImage();
    const formData = new FormData();
    formData.append('test', fs.createReadStream(testImagePath));
    
    const response = await axios.post(`${API_BASE_URL}/admins/car/test`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${TEST_TOKEN}`
      }
    });
    
    console.log('Middleware test response:', response.data);
    
    // Clean up
    fs.unlinkSync(testImagePath);
    
  } catch (error) {
    console.error('Middleware test error:', error.response?.data || error.message);
  }
};

// Test database connection
const testDatabaseConnection = async () => {
  try {
    console.log('=== TESTING DATABASE CONNECTION ===');
    
    const response = await axios.get(`${API_BASE_URL}/admins/car/test`, {
      headers: {
        'Authorization': `Bearer ${TEST_TOKEN}`
      }
    });
    
    console.log('Database test response:', response.data);
    
  } catch (error) {
    console.error('Database test error:', error.response?.data || error.message);
  }
};

// Main test function
const runTests = async () => {
  console.log('Starting car upload tests...\n');
  
  try {
    // Test 1: Database connection
    await testDatabaseConnection();
    console.log('\n');
    
    // Test 2: File upload middleware
    await testFileUploadMiddleware();
    console.log('\n');
    
    // Test 3: Car creation with images
    await testCarCreation();
    console.log('\n');
    
    console.log('All tests completed!');
    
  } catch (error) {
    console.error('Test suite failed:', error.message);
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = {
  testCarCreation,
  testFileUploadMiddleware,
  testDatabaseConnection
}; 