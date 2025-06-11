const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
    host: "147.50.228.162",
    port: 8080,
    user: process.env.DB_USER || 'admin_2carrent',
    password: process.env.DB_PASSWORD || '^98a1aX1q',
    database: process.env.DB_NAME || 'admin_2carrents',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
pool.getConnection()
    .then(connection => {
        console.log('Database connected successfully');
        connection.release();
    })
    .catch(err => {
        console.error('Error connecting to the database:', err);
    });

module.exports = pool; 