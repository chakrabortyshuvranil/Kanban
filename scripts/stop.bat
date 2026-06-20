@echo off
REM Stop script for Project Management MVP - Windows

echo.
echo 🛑 Stopping Project Management MVP...
echo.

REM Check if container is running
docker ps | find "pm-app" >nul
if errorlevel 1 (
    echo ⚠️  Container is not running.
    pause
    exit /b 0
)

REM Stop and remove the container
echo Stopping container...
docker stop pm-app
docker rm pm-app

echo.
echo ✅ Server stopped!
echo.
pause
