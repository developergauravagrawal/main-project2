import 'dotenv/config';
import mysql from 'mysql2';

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || undefined,
    port: parseInt(process.env.DB_PORT || '3306', 10),
});

db.connect((err) => {
    if (err) {
        console.error('❌ MySQL NOT connected!');
        console.error('host=', process.env.DB_HOST, 'database=', process.env.DB_DATABASE);
        console.error(err);
    } else {
        console.log('✅ MySQL Connected Successfully!');
    }
});

export default db;