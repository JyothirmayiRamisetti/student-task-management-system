# 🚀 Quick Setup Guide

## Step-by-Step Installation

### 1. Install Root Dependencies
```bash
npm install
```

This installs:
- express
- cors
- body-parser
- concurrently

### 2. Install Client Dependencies
```bash
cd client
npm install
```

This installs:
- React and React DOM
- Vite
- Tailwind CSS
- React Router
- Axios

### 3. Return to Root Directory
```bash
cd ..
```

### 4. Start the Application
```bash
npm run dev
```

This command will:
- Start the Express backend server on port 5000
- Start the Vite development server on port 3000
- Open your browser automatically (or manually go to http://localhost:3000)

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:

**For Backend (port 5000):**
1. Open `server/index.js`
2. Change `const PORT = 5000` to another port (e.g., 5001)

**For Frontend (port 3000):**
1. Open `client/vite.config.js`
2. Modify the port in the server config

### Node Modules Error
If you get module errors:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json

# Reinstall
npm install
cd client && npm install && cd ..
```

### Build Errors
If Tailwind CSS is not working:
```bash
cd client
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
cd ..
```

## Production Build

### Build the Client
```bash
cd client
npm run build
cd ..
```

### Start Production Server
```bash
npm start
```

The application will be available at http://localhost:5000

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Changes in React files auto-reload
- Backend: Restart the server to see changes

### Adding New Dependencies

**Frontend:**
```bash
cd client
npm install <package-name>
```

**Backend:**
```bash
npm install <package-name>
```

### Database
Tasks are stored in `server/data/tasks.json`. This file is automatically created on first run.

## Next Steps

1. ✅ Install dependencies
2. ✅ Start the application
3. ✅ Open http://localhost:3000
4. ✅ Create your first task!
5. ✅ Take screenshots for the README
6. ✅ Push to GitHub
7. ✅ Deploy to production

## Need Help?

Check the main README.md for detailed documentation or open an issue on GitHub.

Happy coding! 🎉
