FROM node:26-slim AS frontend-builder

# Build frontend
WORKDIR /frontend
COPY frontend/package*.json .
RUN npm ci
COPY frontend/ .
RUN npm run build

# Backend stage
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install uv
RUN pip install uv

# Copy backend requirements
COPY backend/requirements.txt .

# Install dependencies using uv
RUN uv pip install --system -r requirements.txt

# Copy backend code
COPY backend/ ./backend/

# Copy static files from frontend build
COPY --from=frontend-builder /frontend/out ./backend/static

# Expose port
EXPOSE 8000

# Run the application
CMD ["python", "backend/main.py"]
