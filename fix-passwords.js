const pg = require('pg');
require('dotenv').config();

const pool = new pg.Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'healthhub_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '0000',
});

async function updatePasswords() {
    console.log('Updating passwords in database...\n');
    
    try {
        const correctHash = '$2a$10$pPIwYf1B23SNvHVP6XwWv.YmSkmABtp/WTi7NjtyzzAblVnel3F.G';
        
        const result = await pool.query(
            'UPDATE users SET password = $1 WHERE email IN ($2, $3)',
            [correctHash, 'john@example.com', 'jane@example.com']
        );
        
        console.log(`✓ Updated ${result.rowCount} users with correct password hash`);
        console.log('\nTest Credentials:');
        console.log('  john@example.com / password123');
        console.log('  jane@example.com / password123\n');
        
        // Verify
        const users = await pool.query('SELECT id, name, email FROM users');
        console.log('Users in database:');
        users.rows.forEach(user => {
            console.log(`  - ${user.name} (${user.email})`);
        });
        console.log('');
        
        await pool.end();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

updatePasswords();
