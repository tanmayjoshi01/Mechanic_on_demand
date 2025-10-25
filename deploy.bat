@echo off
REM Mechanic On Demand - Docker Deployment Script for Windows

echo 🐳 Starting Mechanic On Demand Deployment...

REM Stop existing containers
echo 🛑 Stopping existing containers...
docker-compose down

REM Remove old images (optional)
echo 🧹 Cleaning up old images...
docker-compose down --rmi all

REM Build and start services
echo 🔨 Building and starting services...
docker-compose up --build -d

REM Wait for services to be ready
echo ⏳ Waiting for services to start...
timeout /t 30 /nobreak > nul

REM Check service health
echo 🏥 Checking service health...
docker-compose ps

REM Show logs
echo 📋 Recent logs:
docker-compose logs --tail=50

echo ✅ Deployment complete!
echo 🌐 Frontend: http://localhost
echo 🔧 Backend API: http://localhost:8080/api
echo 🗄️  Database Admin: http://localhost:8081
echo.
echo 📊 To view logs: docker-compose logs -f
echo 🛑 To stop: docker-compose down

pause

