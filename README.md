# 📚 Student Task Management System

A modern, beautiful, and user-friendly web application designed to help students manage their academic tasks effectively. Built with React, Tailwind CSS, and Express.

![Student Task Manager](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node](https://img.shields.io/badge/Node-Express-green)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.3.6-38bdf8)

## 🌟 Features

### Core Functionality
- ✅ **Create Tasks** - Add new academic tasks with detailed information
- 📋 **View All Tasks** - Beautiful dashboard with statistics and filters
- 👁️ **View Task Details** - Comprehensive view of individual tasks
- ✏️ **Update Tasks** - Edit existing task information
- 🗑️ **Delete Tasks** - Remove tasks with confirmation safeguards

### User Experience
- 🎨 **Modern UI/UX** - Clean, gradient-based design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🔍 **Search & Filter** - Find tasks quickly with search and status filters
- 📊 **Dashboard Statistics** - Visual overview of task completion status
- ✨ **Smooth Transitions** - Polished animations and hover effects
- 🎯 **Intuitive Navigation** - Clear routing between all pages

### Task Management
- 📝 **Task Title & Description** - Detailed task information
- 📅 **Due Date Tracking** - Keep track of deadlines
- 🎨 **Priority Levels** - High, Medium, Low priority settings
- 📊 **Status Updates** - Pending, In Progress, Completed states
- 📚 **Categories** - Study, Assignment, Project, Exam, Other
- ⏰ **Timestamps** - Track creation and update times

### Technical Features
- ✅ **Form Validation** - Client-side validation with helpful error messages
- 🔄 **Real-time Updates** - Instant data synchronization
- 🎭 **Loading States** - Beautiful loading animations
- 💾 **Persistent Storage** - JSON-based data persistence
- 🚀 **RESTful API** - Clean API architecture
- 🛡️ **Error Handling** - Comprehensive error handling and user feedback

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - Modern JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling for blazing-fast development
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Router v6** - Declarative routing for React applications
- **Axios** - Promise-based HTTP client for API requests

### Backend
- **Node.js** - JavaScript runtime for server-side development
- **Express** - Fast, minimalist web framework for Node.js
- **CORS** - Cross-Origin Resource Sharing middleware
- **Body Parser** - Request body parsing middleware

### Storage
- **JSON File System** - Simple, reliable file-based storage (no database setup required)

### Development Tools
- **Concurrently** - Run multiple commands simultaneously
- **PostCSS** - CSS transformation tool
- **Autoprefixer** - Automatic CSS vendor prefixing

## 📸 Screenshots

### Dashboard View
![Dashboard](./screenshots/dashboard.png)
*Modern dashboard with task statistics, search, and filters*

### Add Task
![Add Task](./screenshots/add-task.png)
*Beautiful form with validation and helpful tips*

### View Task Details
![View Task](./screenshots/view-task.png)
*Comprehensive task information display*

### Update Task
![Update Task](./screenshots/update-task.png)
*Easy-to-use task editing interface*

### Delete Task
![Delete Task](./screenshots/delete-task.png)
*Safe deletion with confirmation and task preview*

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/student-task-manager.git
   cd student-task-manager
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend dev server on `http://localhost:3000`

5. **Open your browser**
   Navigate to `http://localhost:3000` to see the application!

## 📁 Project Structure

```
student-task-manager/
├── client/                      # Frontend React application
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   └── Layout.jsx       # Main layout with header/footer
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx         # Dashboard/All tasks view
│   │   │   ├── AddTask.jsx      # Create new task page
│   │   │   ├── ViewTask.jsx     # Task details page
│   │   │   ├── UpdateTask.jsx   # Edit task page
│   │   │   └── DeleteTask.jsx   # Delete confirmation page
│   │   ├── App.jsx              # Main App component with routing
│   │   ├── main.jsx             # Application entry point
│   │   └── index.css            # Global styles and Tailwind config
│   ├── index.html               # HTML template
│   ├── package.json             # Frontend dependencies
│   ├── vite.config.js           # Vite configuration
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   └── postcss.config.js        # PostCSS configuration
├── server/                      # Backend Express application
│   ├── data/                    # Data storage
│   │   └── tasks.json           # Tasks database file
│   └── index.js                 # Express server and API routes
├── package.json                 # Root dependencies and scripts
├── .gitignore                   # Git ignore rules
└── README.md                    # Project documentation
```

## 🔌 API Endpoints

### GET /api/tasks
Retrieve all tasks
- **Response:** Array of task objects

### GET /api/tasks/:id
Get a specific task by ID
- **Parameters:** `id` - Task ID
- **Response:** Task object

### POST /api/tasks
Create a new task
- **Body:** Task object (title, description, dueDate, priority, status, category)
- **Response:** Created task object with success message

### PUT /api/tasks/:id
Update an existing task
- **Parameters:** `id` - Task ID
- **Body:** Updated task object
- **Response:** Updated task object with success message

### DELETE /api/tasks/:id
Delete a task
- **Parameters:** `id` - Task ID
- **Response:** Deleted task object with success message

## 🎯 Task Object Schema

```javascript
{
  id: "string",              // Unique identifier (timestamp-based)
  title: "string",           // Task title (required, min 3 chars)
  description: "string",     // Detailed description (optional)
  dueDate: "string",         // ISO date string (optional)
  priority: "string",        // "Low" | "Medium" | "High"
  status: "string",          // "Pending" | "In Progress" | "Completed"
  category: "string",        // "Study" | "Assignment" | "Project" | "Exam" | "Other"
  createdAt: "string",       // ISO timestamp
  updatedAt: "string"        // ISO timestamp
}
```

## 🎨 Design Highlights

### Color Scheme
- Primary: Blue/Indigo gradient (`from-blue-600 to-indigo-600`)
- Background: Soft multi-color gradient (`from-blue-50 via-indigo-50 to-purple-50`)
- Accents: Context-based colors (success, warning, danger)

### Typography
- Font Family: Inter (Google Fonts)
- Font Weights: 300-700 for visual hierarchy

### Components
- Cards with shadow and hover effects
- Gradient buttons with smooth transitions
- Custom input fields with focus states
- Responsive grid layouts
- Mobile-first design approach

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

All pages are optimized for these breakpoints with appropriate layouts and touch-friendly interactions.

## 🔒 Validation Rules

### Task Creation/Update
- Title: Required, minimum 3 characters
- Due Date: Cannot be in the past
- All fields have appropriate type validation
- Real-time error feedback

## 🚀 Deployment

### Build for Production

1. **Build the client**
   ```bash
   cd client
   npm run build
   cd ..
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

The built files will be in `client/dist/` and served by the Express server.

### Deploy to GitHub

1. **Initialize Git (if not already done)**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Student Task Management System"
   ```

2. **Create a new repository on GitHub**

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/yourusername/student-task-manager.git
   git branch -M main
   git push -u origin main
   ```

### Deploy to Hosting Services

This application can be easily deployed to:
- **Vercel** - Zero-config deployment for frontend and backend
- **Netlify** - Great for static frontend with serverless functions
- **Heroku** - Full-stack application deployment
- **Railway** - Modern deployment platform
- **Render** - Free hosting for web services

## 🛣️ Roadmap

Future enhancements that could be added:
- [ ] User authentication and multi-user support
- [ ] Task attachments and file uploads
- [ ] Email/push notifications for due dates
- [ ] Calendar view integration
- [ ] Dark mode support
- [ ] Export tasks to PDF/CSV
- [ ] Task collaboration and sharing
- [ ] Tags and advanced filtering
- [ ] Recurring tasks
- [ ] Mobile app version

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ by a passionate developer

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS approach
- The open-source community for inspiration and tools

## 📞 Support

If you have any questions or need help, please open an issue in the GitHub repository.

---

**Happy Task Managing! 📚✨**

Made with passion for students who want to stay organized and succeed in their academic journey.
