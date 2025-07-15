// Test script to verify file upload functionality
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function testFileUpload() {
    try {
        console.log('=== Testing File Upload ===');
        
        // Create a test image file
        const testImagePath = path.join(__dirname, 'test-image.jpg');
        const testImageContent = Buffer.from('fake image data');
        fs.writeFileSync(testImagePath, testImageContent);
        
        console.log('Created test image file:', testImagePath);
        
        // Test 1: Test file upload endpoint
        console.log('\n1. Testing file upload to car creation');
        
        const formData = new FormData();
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'TEST-UPLOAD-123');
        formData.append('vin', 'TESTVIN12345');
        formData.append('is_active', 'false');
        
        // Add test image
        const imageStream = fs.createReadStream(testImagePath);
        formData.append('images[]', imageStream, {
            filename: 'test-image.jpg',
            contentType: 'image/jpeg'
        });
        
        console.log('FormData contents:');
        for (let [key, value] of formData.entries()) {
            console.log(`${key}: ${value}`);
        }
        
        const response = await axios.post(`${API_BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Accept': 'application/json'
            }
        });
        
        console.log('Upload response status:', response.status);
        console.log('Upload response data:', response.data);
        
        // Clean up test file
        fs.unlinkSync(testImagePath);
        console.log('Cleaned up test file');
        
    } catch (error) {
        console.error('=== File Upload Test Error ===');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
            console.error('Headers:', error.response.headers);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testFileUpload(); 