# 🚀 Quick Setup Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14 or higher)
- [ ] npm installed (comes with Node.js)
- [ ] Git installed (for cloning)

## Installation Steps

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start server
npm start
```

**Expected Output:**
```
✅ Server started on http://localhost:5000
📦 Using Fake Store API: https://fakestoreapi.com/products
💾 User data persistence enabled
```

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
```

The browser will automatically open at `http://localhost:3000`

## Verification

1. **Backend Health Check**: Visit `http://localhost:5000/api/health`
   - Should return: `{"success":true,"message":"Server is healthy"}`

2. **Frontend**: Should show products page with items from Fake Store API

## Troubleshooting

### Port 5000 already in use?
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

### Port 3000 already in use?
React will automatically ask to use a different port (usually 3001).

### Dependencies not installing?
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## Project Structure Overview

```
Mock Cart Assignment/
├── backend/          # Node.js/Express server
│   ├── server.js     # Main server file
│   └── data/         # Database files
│
└── frontend/         # React application
    └── src/          # React source code
```

## Stopping the Servers

- Press `Ctrl + C` in each terminal window to stop the servers.

---

**Need help?** Check the main README.md for detailed documentation.

