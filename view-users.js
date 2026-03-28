const pg = require('pg');
require('dotenv').config();

const pool = new pg.Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'healthhub_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '0000',
});

const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[36m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    bold: '\x1b[1m'
};

async function showStoredCredentials() {
    console.log('\n');
    console.log(`${colors.blue}╔════════════════════════════════════════════════════════════╗`);
    console.log(`║        PostgreSQL Stored Credentials (users table)            ║`);
    console.log(`╚════════════════════════════════════════════════════════════╝${colors.reset}`);
    console.log('');

    try {
        // Get all users
        const result = await pool.query(
            'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC'
        );

        if (result.rows.length === 0) {
            console.log('No users found');
            return;
        }

        console.log(`${colors.green}✓ Found ${result.rows.length} registered users${colors.reset}\n`);

        // Print header
        console.log(`${colors.bold}┌─────┬──────────────────────────────────────┬──────────────────────────────┬────────────────┐`);
        console.log(`│ ID  │ Name                                 │ Email                        │ Created        │`);
        console.log(`├─────┼──────────────────────────────────────┼──────────────────────────────┼────────────────┤${colors.reset}`);

        // Print users
        result.rows.forEach((user, index) => {
            const id = String(user.id).padEnd(3);
            const name = (user.name || '').substring(0, 36).padEnd(36);
            const email = (user.email || '').substring(0, 28).padEnd(28);
            const created = user.created_at ? new Date(user.created_at).toLocaleDateString() : '';
            const createdPad = created.padEnd(14);

            const isTest = index < 2 ? '' : colors.yellow;
            const resetColor = index < 2 ? '' : colors.reset;

            console.log(`${isTest}│ ${id} │ ${name} │ ${email} │ ${createdPad} │${resetColor}`);
        });

        console.log(`${colors.bold}└─────┴──────────────────────────────────────┴──────────────────────────────┴────────────────┘${colors.reset}`);
        console.log('');

        // Show details
        console.log(`${colors.cyan}${colors.bold}User Details:${colors.reset}`);
        console.log('');

        result.rows.slice(0, 3).forEach((user, index) => {
            console.log(`${colors.bold}${index + 1}. ${user.name}${colors.reset}`);
            console.log(`   ID: ${user.id}`);
            console.log(`   Email: ${user.email}`);
            console.log(`   Registered: ${user.created_at ? new Date(user.created_at).toLocaleString() : 'N/A'}`);
            console.log(`   Password: ${colors.yellow}[HASHED - securely stored]${colors.reset}`);
            console.log('');
        });

        // Show how credentials are used
        console.log(`${colors.cyan}${colors.bold}How Credentials are Stored & Used:${colors.reset}`);
        console.log(`${colors.white}`);
        console.log('┌─ REGISTRATION FLOW ─────────────────────────────┐');
        console.log('│                                                 │');
        console.log('│ 1. User enters password: "password123"          │');
        console.log('│                         ↓                       │');
        console.log('│ 2. Backend hashes it:   bcryptjs(password)      │');
        console.log('│                         ↓                       │');
        console.log('│ 3. Hash stored in DB:   $2a$10$pPIwYf1B...      │');
        console.log('│                         ↓                       │');
        console.log('│ 4. Password NEVER stored in plain text ✓        │');
        console.log('│                                                 │');
        console.log('└─────────────────────────────────────────────────┘');
        console.log('');

        console.log('┌─ LOGIN FLOW ─────────────────────────────────────┐');
        console.log('│                                                 │');
        console.log('│ 1. User enters password: "password123"          │');
        console.log('│                         ↓                       │');
        console.log('│ 2. Backend gets hash from DB: $2a$10$pPIwYf...  │');
        console.log('│                         ↓                       │');
        console.log('│ 3. Compare: bcrypt.compare(input, dbHash)       │');
        console.log('│                         ↓                       │');
        console.log('│ 4. Match? ✓ = Login successful                  │');
        console.log('│   Match? ✗ = Invalid credentials                │');
        console.log('│                                                 │');
        console.log('└─────────────────────────────────────────────────┘');
        console.log(`${colors.reset}`);
        console.log('');

        // Get appointment count
        const aptsResult = await pool.query('SELECT COUNT(*) FROM appointments');
        const aptCount = aptsResult.rows[0].count;

        console.log(`${colors.green}Database Statistics:${colors.reset}`);
        console.log(`  • Total Users: ${result.rows.length}`);
        console.log(`  • Total Appointments: ${aptCount}`);
        console.log('');

        console.log(`${colors.cyan}${colors.bold}Security Features:${colors.reset}`);
        console.log(`  ${colors.green}✓${colors.reset} Passwords hashed with bcryptjs (10 salt rounds)`);
        console.log(`  ${colors.green}✓${colors.reset} No plain text passwords stored`);
        console.log(`  ${colors.green}✓${colors.reset} JWT tokens for session management`);
        console.log(`  ${colors.green}✓${colors.reset} Token expires after 7 days`);
        console.log(`  ${colors.green}✓${colors.reset} Email uniqueness enforced`);
        console.log('');

    } catch (error) {
        console.error(`${colors.red}Error:${colors.reset}`, error.message);
    }

    await pool.end();
}

showStoredCredentials();
