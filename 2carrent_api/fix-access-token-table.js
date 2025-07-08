const knex = require('./config/knex.config');

async function fixAccessTokenTable() {
    console.log('=== Fixing Access Token Table ===\n');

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
        } else {
            // 2. Check table structure
            console.log('\n2. Checking table structure...');
            const columns = await knex.knex.schema.tableInfo('access_token');
            console.log('Current columns:', columns.map(col => col.name));

            // 3. Check if created_at column exists and remove it if it does
            const hasCreatedAt = columns.some(col => col.name === 'created_at');
            if (hasCreatedAt) {
                console.log('❌ Found created_at column, removing it...');
                await knex.knex.schema.alterTable('access_token', (table) => {
                    table.dropColumn('created_at');
                });
                console.log('✅ Removed created_at column');
            }

            // 4. Check if update_as column exists
            const hasUpdateAs = columns.some(col => col.name === 'update_as');
            if (!hasUpdateAs) {
                console.log('❌ update_as column missing, adding it...');
                await knex.knex.schema.alterTable('access_token', (table) => {
                    table.datetime('update_as').defaultTo(knex.knex.fn.now());
                });
                console.log('✅ Added update_as column');
            }
        }

        // 5. Check current tokens
        console.log('\n3. Checking current tokens...');
        const tokens = await knex.knex('access_token').select('*');
        console.log('Total tokens in database:', tokens.length);

        if (tokens.length > 0) {
            console.log('Token records:');
            tokens.forEach((token, index) => {
                console.log(`${index + 1}. ID: ${token.id}, User ID: ${token.user_id}, Token: ${token.token.substring(0, 50)}..., Updated: ${token.update_as}`);
            });
        } else {
            console.log('No tokens found in database');
        }

        console.log('\n✅ Access token table fixed successfully!');

    } catch (error) {
        console.error('Error fixing access token table:', error);
    }
}

fixAccessTokenTable(); 