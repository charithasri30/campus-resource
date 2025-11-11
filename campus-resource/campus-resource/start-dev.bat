@echo off
echo Starting Campus Resource Management System...
echo.

echo Starting MongoDB connection test...
cd server
node -e "require('./db'); setTimeout(() => process.exit(0), 3000)"
if %errorlevel% neq 0 (
    echo MongoDB connection failed!
    pause
    exit /b 1
)

echo.
echo Starting Server...
start "Campus Resource Server" cmd /k "cd /d %cd% && npm start"

echo.
echo Waiting for server to start...
timeout /t 5 /nobreak > nul

echo.
echo Starting Client...
cd ..\client
start "Campus Resource Client" cmd /k "cd /d %cd% && npm run dev"

echo.
echo ✅ Both server and client are starting...
echo 🌐 Server: http://localhost:5000
echo 🌐 Client: http://localhost:5173
echo.
echo Press any key to exit...
pause > nul