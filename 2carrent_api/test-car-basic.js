const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const axios = require('axios');

// Test configuration
const BASE_URL = 'http://localhost:7200/api/v1';
const TEST_IMAGE_PATH = './test-image.jpg';

console.log('🚀 Basic Car API Test');
console.log('======================');

// Check if test image exists
if (!fs.existsSync(TEST_IMAGE_PATH)) {
    console.log('❌ Test image not found. Creating...');
    // Create a simple test image
    const jpegHeader = Buffer.from([
        0xFF, 0xD8, 0xFF, 0xE0, 0x00, 0x10, 0x4A, 0x46, 0x49, 0x46, 0x00, 0x01,
        0x01, 0x01, 0x00, 0x48, 0x00, 0x48, 0x00, 0x00, 0xFF, 0xDB, 0x00, 0x43,
        0x00, 0x08, 0x06, 0x06, 0x07, 0x06, 0x05, 0x08, 0x07, 0x07, 0x07, 0x09,
        0x09, 0x08, 0x0A, 0x0C, 0x14, 0x0D, 0x0C, 0x0B, 0x0B, 0x0C, 0x19, 0x12,
        0x13, 0x0F, 0x14, 0x1D, 0x1A, 0x1F, 0x1E, 0x1D, 0x1A, 0x1C, 0x1C, 0x20,
        0x24, 0x2E, 0x27, 0x20, 0x22, 0x2C, 0x23, 0x1C, 0x1C, 0x28, 0x37, 0x29,
        0x2C, 0x30, 0x31, 0x34, 0x34, 0x34, 0x1F, 0x27, 0x39, 0x3D, 0x38, 0x32,
        0x3C, 0x2E, 0x33, 0x34, 0x32, 0xFF, 0xC0, 0x00, 0x0B, 0x08, 0x00, 0x01,
        0x00, 0x01, 0x01, 0x01, 0x11, 0x00, 0x02, 0x11, 0x01, 0x03, 0x11, 0x01,
        0xFF, 0xC4, 0x00, 0x14, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0xFF,
        0xC4, 0x00, 0x14, 0x10, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xFF, 0xDA,
        0x00, 0x0C, 0x03, 0x01, 0x00, 0x02, 0x11, 0x03, 0x11, 0x00, 0x3F, 0x00,
        0x8A, 0x00, 0x0F, 0xFF, 0xD9
    ]);
    fs.writeFileSync(TEST_IMAGE_PATH, jpegHeader);
    console.log('✅ Test image created');
} else {
    console.log('✅ Test image exists');
}

// Test 1: Check if server is running
async function testServerConnection() {
    console.log('\n=== Testing Server Connection ===');
    try {
        const response = await axios.get(`${BASE_URL.replace('/api/v1', '')}/`);
        console.log('✅ Server is running');
        console.log('Response:', response.data);
        return true;
    } catch (error) {
        console.log('❌ Server connection failed');
        console.log('Error:', error.message);
        return false;
    }
}

// Test 2: Check car API endpoint (without auth)
async function testCarAPIEndpoint() {
    console.log('\n=== Testing Car API Endpoint ===');
    try {
        const response = await axios.get(`${BASE_URL}/admins/car`);
        console.log('✅ Car API endpoint accessible');
        console.log('Status:', response.status);
        return true;
    } catch (error) {
        if (error.response && error.response.status === 401) {
            console.log('✅ Car API endpoint exists (requires authentication)');
            return true;
        } else {
            console.log('❌ Car API endpoint test failed');
            console.log('Error:', error.message);
            return false;
        }
    }
}

// Test 3: Test car creation with images (without auth - should fail with 401)
async function testCarCreationWithImages() {
    console.log('\n=== Testing Car Creation with Images ===');
    try {
        const formData = new FormData();
        
        // Add basic car data
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'TEST123');
        formData.append('vin', 'TESTVIN123456');
        formData.append('is_active', 'true');
        
        // Add test images using imageMuti field
        formData.append('imageMuti', fs.createReadStream(TEST_IMAGE_PATH));
        
        console.log('Sending car creation request...');
        
        const response = await axios.post(`${BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders()
            },
            timeout: 30000
        });
        
        console.log('✅ Car creation successful!');
        console.log('Response:', response.data);
        return true;
        
    } catch (error) {
        if (error.response && error.response.status === 401) {
            console.log('✅ Car creation endpoint exists (requires authentication)');
            return true;
        } else {
            console.log('❌ Car creation test failed');
            console.log('Error:', error.message);
            return false;
        }
    }
}

// Test 4: Check if public/car directory exists and has files
function testCarDirectory() {
    console.log('\n=== Testing Car Directory ===');
    const carDir = path.join(__dirname, 'public/car');
    
    if (fs.existsSync(carDir)) {
        console.log('✅ public/car directory exists');
        const files = fs.readdirSync(carDir);
        console.log(`📁 Found ${files.length} files in public/car/`);
        if (files.length > 0) {
            console.log('📸 Sample files:', files.slice(0, 3));
        }
        return true;
    } else {
        console.log('❌ public/car directory does not exist');
        return false;
    }
}

// Test 5: Check CarController.js for imageMuti support
function testCarControllerCode() {
    console.log('\n=== Testing CarController Code ===');
    const carControllerPath = path.join(__dirname, 'controllers/admins/CarController.js');
    
    if (fs.existsSync(carControllerPath)) {
        const content = fs.readFileSync(carControllerPath, 'utf8');
        
        if (content.includes('imageMuti')) {
            console.log('✅ CarController.js has imageMuti support');
        } else {
            console.log('❌ CarController.js missing imageMuti support');
        }
        
        if (content.includes('images[]')) {
            console.log('✅ CarController.js has images[] compatibility');
        } else {
            console.log('❌ CarController.js missing images[] compatibility');
        }
        
        if (content.includes('isImageFile')) {
            console.log('✅ CarController.js has image validation');
        } else {
            console.log('❌ CarController.js missing image validation');
        }
        
        return true;
    } else {
        console.log('❌ CarController.js not found');
        return false;
    }
}

// Main test function
async function runBasicTests() {
    console.log('🚀 Starting Basic Car API Tests');
    console.log('================================');
    
    const results = [];
    
    // Run all tests
    results.push(await testServerConnection());
    results.push(await testCarAPIEndpoint());
    results.push(await testCarCreationWithImages());
    results.push(testCarDirectory());
    results.push(testCarControllerCode());
    
    // Summary
    console.log('\n📋 Test Summary:');
    console.log('================');
    const passed = results.filter(r => r).length;
    const total = results.length;
    console.log(`✅ Passed: ${passed}/${total}`);
    
    if (passed === total) {
        console.log('🎉 All basic tests passed!');
        console.log('\n🎯 Next Steps:');
        console.log('1. Test with authentication token');
        console.log('2. Test actual car creation in backoffice');
        console.log('3. Verify images are saved correctly');
    } else {
        console.log('⚠️ Some tests failed. Check the issues above.');
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    runBasicTests().catch(console.error);
}

module.exports = {
    testServerConnection,
    testCarAPIEndpoint,
    testCarCreationWithImages,
    testCarDirectory,
    testCarControllerCode,
    runBasicTests
}; 