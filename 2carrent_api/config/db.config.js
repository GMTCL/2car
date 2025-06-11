const mysql = require('mysql2/promise'); 

const pool = mysql.createPool({
    host: "147.50.228.162",
    port: 8880,
    user: 'admin_2carrents',
    password: 'BDEntwew4c7ap#5!',
    database: 'admin_2carrents',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
