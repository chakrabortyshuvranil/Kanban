@echo off
REM Start script for Project Management MVP - Windows

echo.
echo 🚀 Starting Project Management MVP...
echo.

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not running. Please start Docker and try again.
    exit /b 1
)

REM Build the Docker image
echo 📦 Building Docker image...
docker build -t pm-app:latest .

REM Run the container
echo 🎯 Starting container...
docker run -d ^
    --name pm-app ^
    -p 8000:8000 ^
    --env-file .env ^
    pm-app:latest

echo.
echo ✅ Server started!
echo 🌐 Access the app at: http://localhost:8000
echo 💚 Health check: http://localhost:8000/api/health
echo.
echo To stop the server, run: scripts\stop.bat
echo.
pause
