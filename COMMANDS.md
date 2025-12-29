# 🔧 Helpful Commands Reference

## Installation Commands

### Initial Setup
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

## Development Commands

### Start Development Server
```bash
# Start both frontend and backend
npm run dev

# Start backend only
npm run server

# Start frontend only (from client folder)
cd client
npm run dev
```

## Build Commands

### Production Build
```bash
# Build frontend for production
cd client
npm run build

# Preview production build
npm run preview
```

## Start Production

```bash
# Start production server (after building)
npm start
```

## Git Commands

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit: Student Task Management System"
```

### Connect to GitHub
```bash
git remote add origin https://github.com/yourusername/student-task-manager.git
git branch -M main
git push -u origin main
```

### Regular Commits
```bash
git add .
git commit -m "Your commit message"
git push
```

## Troubleshooting Commands

### Clean Install
```bash
# Remove node_modules
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json

# Reinstall
npm install
cd client && npm install && cd ..
```

### Check Ports
```bash
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :3000
lsof -i :5000
```

### Kill Process on Port (Windows)
```bash
# Find PID first with netstat command above
taskkill /PID <PID> /F
```

### Kill Process on Port (Mac/Linux)
```bash
kill -9 $(lsof -ti:3000)
kill -9 $(lsof -ti:5000)
```

## Testing Commands

### Test Backend API
```bash
# Using curl (test GET all tasks)
curl http://localhost:5000/api/tasks

# Using curl (test POST create task)
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","priority":"High","status":"Pending","category":"Study"}'
```

## Package Management

### Update Dependencies
```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm update <package-name>
```

### Install New Package
```bash
# Backend dependency
npm install <package-name>

# Frontend dependency
cd client
npm install <package-name>
```

### Install Dev Dependency
```bash
npm install -D <package-name>
```

## Useful NPM Scripts

### View Available Scripts
```bash
npm run
```

### Scripts in This Project

**Root package.json:**
- `npm run dev` - Start both servers
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build frontend
- `npm start` - Start production server

**Client package.json:**
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Information

### View Dependency Tree
```bash
npm list
npm list --depth=0  # Top level only
```

### Check Node/NPM Version
```bash
node --version
npm --version
```

### View Package Info
```bash
npm info <package-name>
```

## File Operations

### Create Backup
```bash
# Create a backup of the entire project
cd ..
cp -r task-3 task-3-backup
```

### View Project Size
```bash
# Windows (PowerShell)
Get-ChildItem -Recurse | Measure-Object -Property Length -Sum

# Mac/Linux
du -sh .
```

## Deployment Commands

### Vercel Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Heroku Deployment
```bash
# Install Heroku CLI, then:
heroku login
heroku create your-app-name
git push heroku main
```

### Netlify Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy
```

## Quick Reference

### Ports Used
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- API Base: `http://localhost:5000/api`

### Important Endpoints
- GET `/api/tasks` - All tasks
- GET `/api/tasks/:id` - Single task
- POST `/api/tasks` - Create task
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task

### Key Files
- Backend: `server/index.js`
- Frontend Entry: `client/src/main.jsx`
- Main App: `client/src/App.jsx`
- Styles: `client/src/index.css`
- Data: `server/data/tasks.json`

## Environment Setup

### Recommended VS Code Extensions
```bash
# Install extensions via command line
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension bradlc.vscode-tailwindcss
```

## Performance Monitoring

### Check Build Size
```bash
cd client
npm run build
# Build size will be shown in terminal
```

### Analyze Bundle
```bash
cd client
npm install -D vite-plugin-bundle-analyzer
# Add to vite.config.js and run build
```

---

## Quick Start (Copy-Paste Ready)

```bash
# Complete setup from scratch
npm install && cd client && npm install && cd .. && npm run dev
```

## Emergency Reset

```bash
# Complete project reset
rm -rf node_modules client/node_modules package-lock.json client/package-lock.json
npm install
cd client && npm install && cd ..
npm run dev
```

---

**Tip**: Save this file for quick reference during development!
