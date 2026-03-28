-- Drop existing tables if they exist (for fresh setup)
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Create Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Appointments Table
CREATE TABLE appointments (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    doctor_name VARCHAR(100) NOT NULL,
    specialty VARCHAR(50) NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    patient_name VARCHAR(100) NOT NULL,
    patient_email VARCHAR(100) NOT NULL,
    patient_phone VARCHAR(15) NOT NULL,
    reason VARCHAR(255),
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes for faster queries
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_appointments_user_id ON appointments(user_id);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);

-- Insert Sample Users (password: password123)
-- Hash generated using bcryptjs with salt rounds 10
INSERT INTO users (name, email, password, phone) VALUES
('John Doe', 'john@example.com', '$2a$10$pPIwYf1B23SNvHVP6XwWv.YmSkmABtp/WTi7NjtyzzAblVnel3F.G', '9876543210'),
('Jane Smith', 'jane@example.com', '$2a$10$pPIwYf1B23SNvHVP6XwWv.YmSkmABtp/WTi7NjtyzzAblVnel3F.G', '8765432109');

-- Insert Sample Appointments
INSERT INTO appointments (user_id, doctor_name, specialty, appointment_date, appointment_time, patient_name, patient_email, patient_phone, reason, status) VALUES
(1, 'Dr. Rajesh Kumar', 'Cardiology', '2026-03-28', '14:00:00', 'John Doe', 'john@example.com', '9876543210', 'Heart checkup', 'scheduled'),
(1, 'Dr. Priya Sharma', 'Neurology', '2026-03-15', '15:30:00', 'John Doe', 'john@example.com', '9876543210', 'Neurology consultation', 'completed');
