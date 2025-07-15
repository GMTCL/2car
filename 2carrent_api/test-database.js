// Test script to verify database connection and table structure
const knex = require('./config/knex.config');

async function testDatabase() {
    try {
        console.log('=== Testing Database Connection ===');
        
        // Test 1: Basic connection
        console.log('\n1. Testing database connection');
        const result = await knex.knex.raw('SELECT 1 as test');
        console.log('Database connection OK:', result[0][0]);
        
        // Test 2: Check if cars table exists
        console.log('\n2. Testing cars table structure');
        const tableExists = await knex.knex.schema.hasTable('cars');
        console.log('Cars table exists:', tableExists);
        
        if (tableExists) {
            // Get table structure
            const columns = await knex.knex('cars').columnInfo();
            console.log('Cars table columns:', Object.keys(columns));
            
            // Check specific columns
            const requiredColumns = ['car_id', 'car_model_id', 'license_plate', 'vin', 'image_path', 'is_active'];
            for (const col of requiredColumns) {
                console.log(`${col}: ${columns[col] ? 'EXISTS' : 'MISSING'}`);
            }
        }
        
        // Test 3: Check if car_models table exists
        console.log('\n3. Testing car_models table structure');
        const carModelsExists = await knex.knex.schema.hasTable('car_models');
        console.log('Car_models table exists:', carModelsExists);
        
        if (carModelsExists) {
            const carModelColumns = await knex.knex('car_models').columnInfo();
            console.log('Car_models table columns:', Object.keys(carModelColumns));
        }
        
        // Test 4: Test sample query
        console.log('\n4. Testing sample query');
        const sampleCars = await knex.knex('cars')
            .select('car_id', 'license_plate', 'image_path')
            .limit(3);
        console.log('Sample cars:', sampleCars);
        
        // Test 5: Test car creation data
        console.log('\n5. Testing car creation with sample data');
        const testCarData = {
            car_model_id: 1,
            license_plate: 'TEST-DB-123',
            vin: 'TESTVIN12345',
            image_path: JSON.stringify(['/car/test.jpg']),
            is_active: 0,
            is_deleted: 0,
            updated_by: 0
        };
        
        console.log('Test car data:', testCarData);
        
        // Try to insert test data
        const [insertedId] = await knex.knex('cars').insert(testCarData);
        console.log('Successfully inserted test car with ID:', insertedId);
        
        // Clean up test data
        await knex.knex('cars').where('car_id', insertedId).del();
        console.log('Cleaned up test car');
        
        console.log('\n✅ All database tests passed!');
        
    } catch (error) {
        console.error('=== Database Test Error ===');
        console.error('Error:', error.message);
        console.error('Stack:', error.stack);
    } finally {
        // Close database connection
        await knex.knex.destroy();
        console.log('Database connection closed');
    }
}

testDatabase(); 