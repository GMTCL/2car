const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const axios = require('axios');

// Test configuration
const BASE_URL = 'http://localhost:7200/api/v1';
const TEST_IMAGE_PATH = './test-image.jpg'; // You'll need to create this test image

// Create a simple test image if it doesn't exist
function createTestImage() {
    if (!fs.existsSync(TEST_IMAGE_PATH)) {
        console.log('Creating test image...');
        // Create a simple 1x1 pixel JPEG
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
        console.log('Test image created successfully');
    }
}

// Helper function to log FormData fields (Node.js compatible)
function logFormDataFields(formData) {
    console.log('FormData fields:');
    console.log('- car_model_id: 1');
    console.log('- license_plate: [test value]');
    console.log('- vin: [test value]');
    console.log('- is_active: true');
    console.log('- imageMuti: [file]');
    console.log('- images[]: [file] (if applicable)');
}

// Test car creation with images
async function testCarCreation() {
    console.log('\n=== Testing Car Creation with Images ===');
    
    try {
        const formData = new FormData();
        
        // Add basic car data
        formData.append('car_model_id', '1'); // Assuming car model ID 1 exists
        formData.append('license_plate', 'TEST123');
        formData.append('vin', 'TESTVIN123456');
        formData.append('is_active', 'true');
        
        // Add test images using imageMuti field
        formData.append('imageMuti', fs.createReadStream(TEST_IMAGE_PATH));
        formData.append('imageMuti', fs.createReadStream(TEST_IMAGE_PATH)); // Add second image
        
        console.log('Sending car creation request...');
        logFormDataFields(formData);
        
        const response = await axios.post(`${BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
            },
            timeout: 30000
        });
        
        console.log('✅ Car creation successful!');
        console.log('Response:', response.data);
        
        return response.data.data?.car_id;
        
    } catch (error) {
        console.error('❌ Car creation failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
        return null;
    }
}

// Test car update with images
async function testCarUpdate(carId) {
    console.log('\n=== Testing Car Update with Images ===');
    
    try {
        const formData = new FormData();
        
        // Add basic car data
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'UPDATED123');
        formData.append('vin', 'UPDATEDVIN123456');
        formData.append('is_active', 'true');
        
        // Add test images using imageMuti field
        formData.append('imageMuti', fs.createReadStream(TEST_IMAGE_PATH));
        
        console.log('Sending car update request...');
        logFormDataFields(formData);
        
        const response = await axios.patch(`${BASE_URL}/admins/car/${carId}`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
            },
            timeout: 30000
        });
        
        console.log('✅ Car update successful!');
        console.log('Response:', response.data);
        
    } catch (error) {
        console.error('❌ Car update failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

// Test car update without images (keep existing)
async function testCarUpdateKeepExisting(carId) {
    console.log('\n=== Testing Car Update (Keep Existing Images) ===');
    
    try {
        const formData = new FormData();
        
        // Add basic car data
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'KEEP123');
        formData.append('vin', 'KEEPVIN123456');
        formData.append('is_active', 'true');
        formData.append('keep_existing_images', 'true'); // Keep existing images
        
        console.log('Sending car update request (keep existing images)...');
        logFormDataFields(formData);
        
        const response = await axios.patch(`${BASE_URL}/admins/car/${carId}`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
            },
            timeout: 30000
        });
        
        console.log('✅ Car update (keep existing) successful!');
        console.log('Response:', response.data);
        
    } catch (error) {
        console.error('❌ Car update (keep existing) failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

// Test car creation without images
async function testCarCreationNoImages() {
    console.log('\n=== Testing Car Creation without Images ===');
    
    try {
        const formData = new FormData();
        
        // Add basic car data only
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'NOIMG123');
        formData.append('vin', 'NOIMGVIN123456');
        formData.append('is_active', 'true');
        
        console.log('Sending car creation request (no images)...');
        logFormDataFields(formData);
        
        const response = await axios.post(`${BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
            },
            timeout: 30000
        });
        
        console.log('✅ Car creation (no images) successful!');
        console.log('Response:', response.data);
        
        return response.data.data?.car_id;
        
    } catch (error) {
        console.error('❌ Car creation (no images) failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
        return null;
    }
}

// Test compatibility with images[] field
async function testCarCreationImagesArray() {
    console.log('\n=== Testing Car Creation with images[] field ===');
    
    try {
        const formData = new FormData();
        
        // Add basic car data
        formData.append('car_model_id', '1');
        formData.append('license_plate', 'ARRAY123');
        formData.append('vin', 'ARRAYVIN123456');
        formData.append('is_active', 'true');
        
        // Add test images using images[] field (for compatibility)
        formData.append('images[]', fs.createReadStream(TEST_IMAGE_PATH));
        formData.append('images[]', fs.createReadStream(TEST_IMAGE_PATH));
        
        console.log('Sending car creation request with images[]...');
        logFormDataFields(formData);
        
        const response = await axios.post(`${BASE_URL}/admins/car`, formData, {
            headers: {
                ...formData.getHeaders(),
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Replace with actual token
            },
            timeout: 30000
        });
        
        console.log('✅ Car creation with images[] successful!');
        console.log('Response:', response.data);
        
    } catch (error) {
        console.error('❌ Car creation with images[] failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

// Main test function
async function runTests() {
    console.log('🚀 Starting Car Image Upload Tests');
    console.log('=====================================');
    
    // Create test image
    createTestImage();
    
    // Test 1: Create car with images using imageMuti
    const carId1 = await testCarCreation();
    
    // Test 2: Update car with new images
    if (carId1) {
        await testCarUpdate(carId1);
    }
    
    // Test 3: Update car keeping existing images
    if (carId1) {
        await testCarUpdateKeepExisting(carId1);
    }
    
    // Test 4: Create car without images
    const carId2 = await testCarCreationNoImages();
    
    // Test 5: Test compatibility with images[] field
    await testCarCreationImagesArray();
    
    console.log('\n🎉 All tests completed!');
    console.log('=====================================');
    console.log('📝 Test Summary:');
    console.log('- imageMuti field: Primary method for multiple images');
    console.log('- images[] field: Compatible method for frontend');
    console.log('- keep_existing_images flag: Preserves existing images');
    console.log('- No images: Creates car with empty image_path array');
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = {
    testCarCreation,
    testCarUpdate,
    testCarUpdateKeepExisting,
    testCarCreationNoImages,
    testCarCreationImagesArray,
    runTests
}; 