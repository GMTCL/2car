const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'thsv73.hostatom.com',
    user: process.env.DB_USER || 'nakade_2carrent_prod',
    password: process.env.DB_PASSWORD || 'e6Iom5_65',
    database: process.env.DB_NAME || 'nakade_2carrent_prod',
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


//production
// const mysql = require('mysql2/promise');
// require('dotenv').config();

// // Create connection pool
// const pool = mysql.createPool({
//     host: process.env.DB_HOST || 'localhost',
//     user: process.env.DB_USER || 'admin_2carrents',
//     password: process.env.DB_PASSWORD || 'BDEntwew4c7ap#5!',
//     database: process.env.DB_NAME || 'admin_2carrents',
//     port: process.env.DB_PORT || 3306,
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0
// });





// // Test database connection
// pool.getConnection()
//     .then(connection => {
//         console.log('Database connected successfully');
//         connection.release();
//     })
//     .catch(err => {
//         console.error('Error connecting to the database:', err);
//     });

// module.exports = pool; 