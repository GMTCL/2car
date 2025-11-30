const axios = require('axios');

async function testBackofficeLogin() {
    try {
        console.log('🔍 Testing backoffice login...');
        
        const response = await axios.post('http://localhost:7200/api/v1/admins/auth/login', {
            email: 'admin@2carrent.com',
            password: 'Admin@123456'
        });

        console.log('✅ Login response:', JSON.stringify(response.data, null, 2));
        
        if (response.data.status && response.data.data) {
            const token = response.data.data.token;
            console.log('\n🔍 Testing booking endpoint with token...');
            
            const bookingResponse = await axios.get(
                'http://localhost:7200/api/admin/bookings?page=1&limit=10',
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
            
            console.log('✅ Booking response:', JSON.stringify(bookingResponse.data, null, 2));
        }
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

testBackofficeLogin();
