#!/bin/bash
# Start script for Project Management MVP - Linux

set -e

echo "🚀 Starting Project Management MVP..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Build the Docker image
echo "📦 Building Docker image..."
docker build -t pm-app:latest .

# Run the container
echo "🎯 Starting container..."
docker run -d \
    --name pm-app \
    -p 8000:8000 \
    --env-file .env \
    pm-app:latest

echo "✅ Server started!"
echo "🌐 Access the app at: http://localhost:8000"
echo "💚 Health check: http://localhost:8000/api/health"
echo ""
echo "To stop the server, run: ./scripts/stop.linux.sh"
