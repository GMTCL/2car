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

async function getAllCars(token) {
    try {
        console.log('🚗 Getting all cars...');
        const response = await axios.get(`${API_BASE_URL}/admin/car`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.data.status) {
            console.log('✅ Found cars:', response.data.response.data.length);
            return response.data.response.data;
        } else {
            throw new Error('Failed to get cars');
        }
    } catch (error) {
        console.error('❌ Error getting cars:', error.response?.data || error.message);
        throw error;
    }
}

async function createCarWithImage(token, carModel) {
    try {
        console.log('🚗 Creating test car with image...');
        
        const formData = new FormData();
        formData.append('car_model_id', carModel.car_model_id);
        formData.append('license_plate', `TEST-IMG-${Date.now()}`);
        formData.append('vin', 'TEST-IMG-VIN-12345');
        formData.append('is_active', 'true');
        
        // Add test image
        const imageStream = fs.createReadStream(TEST_IMAGE_PATH);
        formData.append('images[]', imageStream, {
            filename: 'test-image.jpg',
            contentType: 'image/jpeg'
        });

        console.log('FormData entries:');
        for (let [key, value] of formData.entries()) {
            console.log(`${key}: ${value}`);
        }

        const response = await axios.post(`${API_BASE_URL}/admin/car`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...formData.getHeaders()
            }
        });

        if (response.data.status) {
            console.log('✅ Car created successfully');
            console.log('Created car data:', response.data.data);
            return response.data.data;
        } else {
            throw new Error('Failed to create car');
        }
    } catch (error) {
        console.error('❌ Error creating car:', error.response?.data || error.message);
        throw error;
    }
}

async function getCarById(token, carId) {
    try {
        console.log(`🔍 Getting car details for ID: ${carId}...`);
        const response = await axios.get(`${API_BASE_URL}/admin/car/${carId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.data.status) {
            console.log('✅ Car details retrieved');
            console.log('Car data:', response.data.data);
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

async function checkDatabaseDirectly() {
    try {
        console.log('🗄️ Checking database directly...');
        
        // This would require direct database access
        // For now, we'll check via API
        console.log('Note: Direct database check requires database credentials');
        console.log('Checking via API instead...');
        
    } catch (error) {
        console.error('❌ Error checking database:', error.message);
    }
}

async function runDebugTests() {
    try {
        console.log('🧪 Starting car images debug tests...\n');
        
        // Create test image
        createTestImage();
        
        // Login
        const token = await login();
        
        // Get car models
        const carModel = await getCarModels(token);
        
        // Get all existing cars
        console.log('\n📋 Checking existing cars...');
        const existingCars = await getAllCars(token);
        
        if (existingCars.length > 0) {
            console.log(`Found ${existingCars.length} cars`);
            console.log('Sample car data:');
            console.log('Car ID:', existingCars[0].car_id);
            console.log('License Plate:', existingCars[0].license_plate);
            console.log('Image Path (raw):', existingCars[0].image_path);
            console.log('Image Path (parsed):', JSON.stringify(existingCars[0].image_path));
            
            // Check first car details
            await getCarById(token, existingCars[0].car_id);
        } else {
            console.log('No existing cars found');
        }
        
        // Create new car with image
        console.log('\n🆕 Creating new car with image...');
        const newCar = await createCarWithImage(token, carModel);
        
        // Get the newly created car details
        console.log('\n🔍 Checking newly created car...');
        await getCarById(token, newCar.car_id);
        
        // Get all cars again to see if new car appears
        console.log('\n📋 Checking all cars after creation...');
        const updatedCars = await getAllCars(token);
        console.log(`Total cars now: ${updatedCars.length}`);
        
        // Find the newly created car
        const createdCar = updatedCars.find(car => car.car_id === newCar.car_id);
        if (createdCar) {
            console.log('✅ New car found in list');
            console.log('Image paths in list:', createdCar.image_path);
        } else {
            console.log('❌ New car not found in list');
        }
        
        console.log('\n✅ Debug tests completed!');
        
    } catch (error) {
        console.error('\n❌ Debug test failed:', error.message);
        process.exit(1);
    }
}

// Run debug tests
runDebugTests(); 