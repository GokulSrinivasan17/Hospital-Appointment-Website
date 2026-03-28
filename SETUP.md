# PostgreSQL Setup Guide for HealthHub Hospital DBMS

## Prerequisites
- Node.js (v14+) - Download from https://nodejs.org/
- PostgreSQL (v12+) - Download from https://www.postgresql.org/download/windows/
- npm (comes with Node.js)

## Step 1: Install PostgreSQL

1. Download PostgreSQL installer for Windows from https://www.postgresql.org/download/windows/
2. Run the installer and follow the setup wizard
3. **Important:** Remember the password you set for the `postgres` user
4. During installation, keep the default port as `5432`
5. Complete the installation

## Step 2: Create the Database

1. Open **pgAdmin** (installed with PostgreSQL) or use the PostgreSQL command line
2. Using pgAdmin:
   - Open pgAdmin 4 (usually at `http://localhost:5050`)
   - Right-click on "Databases" → Create → Database
   - Enter database name: `healthhub_db`
   - Click Save

3. **Or** using PostgreSQL command line (psql):
   - Open Command Prompt
   - Run: `psql -U postgres`
   - Enter the password you set during installation
   - Run these commands:
   ```sql
   CREATE DATABASE healthhub_db;
   \c healthhub_db
   ```

## Step 3: Set Up the Backend

1. Open Command Prompt/PowerShell in the project folder:
   ```
   cd "c:\Users\darsh\OneDrive\OfficeMobile\Desktop\Hospital DBMS"
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Update `.env` file with your PostgreSQL credentials:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=healthhub_db
   DB_USER=postgres
   DB_PASSWORD=your_postgre_password_here
   JWT_SECRET=your_secret_key_change_in_production
   PORT=3000
   NODE_ENV=development
   ```

4. Initialize the database by running the SQL file:
   - Open pgAdmin or psql
   - Connect to `healthhub_db`
   - Open and execute the `database.sql` file:
     ```sql
     \c healthhub_db
     \i 'c:\Users\darsh\OneDrive\OfficeMobile\Desktop\Hospital DBMS\database.sql'
     ```

## Step 4: Start the Backend Server

1. In the project folder, run:
   ```
   npm start
   ```

2. You should see:
   ```
   Server running on http://localhost:3000
   ```

## Step 5: Run the Frontend

The frontend HTTP server is already running on `http://localhost:8000`. 

If not, open a new Command Prompt and run:
```
cd "c:\Users\darsh\OneDrive\OfficeMobile\Desktop\Hospital DBMS"
python -m http.server 8000
```

## Testing the Application

### Test Users (from database.sql):
- **Email:** john@example.com
- **Password:** password123

- **Email:** jane@example.com
- **Password:** password123

### API Endpoints:
- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - Login user
- **POST** `/api/appointments` - Book appointment (requires login)
- **GET** `/api/appointments` - Get user's appointments (requires login)
- **PUT** `/api/appointments/:id` - Update appointment status
- **DELETE** `/api/appointments/:id` - Cancel appointment
- **GET** `/api/doctors` - Get list of doctors
- **GET** `/api/health` - Check server health

## Troubleshooting

### "Cannot find module 'express'"
- Run: `npm install` again

### PostgreSQL Connection Error
- Check if PostgreSQL is running
- Verify credentials in `.env` file
- Ensure database `healthhub_db` exists

### Port Already in Use
- Change PORT in `.env` file to a different number (e.g., 3001)
- Frontend: change port in terminal command (e.g., `python -m http.server 8001`)

### Database Error on Startup
- Run the `database.sql` file again in pgAdmin/psql:
  ```sql
  \c healthhub_db
  \i 'path_to_database.sql'
  ```

## Project Structure
```
Hospital DBMS/
├── index.html              # Home page
├── login.html              # Login/Register page
├── doctors.html            # Doctors list with filters
├── appointments.html       # Book appointment (requires login)
├── dashboard.html          # View appointments (requires login)
├── styles.css              # Frontend styles
├── script.js               # Frontend logic with API calls
├── server.js               # Node.js/Express backend
├── database.sql            # PostgreSQL schema and sample data
├── package.json            # Node.js dependencies
├── .env                    # Environment variables
└── README.md               # Project documentation
```

## Features Implemented

✅ **User Authentication**
- Register new account
- Login with JWT tokens
- Secure password hashing (bcryptjs)

✅ **Appointments**
- Book appointment (requires login)
- View upcoming appointments
- View past appointments
- Cancel appointments
- Filter by doctor and date

✅ **Database**
- PostgreSQL relational database
- Users table with secure authentication
- Appointments table with foreign key relationships
- Proper indexing for performance

✅ **API Security**
- JWT token-based authentication
- Protected endpoints
- Validated input data
- Error handling

## Notes

- Users must login before booking appointments
- All appointments are stored in the PostgreSQL database
- JWT tokens expire after 7 days (can be configured in .env)
- Passwords are securely hashed using bcryptjs
