@echo off
echo 🚀 Starting Campus Resource Management System...
echo.

echo 📋 Checking dependencies...
if not exist "server\node_modules" (
    echo Installing server dependencies...
    cd server
    npm install
    cd ..
)

if not exist "client\node_modules" (
    echo Installing client dependencies...
    cd client
    npm install
    cd ..
)

echo ✅ Dependencies ready
echo.

echo 🔍 Testing MongoDB connection...
cd server
node -e "require('./db'); setTimeout(() => process.exit(0), 3000)"
if %errorlevel% neq 0 (
    echo ❌ MongoDB connection failed!
    echo 💡 Check your internet connection and MongoDB Atlas credentials
    pause
    exit /b 1
)

echo ✅ MongoDB connection successful
echo.

echo 🚀 Starting Server on port 5000...
start "Campus Resource Server" cmd /k "cd /d %cd% && npm start"

echo ⏳ Waiting for server to initialize...
timeout /t 8 /nobreak > nul

echo 🎨 Starting Client on port 5173...
cd ..\client
start "Campus Resource Client" cmd /k "cd /d %cd% && npm run dev"

echo.
echo 🎉 Campus Resource System is starting!
echo ================================
echo 🌐 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:5000
echo 📊 Health:   http://localhost:5000/health
echo.
echo 💡 Wait a moment for both services to fully load
echo 📖 Check the opened terminal windows for any errors
echo.
echo Press any key to close this window...
pause > nul