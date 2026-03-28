const pg = require('pg');
require('dotenv').config();

const pool = new pg.Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'healthhub_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '0000',
});

async function testConnection() {
    console.log('=====================================');
    console.log('Testing PostgreSQL Connection');
    console.log('=====================================\n');

    console.log('Connection Details:');
    console.log(`Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`Port: ${process.env.DB_PORT || 5432}`);
    console.log(`Database: ${process.env.DB_NAME || 'healthhub_db'}`);
    console.log(`User: ${process.env.DB_USER || 'postgres'}`);
    console.log('');

    try {
        // Test connection
        console.log('1. Testing database connection...');
        const result = await pool.query('SELECT NOW()');
        console.log('✓ Connected to PostgreSQL!\n');

        // Check if tables exist
        console.log('2. Checking if tables exist...');
        const usersTable = await pool.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_name = 'users'
            )
        `);
        
        const appointmentsTable = await pool.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_name = 'appointments'
            )
        `);

        if (usersTable.rows[0].exists) {
            console.log('✓ Users table exists');
        } else {
            console.log('✗ Users table NOT found');
            console.log('  Run: psql -U postgres -d healthhub_db -f database.sql');
        }

        if (appointmentsTable.rows[0].exists) {
            console.log('✓ Appointments table exists');
        } else {
            console.log('✗ Appointments table NOT found');
            console.log('  Run: psql -U postgres -d healthhub_db -f database.sql');
        }
        console.log('');

        // Check sample users
        console.log('3. Checking sample users...');
        const users = await pool.query('SELECT id, name, email FROM users');
        if (users.rows.length > 0) {
            console.log(`✓ Found ${users.rows.length} users:`);
            users.rows.forEach(user => {
                console.log(`  - ${user.name} (${user.email})`);
            });
        } else {
            console.log('✗ No users found!');
            console.log('  Run: psql -U postgres -d healthhub_db -f database.sql');
        }
        console.log('');

        // Check appointments
        console.log('4. Checking sample appointments...');
        const appointments = await pool.query('SELECT id, doctor_name, appointment_date FROM appointments');
        if (appointments.rows.length > 0) {
            console.log(`✓ Found ${appointments.rows.length} appointments:`);
            appointments.rows.forEach(apt => {
                console.log(`  - ${apt.doctor_name} on ${apt.appointment_date}`);
            });
        } else {
            console.log('✗ No appointments found');
        }
        console.log('');

        console.log('=====================================');
        console.log('✓ Database setup is complete!');
        console.log('=====================================\n');
        console.log('Next steps:');
        console.log('1. Run: npm start');
        console.log('2. Open: http://localhost:8000');
        console.log('3. Login with: john@example.com / password123');
        console.log('');

    } catch (error) {
        console.error('✗ Error:', error.message);
        console.log('');
        console.log('Troubleshooting:');
        console.log('1. Make sure PostgreSQL is running');
        console.log('2. Check your .env file for correct credentials');
        console.log('3. Make sure database "healthhub_db" exists');
        console.log('4. Run database.sql to create tables:');
        console.log('   psql -U postgres -d healthhub_db -f database.sql');
        console.log('');
    }

    await pool.end();
    process.exit(0);
}

testConnection();
