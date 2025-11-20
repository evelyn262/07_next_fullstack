const mysql = require('mysql2');
export const mysqlPool = mysql.createPool({
    host: 'localhost',
    user: 'u6703014',
    password: '6703014',
    database: 'u6703014_dit205'
});