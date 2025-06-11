const mysql = require('mysql2/promise'); 

const pool = mysql.createPool({
    host: "147.50.228.162",
    port: 8080,
    user: "admin_2carrent",
    password: "^98a1aX1q",
    database: "admin_2carrents",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
