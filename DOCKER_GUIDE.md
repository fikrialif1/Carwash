# 🐳 Docker Setup Guide

## Prerequisites

1. **Install Docker Desktop**
   - Download: https://www.docker.com/products/docker-desktop
   - Install & restart computer

2. **Verify Installation**
   ```bash
   docker --version
   docker-compose --version
   ```

---

## 🚀 Quick Start dengan Docker

### Step 1: Start MySQL + Backend dengan Docker

```bash
# Dari root folder project
docker-compose up --build
```

**Expected Output:**

```
✓ mysql is healthy
✓ backend running on port 5000
✓ Database initialized
```

### Step 2: Start Frontend (Terminal Baru)

```bash
cd frontend
npm run dev
```

### Step 3: Buka Browser

```
http://localhost:5173
```

---

## 📋 Docker Commands

### Start Services

```bash
# Build & start semua services (MySQL + Backend)
docker-compose up --build

# Start in background
docker-compose up -d

# Start tanpa rebuild
docker-compose up
```

### Stop Services

```bash
# Stop semua
docker-compose down

# Stop & delete volumes (clean)
docker-compose down -v
```

### Lihat Logs

```bash
# Lihat semua logs
docker-compose logs

# Follow logs (real-time)
docker-compose logs -f

# Lihat logs backend saja
docker-compose logs -f backend

# Lihat logs MySQL saja
docker-compose logs -f mysql
```

### Shell Access

```bash
# Connect ke backend container
docker-compose exec backend sh

# Connect ke MySQL container
docker-compose exec mysql mysql -u root -proot carwash_db
```

---

## 📊 What's Included

### docker-compose.yml

```yaml
services:
  mysql:
    - Image: mysql:8.0
    - Port: 3306
    - Auto-init database dengan database.sql
    - Health check enabled

  backend:
    - Build dari Dockerfile
    - Port: 5000
    - Depends on: MySQL
    - Auto-restart on changes
```

### Dockerfile

```
- Base image: node:18-alpine
- Install dependencies: npm install
- Copy source: src/
- Port: 5000
- Command: npm run dev
```

---

## ✅ Advantages vs Local Setup

| Aspect           | Docker        | Local          |
| ---------------- | ------------- | -------------- |
| MySQL Install    | ❌ Not needed | ✅ Required    |
| Environment      | 🐳 Isolated   | 🖥️ Shared      |
| Port Conflicts   | ❌ Unlikely   | ✅ Possible    |
| Setup Time       | ⚡ 2 minutes  | ⏱️ 15+ minutes |
| Consistency      | ✅ 100%       | ⚠️ Varies      |
| Production Ready | ✅ Yes        | ⚠️ Maybe       |

---

## 🔧 Troubleshooting

### Error: "Docker daemon not running"

```bash
# Start Docker Desktop (GUI)
# Atau restart PowerShell
```

### Error: "Port 3306 already in use"

```bash
# Kill existing MySQL
docker-compose down -v

# Or change port in docker-compose.yml:
# ports:
#   - "3307:3306"  (change 3306 to 3307)
```

### Error: "Cannot connect to backend"

```bash
# Check if backend is running
docker-compose ps

# If not running:
docker-compose logs backend

# Restart:
docker-compose restart backend
```

### Database not initialized

```bash
# Check MySQL logs
docker-compose logs mysql

# Manually import database
docker-compose exec mysql mysql -u root -proot carwash_db < database.sql
```

---

## 📝 Files Created

```
project/
├── Dockerfile                 # Backend container definition
├── docker-compose.yml         # Services orchestration
└── DOCKER_GUIDE.md           # This file
```

---

## 🔄 Development Workflow

### With Docker

```bash
# Terminal 1 - Start all services
docker-compose up

# Terminal 2 - Start frontend
cd frontend && npm run dev

# Edit code in any service - auto-reload thanks to volumes
```

### Hot Reload Configured

✅ Backend code changes auto-reload (thanks to nodemon)  
✅ Frontend code changes auto-reload (thanks to Vite)  
✅ MySQL data persists (volume: mysql_data)

---

## 📦 Building for Production

```bash
# Build production image
docker build -t carwash-backend:latest .

# Push to Docker Hub (optional)
docker tag carwash-backend:latest username/carwash-backend:latest
docker push username/carwash-backend:latest

# Deploy to cloud (Heroku, AWS, etc)
# Use the image from Docker Hub
```

---

## 🌐 Environment Variables (Docker)

```yaml
DB_HOST: mysql # Docker service name (not localhost)
DB_USER: root
DB_PASSWORD: root # From docker-compose.yml
DB_NAME: carwash_db
DB_PORT: 3306
JWT_SECRET: your_jwt_secret_key_change_this
PORT: 5000
NODE_ENV: development
```

---

## ✨ Features

✅ MySQL auto-initialize dengan database.sql  
✅ Health checks untuk MySQL  
✅ Auto-restart backend on code changes  
✅ Persistent MySQL data (volume)  
✅ Easy cleanup (docker-compose down -v)  
✅ Production-ready setup  
✅ Environment isolation

---

## 📚 Useful Docker References

- Docker Docs: https://docs.docker.com
- Docker Compose: https://docs.docker.com/compose
- MySQL Docker: https://hub.docker.com/_/mysql
- Node Docker: https://hub.docker.com/_/node

---

## 🎯 Next Steps

1. Install Docker Desktop
2. Run: `docker-compose up --build`
3. Wait for: "backend running"
4. Start frontend: `npm run dev`
5. Open: http://localhost:5173

---

**Happy containerizing! 🐳**
