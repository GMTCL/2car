const fs = require('fs');
const path = require('path');

console.log('🚀 Simple Car Upload Test for Backoffice');
console.log('==========================================');

// Check if we're in the right directory
const currentDir = process.cwd();
console.log('Current directory:', currentDir);

// Check if this is the backoffice directory
if (!currentDir.includes('2carrent-backoffice')) {
    console.log('❌ Please run this script from the 2carrent-backoffice directory');
    console.log('Expected: cd 2carrent-backoffice && node test-car-upload-simple.js');
    process.exit(1);
}

// Check if package.json exists
const packageJsonPath = path.join(currentDir, 'package.json');
if (fs.existsSync(packageJsonPath)) {
    console.log('✅ package.json found');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    console.log('Project name:', packageJson.name);
} else {
    console.log('❌ package.json not found');
}

// Check if src/app/cars/page.js exists
const carsPagePath = path.join(currentDir, 'src/app/cars/page.js');
if (fs.existsSync(carsPagePath)) {
    console.log('✅ cars page found');
    const content = fs.readFileSync(carsPagePath, 'utf8');
    
    if (content.includes('imageMuti')) {
        console.log('✅ imageMuti field is configured');
    } else {
        console.log('❌ imageMuti field not found');
    }
    
    if (content.includes('keep_existing_images')) {
        console.log('✅ keep_existing_images flag is configured');
    } else {
        console.log('❌ keep_existing_images flag not found');
    }
    
    if (content.includes('FormData')) {
        console.log('✅ FormData is being used');
    } else {
        console.log('❌ FormData not found');
    }
} else {
    console.log('❌ cars page not found');
}

// Check if services/car.js exists
const carServicePath = path.join(currentDir, 'src/services/car.js');
if (fs.existsSync(carServicePath)) {
    console.log('✅ car service found');
    const content = fs.readFileSync(carServicePath, 'utf8');
    
    if (content.includes('serviceCreateCar')) {
        console.log('✅ serviceCreateCar function exists');
    } else {
        console.log('❌ serviceCreateCar function not found');
    }
    
    if (content.includes('serviceUpdateCar')) {
        console.log('✅ serviceUpdateCar function exists');
    } else {
        console.log('❌ serviceUpdateCar function not found');
    }
} else {
    console.log('❌ car service not found');
}

// Check if API server is running
const axios = require('axios');
async function checkAPIServer() {
    console.log('\n=== Checking API Server ===');
    try {
        const response = await axios.get('http://localhost:7200/', { timeout: 5000 });
        console.log('✅ API server is running');
        console.log('Response:', response.data);
        return true;
    } catch (error) {
        console.log('❌ API server is not running');
        console.log('Error:', error.message);
        console.log('\n💡 To start the API server:');
        console.log('cd ../2carrent_api && npm start');
        return false;
    }
}

// Check if Next.js dev server is running
async function checkNextJSServer() {
    console.log('\n=== Checking Next.js Server ===');
    try {
        const response = await axios.get('http://localhost:3000/', { timeout: 5000 });
        console.log('✅ Next.js server is running');
        return true;
    } catch (error) {
        console.log('❌ Next.js server is not running');
        console.log('Error:', error.message);
        console.log('\n💡 To start the Next.js server:');
        console.log('npm run dev');
        return false;
    }
}

// Main test function
async function runSimpleTests() {
    console.log('\n📋 Running Simple Tests...');
    
    const apiRunning = await checkAPIServer();
    const nextRunning = await checkNextJSServer();
    
    console.log('\n🎯 Test Summary:');
    console.log('================');
    console.log(`API Server: ${apiRunning ? '✅ Running' : '❌ Not Running'}`);
    console.log(`Next.js Server: ${nextRunning ? '✅ Running' : '❌ Not Running'}`);
    
    if (apiRunning && nextRunning) {
        console.log('\n🎉 Ready to test car upload!');
        console.log('\n📝 Manual Testing Steps:');
        console.log('1. Open http://localhost:3000 in your browser');
        console.log('2. Login to the backoffice');
        console.log('3. Go to Cars → Add Car');
        console.log('4. Fill in the form and upload images');
        console.log('5. Check the browser console for debug logs');
        console.log('6. Verify images are saved in ../2carrent_api/public/car/');
    } else {
        console.log('\n⚠️ Please start the required servers first');
    }
}

// Run tests
runSimpleTests().catch(console.error); 