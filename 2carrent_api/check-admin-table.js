const knex = require('./config/knex.config').knex;

async function checkTable() {
    try {
        // Get table structure
        const result = await knex.raw('DESCRIBE admins');
        console.log('Admin table structure:');
        console.log(result[0]);
        
        // Get existing admin
        const admin = await knex('admins')
            .where({ email: 'admin@2carrent.com' })
            .first();
        
        console.log('\nExisting admin:');
        console.log(admin);
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkTable();
