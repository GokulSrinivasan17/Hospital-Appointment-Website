@echo off
REM HealthHub Hospital DBMS - Quick Start Script
REM This script starts both the Node.js backend and Python HTTP server

cd /d "%~dp0"

echo =====================================
echo HealthHub Hospital DBMS - Quick Start
echo =====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm packages are installed
if not exist "node_modules" (
    echo Installing npm packages...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to install npm packages
        pause
        exit /b 1
    )
)

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Python is not installed or not in PATH
    echo The frontend HTTP server will not start
    echo Please download from https://www.python.org/
    echo.
)

echo.
echo Starting services...
echo.

REM Start Node.js backend in a new window
echo Starting Node.js Backend Server on http://localhost:3000...
start "HealthHub Backend" cmd /k npm start

REM Wait a moment for backend to start
timeout /t 3

REM Start Python HTTP server in a new window
echo Starting Frontend Server on http://localhost:8000...
start "HealthHub Frontend" cmd /k python -m http.server 8000

echo.
echo =====================================
echo Services started successfully!
echo =====================================
echo.
echo Frontend:  http://localhost:8000
echo Backend:   http://localhost:3000
echo.
echo Make sure PostgreSQL is running before testing login/appointments!
echo.
echo To stop the services, close both command windows.
pause
