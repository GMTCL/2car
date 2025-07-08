const knex = require('./config/knex.config');

async function checkTokens() {
    console.log('=== Checking Tokens in Database ===\n');

    try {
        // Check if access_token table exists
        const tableExists = await knex.knex.schema.hasTable('access_token');
        console.log('access_token table exists:', tableExists);

        if (!tableExists) {
            console.log('❌ access_token table does not exist!');
            return;
        }

        // Get all tokens
        const tokens = await knex.knex('access_token').select('*');
        console.log('Total tokens in database:', tokens.length);

        if (tokens.length > 0) {
            console.log('Token records:');
            tokens.forEach((token, index) => {
                console.log(`${index + 1}. ID: ${token.id}, User ID: ${token.user_id}, Token: ${token.token.substring(0, 50)}..., Created: ${token.created_at}`);
            });
        } else {
            console.log('No tokens found in database');
        }

        // Check users table
        const users = await knex.knex('users').select('id', 'email', 'role_id').limit(5);
        console.log('\nUsers in database:', users.length);
        users.forEach(user => {
            console.log(`- ID: ${user.id}, Email: ${user.email}, Role: ${user.role_id}`);
        });

    } catch (error) {
        console.error('Error checking tokens:', error);
    }
}

checkTokens(); 