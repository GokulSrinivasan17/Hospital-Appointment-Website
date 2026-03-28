const express = require('express');
const pg = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// PostgreSQL Connection Pool
const pool = new pg.Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'healthhub_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '0000',
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
});

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key_here_change_in_production');
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// ==================== USER ROUTES ====================

// Register User
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email, and password are required' });
        }

        // Check if user already exists
        const userExists = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const result = await pool.query(
            'INSERT INTO users (name, email, password, phone) VALUES ($1, $2, $3, $4) RETURNING id, name, email',
            [name, email, hashedPassword, phone]
        );

        // Generate token
        const token = jwt.sign(
            { id: result.rows[0].id, email: result.rows[0].email },
            process.env.JWT_SECRET || 'your_secret_key_here_change_in_production',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            user: result.rows[0],
            token
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login User
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Find user
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const user = result.rows[0];

        // Compare password
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET || 'your_secret_key_here_change_in_production',
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            user: { id: user.id, name: user.name, email: user.email },
            token
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ==================== APPOINTMENT ROUTES ====================

// Book Appointment
app.post('/api/appointments', verifyToken, async (req, res) => {
    try {
        const { doctor_name, specialty, appointment_date, appointment_time, patient_name, patient_email, patient_phone, reason } = req.body;
        const user_id = req.user.id;

        // Validate input
        if (!doctor_name || !appointment_date || !appointment_time) {
            return res.status(400).json({ error: 'Doctor name, date, and time are required' });
        }

        // Insert appointment
        const result = await pool.query(
            'INSERT INTO appointments (user_id, doctor_name, specialty, appointment_date, appointment_time, patient_name, patient_email, patient_phone, reason) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
            [user_id, doctor_name, specialty, appointment_date, appointment_time, patient_name, patient_email, patient_phone, reason]
        );

        res.status(201).json({
            message: 'Appointment booked successfully',
            appointment: result.rows[0]
        });
    } catch (error) {
        console.error('Appointment booking error:', error);
        res.status(500).json({ error: 'Failed to book appointment' });
    }
});

// Get User's Appointments
app.get('/api/appointments', verifyToken, async (req, res) => {
    try {
        const user_id = req.user.id;

        const result = await pool.query(
            'SELECT * FROM appointments WHERE user_id = $1 ORDER BY appointment_date DESC',
            [user_id]
        );

        res.json(result.rows);
    } catch (error) {
        console.error('Fetch appointments error:', error);
        res.status(500).json({ error: 'Failed to fetch appointments' });
    }
});

// Update Appointment Status
app.put('/api/appointments/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const user_id = req.user.id;

        // Validate status
        if (!['scheduled', 'completed', 'cancelled'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        // Update appointment
        const result = await pool.query(
            'UPDATE appointments SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
            [status, id, user_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({
            message: 'Appointment updated successfully',
            appointment: result.rows[0]
        });
    } catch (error) {
        console.error('Update appointment error:', error);
        res.status(500).json({ error: 'Failed to update appointment' });
    }
});

// Cancel Appointment
app.delete('/api/appointments/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;

        // Update appointment status to cancelled instead of deleting
        const result = await pool.query(
            'UPDATE appointments SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
            ['cancelled', id, user_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json({
            message: 'Appointment cancelled successfully',
            appointment: result.rows[0]
        });
    } catch (error) {
        console.error('Cancel appointment error:', error);
        res.status(500).json({ error: 'Failed to cancel appointment' });
    }
});

// Get All Doctors (for dropdown)
app.get('/api/doctors', async (req, res) => {
    try {
        const doctors = [
            {
                id: 1,
                name: 'Dr. Rajesh Kumar',
                specialty: 'Cardiology',
                experience: '12 years',
                availability: 'Mon-Fri, 9AM-5PM'
            },
            {
                id: 2,
                name: 'Dr. Priya Sharma',
                specialty: 'Neurology',
                experience: '10 years',
                availability: 'Tue-Sat, 10AM-6PM'
            },
            {
                id: 3,
                name: 'Dr. Arjun Patel',
                specialty: 'Orthopedics',
                experience: '15 years',
                availability: 'Mon-Thu, 8AM-4PM'
            },
            {
                id: 4,
                name: 'Dr. Neha Singh',
                specialty: 'Pediatrics',
                experience: '8 years',
                availability: 'Mon-Fri, 9AM-5PM'
            },
            {
                id: 5,
                name: 'Dr. Vikram Desai',
                specialty: 'Cardiology',
                experience: '18 years',
                availability: 'Wed-Sun, 11AM-7PM'
            },
            {
                id: 6,
                name: 'Dr. Anjali Gupta',
                specialty: 'Dermatology',
                experience: '9 years',
                availability: 'Mon-Sat, 10AM-6PM'
            }
        ];
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
});

// Health Check
app.get('/api/health', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ status: 'OK', time: result.rows[0] });
    } catch (error) {
        res.status(500).json({ status: 'ERROR', error: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 3000;

// Test database connection on startup
async function startServer() {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log('=====================================');
        console.log('✓ Connected to PostgreSQL Database');
        console.log('=====================================');
        console.log(`Database: ${process.env.DB_NAME || 'healthhub_db'}`);
        console.log(`Host: ${process.env.DB_HOST || 'localhost'}`);
        console.log(`Port: ${process.env.DB_PORT || 5432}`);
        console.log('');
        
        // Check tables exist
        const tables = await pool.query(`
            SELECT table_name FROM information_schema.tables 
            WHERE table_schema = 'public'
        `);
        console.log(`✓ Tables found: ${tables.rows.map(t => t.table_name).join(', ')}`);
        console.log('');
        
        console.log('API Endpoints:');
        console.log('- POST   /api/auth/register      - Register new user');
        console.log('- POST   /api/auth/login         - Login user');
        console.log('- POST   /api/appointments       - Book appointment (requires login)');
        console.log('- GET    /api/appointments       - Get user appointments (requires login)');
        console.log('- GET    /api/doctors            - Get list of doctors');
        console.log('- GET    /api/health             - Health check');
        console.log('');
        console.log(`=====================================`);
        console.log(`✓ Server running on http://localhost:${PORT}`);
        console.log(`✓ Frontend on http://localhost:8000`);
        console.log(`=====================================`);
        console.log('');
        
    } catch (error) {
        console.error('✗ Database Connection Failed!');
        console.error('Error:', error.message);
        console.error('');
        console.error('Troubleshooting:');
        console.error('1. Is PostgreSQL running?');
        console.error('2. Check .env file for correct credentials');
        console.error('3. Does database "healthhub_db" exist?');
        console.error('4. Have you run database.sql?');
        console.error('');
        console.error('Run this to setup database:');
        console.error('psql -U postgres -d healthhub_db -f database.sql');
        console.error('');
        process.exit(1);
    }
}

startServer();

app.listen(PORT, () => {
    // Server started
});
