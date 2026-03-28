/**
 * API Testing Script for Authentication
 * Tests: Login, Signup, and Appointment booking
 */

const API_URL = 'http://localhost:3000/api';

// Colors for console
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[36m'
};

async function testAPI() {
    console.log(`\n${colors.blue}=====================================`);
    console.log('Testing Hospital DBMS API');
    console.log(`=====================================\n${colors.reset}`);

    let token = null;
    let userId = null;

    try {
        // Test 1: Health Check
        console.log(`${colors.blue}Test 1: Health Check${colors.reset}`);
        const healthRes = await fetch(`${API_URL}/health`);
        const healthData = await healthRes.json();
        if (healthRes.ok) {
            console.log(`${colors.green}✓ Server is running (DB Connected)${colors.reset}\n`);
        } else {
            console.log(`${colors.red}✗ Server health check failed${colors.reset}\n`);
        }

        // Test 2: Login with existing user
        console.log(`${colors.blue}Test 2: Login (Existing User)${colors.reset}`);
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'john@example.com',
                password: 'password123'
            })
        });
        const loginData = await loginRes.json();
        
        if (loginRes.ok) {
            token = loginData.token;
            userId = loginData.user.id;
            console.log(`${colors.green}✓ Login successful!${colors.reset}`);
            console.log(`  User: ${loginData.user.name} (${loginData.user.email})`);
            console.log(`  Token: ${token.substring(0, 20)}...\n`);
        } else {
            console.log(`${colors.red}✗ Login failed: ${loginData.error}${colors.reset}\n`);
        }

        // Test 3: Get User Appointments
        if (token) {
            console.log(`${colors.blue}Test 3: Get User Appointments${colors.reset}`);
            const aptsRes = await fetch(`${API_URL}/appointments`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const aptsData = await aptsRes.json();
            
            if (aptsRes.ok) {
                console.log(`${colors.green}✓ Retrieved ${aptsData.length} appointments${colors.reset}`);
                aptsData.forEach(apt => {
                    console.log(`  - ${apt.doctor_name} on ${apt.appointment_date}`);
                });
                console.log('');
            } else {
                console.log(`${colors.red}✗ Failed to get appointments: ${aptsData.error}${colors.reset}\n`);
            }
        }

        // Test 4: Register New User
        console.log(`${colors.blue}Test 4: Register New User${colors.reset}`);
        const timestamp = Date.now();
        const signupRes = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test User',
                email: `testuser${timestamp}@example.com`,
                password: 'testpass123',
                phone: '9999999999'
            })
        });
        const signupData = await signupRes.json();
        
        if (signupRes.ok) {
            console.log(`${colors.green}✓ Registration successful!${colors.reset}`);
            console.log(`  User: ${signupData.user.name} (${signupData.user.email})`);
            console.log(`  New Token: ${signupData.token.substring(0, 20)}...\n`);
        } else {
            console.log(`${colors.red}✗ Registration failed: ${signupData.error}${colors.reset}\n`);
        }

        // Test 5: Get Doctors List
        console.log(`${colors.blue}Test 5: Get Doctors List${colors.reset}`);
        const doctorsRes = await fetch(`${API_URL}/doctors`);
        const doctorsData = await doctorsRes.json();
        
        if (doctorsRes.ok) {
            console.log(`${colors.green}✓ Retrieved ${doctorsData.length} doctors${colors.reset}`);
            doctorsData.slice(0, 3).forEach(doc => {
                console.log(`  - ${doc.name} (${doc.specialty})`);
            });
            console.log(`  ... and ${doctorsData.length - 3} more\n`);
        } else {
            console.log(`${colors.red}✗ Failed to get doctors${colors.reset}\n`);
        }

        // Test 6: Book Appointment
        if (token) {
            console.log(`${colors.blue}Test 6: Book New Appointment${colors.reset}`);
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const dateStr = tomorrow.toISOString().split('T')[0];

            const aptRes = await fetch(`${API_URL}/appointments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    doctor_name: 'Dr. Rajesh Kumar',
                    specialty: 'Cardiology',
                    appointment_date: dateStr,
                    appointment_time: '14:00:00',
                    patient_name: 'John Doe',
                    patient_email: 'john@example.com',
                    patient_phone: '9876543210',
                    reason: 'Regular checkup'
                })
            });
            const aptData = await aptRes.json();
            
            if (aptRes.ok) {
                console.log(`${colors.green}✓ Appointment booked successfully!${colors.reset}`);
                console.log(`  Doctor: ${aptData.appointment.doctor_name}`);
                console.log(`  Date: ${aptData.appointment.appointment_date}`);
                console.log(`  Time: ${aptData.appointment.appointment_time}\n`);
            } else {
                console.log(`${colors.red}✗ Failed to book appointment: ${aptData.error}${colors.reset}\n`);
            }
        }

        console.log(`${colors.blue}=====================================`);
        console.log('✓ All tests completed!');
        console.log(`=====================================\n${colors.reset}`);
        
        console.log('Frontend URL: http://localhost:8000');
        console.log('Test Login Credentials:');
        console.log('  Email: john@example.com');
        console.log('  Password: password123\n');

    } catch (error) {
        console.error(`${colors.red}Error: ${error.message}${colors.reset}`);
        console.error('Make sure:');
        console.error('1. Backend is running (npm start)');
        console.error('2. PostgreSQL is running');
        console.error('3. Database is initialized\n');
    }
}

// Run tests
testAPI();
