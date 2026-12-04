@echo off
title DecentraX Launcher - Bharat Electronics Limited (SIH26125)
color 0A
cd /d "%~dp0"

echo ===============================================================================
echo                DecentraX - Bharat Electronics Limited (BEL)
echo    Blockchain Platform for Identity, Access Control & Asset Management
echo                      SIH 2026 Problem Statement: SIH26125
echo ===============================================================================
echo.

:: 1. Check for Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is not installed or not in PATH!
    echo Please install Node.js from https://nodejs.org/ before running DecentraX.
    pause
    exit /b 1
)

:: 2. Check and Install Backend Dependencies
if not exist "backend\node_modules" (
    echo [INFO] Installing Backend dependencies...
    cd backend
    call npm install
    cd ..
    echo [OK] Backend dependencies installed.
    echo.
)

:: 3. Check and Install Frontend Dependencies
if not exist "frontend\node_modules" (
    echo [INFO] Installing Frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo [OK] Frontend dependencies installed.
    echo.
)

:: 4. Start Backend Server (Port 5000)
echo [1/3] Starting DecentraX Backend API & IPFS Gateway on port 5000...
start "DecentraX Backend [Port 5000]" cmd /k "cd /d "%~dp0backend" && title DecentraX Backend [Port 5000] && npm start"

:: 5. Start Frontend Dev Server (Port 3000)
echo [2/3] Starting DecentraX Frontend UI on port 3000...
start "DecentraX Frontend [Port 3000]" cmd /k "cd /d "%~dp0frontend" && title DecentraX Frontend [Port 3000] && npm run dev"

:: 6. Wait for servers to spin up and launch browser
echo [3/3] Waiting for services to initialize...
timeout /t 3 /nobreak >nul

echo [INFO] Launching DecentraX Dashboard in your default browser...
start http://localhost:3000

echo.
echo ===============================================================================
echo                         DecentraX Services Running!
echo ===============================================================================
echo   - Frontend Portal:    http://localhost:3000
echo   - Backend API:        http://localhost:5000/api/health
echo   - Blockchain Network: Polygon Amoy Testnet (Chain ID 80002)
echo.
echo   Keep the command windows open while testing DecentraX.
echo   To stop the application, simply close the respective command windows.
echo ===============================================================================
echo.
pause
