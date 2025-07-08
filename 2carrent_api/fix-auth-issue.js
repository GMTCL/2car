const axios = require('axios');
const knex = require('./config/knex.config');

const API_BASE_URL = 'http://localhost:7200/api/v1';

async function fixAuthIssue() {
    console.log('=== Fixing Authentication Issues ===\n');

    try {
        // 1. Check if access_token table exists
        console.log('1. Checking access_token table...');
        const tableExists = await knex.knex.schema.hasTable('access_token');
        console.log('access_token table exists:', tableExists);

        if (!tableExists) {
            console.log('❌ access_token table does not exist! Creating it...');
            await knex.knex.schema.createTable('access_token', (table) => {
                table.increments('id').primary();
                table.integer('user_id').notNullable();
                table.text('token').notNullable();
                table.datetime('update_as').defaultTo(knex.knex.fn.now());
                table.index(['token']);
            });
            console.log('✅ access_token table created successfully');
        }

        // 2. Check users table
        console.log('\n2. Checking users table...');
        const users = await knex.knex('users').select('*').limit(5);
        console.log('Users found:', users.length);
        users.forEach(user => {
            console.log(`- ID: ${user.id}, Email: ${user.email}, Role: ${user.role}`);
        });

        // 3. Test login with admin11@gmail.com
        console.log('\n3. Testing login with admin11@gmail.com...');
        const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'admin11@gmail.com',
            password: 'admin123'
        });

        if (loginResponse.data.success) {
            const token = loginResponse.data.data.token;
            console.log('✅ Login successful');
            console.log('Token generated:', token.substring(0, 50) + '...');

            // 4. Check if token was saved in database
            console.log('\n4. Checking if token was saved in database...');
            const tokenRecord = await knex.knex('access_token')
                .where({ token: token })
                .first();

            if (tokenRecord) {
                console.log('✅ Token saved in database');
                console.log('Token record:', tokenRecord);
            } else {
                console.log('❌ Token NOT saved in database');
            }

            // 5. Test categories API
            console.log('\n5. Testing categories API...');
            const categoriesResponse = await axios.get(`${API_BASE_URL}/admins/categories`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (categoriesResponse.data.status) {
                console.log('✅ Categories API working');
                console.log('Categories count:', categoriesResponse.data.data.length);
            } else {
                console.log('❌ Categories API failed:', categoriesResponse.data.msg);
            }

            // 6. Test car_model API
            console.log('\n6. Testing car_model API...');
            const carModelResponse = await axios.get(`${API_BASE_URL}/admins/car_model?page=1&limit=20&search=`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (carModelResponse.data.status) {
                console.log('✅ Car Model API working');
                console.log('Car models count:', carModelResponse.data.response.length);
            } else {
                console.log('❌ Car Model API failed:', carModelResponse.data.msg);
            }

            // 7. Test cars API
            console.log('\n7. Testing cars API...');
            const carsResponse = await axios.get(`${API_BASE_URL}/admins/car?page=1&limit=20&search=`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (carsResponse.data.status) {
                console.log('✅ Cars API working');
                console.log('Cars count:', carsResponse.data.response.length);
            } else {
                console.log('❌ Cars API failed:', carsResponse.data.msg);
            }

        } else {
            console.log('❌ Login failed:', loginResponse.data.message);
        }

    } catch (error) {
        console.error('Error:', error.response ? {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data
        } : error.message);
    }
}

fixAuthIssue(); 