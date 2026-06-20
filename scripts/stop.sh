#!/bin/bash
# Stop script for Project Management MVP - macOS

set -e

echo "🛑 Stopping Project Management MVP..."

# Check if container is running
if docker ps | grep -q pm-app; then
    echo "Stopping container..."
    docker stop pm-app
    docker rm pm-app
    echo "✅ Server stopped!"
else
    echo "⚠️  Container is not running."
fi
