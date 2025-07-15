const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

// Configuration
const API_BASE_URL = 'http://localhost:7200/api/v1';
const TEST_IMAGE_PATH = path.join(__dirname, 'test-image.jpg');

// Create a test image if it doesn't exist
function createTestImage() {
    if (!fs.existsSync(TEST_IMAGE_PATH)) {
        // Create a simple 1x1 pixel JPEG
        const jpegData = Buffer.from([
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
            0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0xFF,
            0xC4, 0x00, 0x14, 0x10, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
            0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xFF, 0xDA,
            0x00, 0x0C, 0x03, 0x01, 0x00, 0x02, 0x11, 0x03, 0x11, 0x00, 0x3F, 0x00,
            0x8A, 0x00, 0x07, 0xFF, 0xD9
        ]);
        fs.writeFileSync(TEST_IMAGE_PATH, jpegData);
        console.log('✅ Created test image');
    }
}

async function login() {
    try {
        console.log('🔐 Logging in...');
        const loginResponse = await axios.post(`${API_BASE_URL}/admin/login`, {
            email: 'admin@2carrent.com',
            password: 'admin123'
        });

        if (loginResponse.data.status) {
            const token = loginResponse.data.data.token;
            console.log('✅ Login successful');
            return token;
        } else {
            throw new Error('Login failed');
        }
    } catch (error) {
        console.error('❌ Login error:', error.response?.data || error.message);
        throw error;
    }
}

async function getCarModels(token) {
    try {
        console.log('🚗 Getting car models...');
        const response = await axios.get(`${API_BASE_URL}/admin/car_model`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.data.status && response.data.response.data.length > 0) {
            console.log('✅ Found car models');
            return response.data.response.data[0]; // Return first car model
        } else {
            throw new Error('No car models found');
        }
    } catch (error) {
        console.error('❌ Error getting car models:', error.response?.data || error.message);
        throw error;
    }
}

async function createCar(token, carModel) {
    try {
        console.log('🚗 Creating test car...');
        
        const formData = new FormData();
        formData.append('car_model_id', carModel.car_model_id);
        formData.append('license_plate', `TEST-${Date.now()}`);
        formData.append('vin', 'TEST-VIN-12345');
        formData.append('is_active', 'true');
        
        // Add test image
        const imageStream = fs.createReadStream(TEST_IMAGE_PATH);
        formData.append('images[]', imageStream, {
            filename: 'test-image.jpg',
            contentType: 'image/jpeg'
        });

        const response = await axios.post(`${API_BASE_URL}/admin/car`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...formData.getHeaders()
            }
        });

        if (response.data.status) {
            console.log('✅ Car created successfully');
            return response.data.data;
        } else {
            throw new Error('Failed to create car');
        }
    } catch (error) {
        console.error('❌ Error creating car:', error.response?.data || error.message);
        throw error;
    }
}

async function updateCarWithoutImages(token, carId) {
    try {
        console.log('🔄 Updating car without new images (should keep existing)...');
        
        const formData = new FormData();
        formData.append('car_model_id', '1');
        formData.append('license_plate', `UPDATED-${Date.now()}`);
        formData.append('vin', 'UPDATED-VIN-12345');
        formData.append('is_active', 'true');
        formData.append('keep_existing_images', 'true');

        const response = await axios.patch(`${API_BASE_URL}/admin/car/${carId}`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...formData.getHeaders()
            }
        });

        if (response.data.status) {
            console.log('✅ Car updated successfully (keeping existing images)');
            return response.data.data;
        } else {
            throw new Error('Failed to update car');
        }
    } catch (error) {
        console.error('❌ Error updating car:', error.response?.data || error.message);
        throw error;
    }
}

async function updateCarWithNewImages(token, carId) {
    try {
        console.log('🔄 Updating car with new images...');
        
        const formData = new FormData();
        formData.append('car_model_id', '1');
        formData.append('license_plate', `NEW-IMG-${Date.now()}`);
        formData.append('vin', 'NEW-IMG-VIN-12345');
        formData.append('is_active', 'true');
        
        // Add new test image
        const imageStream = fs.createReadStream(TEST_IMAGE_PATH);
        formData.append('images[]', imageStream, {
            filename: 'new-test-image.jpg',
            contentType: 'image/jpeg'
        });

        const response = await axios.patch(`${API_BASE_URL}/admin/car/${carId}`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...formData.getHeaders()
            }
        });

        if (response.data.status) {
            console.log('✅ Car updated successfully (with new images)');
            return response.data.data;
        } else {
            throw new Error('Failed to update car');
        }
    } catch (error) {
        console.error('❌ Error updating car:', error.response?.data || error.message);
        throw error;
    }
}

async function getCarById(token, carId) {
    try {
        console.log('🔍 Getting car details...');
        const response = await axios.get(`${API_BASE_URL}/admin/car/${carId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.data.status) {
            console.log('✅ Car details retrieved');
            console.log('Image paths:', response.data.data.image_path);
            return response.data.data;
        } else {
            throw new Error('Failed to get car details');
        }
    } catch (error) {
        console.error('❌ Error getting car details:', error.response?.data || error.message);
        throw error;
    }
}

async function deleteCar(token, carId) {
    try {
        console.log('🗑️ Deleting test car...');
        const response = await axios.delete(`${API_BASE_URL}/admin/car/${carId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.data.status) {
            console.log('✅ Car deleted successfully');
        } else {
            throw new Error('Failed to delete car');
        }
    } catch (error) {
        console.error('❌ Error deleting car:', error.response?.data || error.message);
        throw error;
    }
}

async function runTests() {
    try {
        console.log('🧪 Starting car image update tests...\n');
        
        // Create test image
        createTestImage();
        
        // Login
        const token = await login();
        
        // Get car model
        const carModel = await getCarModels(token);
        
        // Create test car
        const createdCar = await createCar(token, carModel);
        console.log('Created car ID:', createdCar.car_id);
        
        // Get car details after creation
        await getCarById(token, createdCar.car_id);
        
        // Update car without new images (should keep existing)
        await updateCarWithoutImages(token, createdCar.car_id);
        
        // Get car details after update without images
        await getCarById(token, createdCar.car_id);
        
        // Update car with new images
        await updateCarWithNewImages(token, createdCar.car_id);
        
        // Get car details after update with new images
        await getCarById(token, createdCar.car_id);
        
        // Clean up
        await deleteCar(token, createdCar.car_id);
        
        console.log('\n✅ All tests completed successfully!');
        
    } catch (error) {
        console.error('\n❌ Test failed:', error.message);
        process.exit(1);
    }
}

// Run tests
runTests(); 