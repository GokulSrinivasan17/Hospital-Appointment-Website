const bcrypt = require('bcryptjs');

async function generateHashes() {
    console.log('Generating bcryptjs password hashes for "password123"...\n');
    
    const password = 'password123';
    const hash = await bcrypt.hash(password, 10);
    
    console.log('Use this hash in database.sql:\n');
    console.log(`Hash: ${hash}`);
    console.log('\nSQL to update users:\n');
    console.log(`UPDATE users SET password = '${hash}';`);
    console.log('\nOr use this in database.sql:\n');
    console.log(`INSERT INTO users (name, email, password, phone) VALUES`);
    console.log(`('John Doe', 'john@example.com', '${hash}', '9876543210'),`);
    console.log(`('Jane Smith', 'jane@example.com', '${hash}', '8765432109');`);
}

generateHashes();
