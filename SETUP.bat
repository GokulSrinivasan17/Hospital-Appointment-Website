@echo off
REM HealthHub Hospital DBMS - Database Setup
REM This script initializes the PostgreSQL database with schema and sample data

cd /d "%~dp0"

echo =====================================
echo HealthHub - Database Setup
echo =====================================
echo.

REM Check if PostgreSQL is installed
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: PostgreSQL is not installed or not in PATH!
    echo Please download from https://www.postgresql.org/download/windows/
    echo.
    echo After installing PostgreSQL, add it to your PATH:
    echo Search Windows for "Environment Variables" ^> Edit system environment variables
    echo ^> Environment Variables ^> PATH ^> Add PostgreSQL bin folder
    echo Default path: C:\Program Files\PostgreSQL\15\bin (version may vary)
    pause
    exit /b 1
)

echo PostgreSQL found!
echo.
echo This script will:
echo 1. Create the database 'healthhub_db'
echo 2. Execute database.sql to create tables and add sample data
echo.
echo Make sure you have:
echo - PostgreSQL installed and running
echo - Your PostgreSQL password ready
echo.

set /p continue="Press Enter to continue or Q to quit: "
if /i "%continue%"=="Q" exit /b 0

echo.
echo Step 1: Creating database...
call psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'healthhub_db'" | find "1" >nul
if %ERRORLEVEL% EQU 0 (
    echo Database 'healthhub_db' already exists. Skipping creation.
) else (
    echo Creating new database 'healthhub_db'...
    call psql -U postgres -c "CREATE DATABASE healthhub_db;"
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to create database
        pause
        exit /b 1
    )
)

echo.
echo Step 2: Initializing database schema...
call psql -U postgres -d healthhub_db -f database.sql
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to execute database.sql
    echo Troubleshooting:
    echo - Check your PostgreSQL password in .env file
    echo - Make sure PostgreSQL service is running
    echo - Try running pgAdmin instead
    pause
    exit /b 1
)

echo.
echo =====================================
echo ✓ Database setup completed successfully!
echo =====================================
echo.
echo Next steps:
echo 1. Update .env file with your PostgreSQL password
echo 2. Run: npm install
echo 3. Run: npm start (to start the backend)
echo 4. Open http://localhost:8000 in your browser
echo.
echo Test Users:
echo - Email: john@example.com, Password: password123
echo - Email: jane@example.com, Password: password123
echo.
pause
