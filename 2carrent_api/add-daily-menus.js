const knex = require('./config/knex.config');

async function addDailyMenus() {
    try {
        console.log('🔍 Adding Daily Send list and Daily Return list menus...');
        
        // Add Daily Send list menu
        const [dailySendId] = await knex.knex('menus').insert({
            name: 'Daily Send list',
            href: '/staff-return/send-list',
            icon: 'ArrowDownOnSquareStackIcon',
            parent_id: 3,
            sort: 1
        });
        
        console.log(`✅ Added Daily Send list menu (id: ${dailySendId})`);

        // Add Daily Return list menu
        const [dailyReturnId] = await knex.knex('menus').insert({
            name: 'Daily Return list',
            href: '/staff-return/return-list',
            icon: 'ArrowPathIcon',
            parent_id: 3,
            sort: 2
        });
        
        console.log(`✅ Added Daily Return list menu (id: ${dailyReturnId})`);

        console.log('✅ Daily menus added successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

addDailyMenus();
