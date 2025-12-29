# 🎯 Application Architecture & Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT SIDE                           │
│                    (React + Vite + Tailwind)                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │   Home     │  │  AddTask   │  │ ViewTask   │            │
│  │ Dashboard  │  │    Form    │  │  Details   │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│                                                               │
│  ┌────────────┐  ┌────────────┐                            │
│  │ UpdateTask │  │ DeleteTask │                            │
│  │    Form    │  │  Confirm   │                            │
│  └────────────┘  └────────────┘                            │
│                                                               │
│         ▲                    │                                │
│         │    React Router    │                                │
│         │    Navigation      │                                │
│         ▼                    ▼                                │
│                                                               │
│         ┌──────────────────────┐                            │
│         │   Layout Component   │                            │
│         │  (Header + Footer)   │                            │
│         └──────────────────────┘                            │
│                     │                                         │
└─────────────────────┼─────────────────────────────────────┘
                      │
                   Axios HTTP
                      │
┌─────────────────────▼─────────────────────────────────────┐
│                     API LAYER                               │
│               http://localhost:5000/api                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  GET    /tasks          →  Fetch all tasks                  │
│  GET    /tasks/:id      →  Fetch single task                │
│  POST   /tasks          →  Create new task                  │
│  PUT    /tasks/:id      →  Update task                      │
│  DELETE /tasks/:id      →  Delete task                      │
│                                                               │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼─────────────────────────────────────┐
│                   SERVER SIDE                               │
│                 (Node.js + Express)                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────┐          │
│  │           Express Server                      │          │
│  │  • CORS Middleware                            │          │
│  │  • Body Parser                                │          │
│  │  • Route Handlers                             │          │
│  │  • Error Handling                             │          │
│  │  • Validation                                 │          │
│  └──────────────────┬───────────────────────────┘          │
│                     │                                         │
│  ┌──────────────────▼───────────────────────────┐          │
│  │      File System Operations                   │          │
│  │  • Read tasks.json                            │          │
│  │  • Write tasks.json                           │          │
│  │  • Ensure data directory exists               │          │
│  └──────────────────┬───────────────────────────┘          │
│                     │                                         │
└─────────────────────┼─────────────────────────────────────┘
                      │
┌─────────────────────▼─────────────────────────────────────┐
│                   DATA LAYER                                │
│              server/data/tasks.json                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  [                                                           │
│    {                                                         │
│      "id": "1704...",                                        │
│      "title": "Complete Assignment",                        │
│      "description": "Math homework chapter 5",              │
│      "dueDate": "2025-01-15",                               │
│      "priority": "High",                                     │
│      "status": "In Progress",                               │
│      "category": "Assignment",                              │
│      "createdAt": "2025-01-10T...",                         │
│      "updatedAt": "2025-01-10T..."                          │
│    }                                                         │
│  ]                                                           │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## User Flow Diagram

```
                    ┌──────────────┐
                    │  User Opens  │
                    │  Application │
                    └───────┬──────┘
                            │
                    ┌───────▼──────┐
                    │    Home/     │
                    │  Dashboard   │
                    │              │
                    │ • View Stats │
                    │ • Search     │
                    │ • Filter     │
                    │ • See Tasks  │
                    └──┬────┬───┬──┘
                       │    │   │
        ┌──────────────┘    │   └──────────────┐
        │                   │                   │
┌───────▼────────┐  ┌──────▼──────┐  ┌────────▼────────┐
│   Add New      │  │  Click Task │  │  Click Delete   │
│     Task       │  │    Card     │  │     Button      │
└───────┬────────┘  └──────┬──────┘  └────────┬────────┘
        │                   │                   │
┌───────▼────────┐  ┌──────▼──────┐  ┌────────▼────────┐
│   Fill Form    │  │  View Full  │  │  Confirm Delete │
│  • Title       │  │   Details   │  │   • Warning     │
│  • Description │  │             │  │   • Preview     │
│  • Due Date    │  │  Options:   │  │                 │
│  • Priority    │  │  • Edit     │  │  Delete or      │
│  • Status      │  │  • Delete   │  │  Cancel         │
│  • Category    │  └──────┬──────┘  └────────┬────────┘
└───────┬────────┘         │                   │
        │                  │                   │
        │            ┌─────▼─────┐             │
        │            │   Edit    │             │
        │            │   Task    │             │
        │            │           │             │
        │            │ Pre-filled│             │
        │            │   Form    │             │
        │            └─────┬─────┘             │
        │                  │                   │
        └──────────────────┼───────────────────┘
                           │
                    ┌──────▼──────┐
                    │   Success   │
                    │   Message   │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  Return to  │
                    │  Dashboard  │
                    └─────────────┘
```

## Component Hierarchy

```
App
│
└── Router
    │
    └── Layout
        ├── Header
        │   ├── Logo
        │   └── Navigation
        │
        ├── Main Content (Routes)
        │   │
        │   ├── Home (/)
        │   │   ├── Statistics Cards
        │   │   ├── Search & Filters
        │   │   └── Task Cards Grid
        │   │       └── Task Card
        │   │           ├── Priority Badge
        │   │           ├── Status Badge
        │   │           ├── Category Icon
        │   │           └── Action Buttons
        │   │
        │   ├── AddTask (/add)
        │   │   ├── Form
        │   │   │   ├── Title Input
        │   │   │   ├── Description Textarea
        │   │   │   ├── Due Date Picker
        │   │   │   ├── Priority Select
        │   │   │   ├── Status Select
        │   │   │   └── Category Radio Group
        │   │   └── Tips Section
        │   │
        │   ├── ViewTask (/view/:id)
        │   │   ├── Task Header
        │   │   ├── Details Grid
        │   │   └── Action Buttons
        │   │
        │   ├── UpdateTask (/update/:id)
        │   │   ├── Pre-filled Form
        │   │   └── Warning Notice
        │   │
        │   └── DeleteTask (/delete/:id)
        │       ├── Warning Banner
        │       ├── Task Preview
        │       └── Confirm Buttons
        │
        └── Footer
            └── Credits & Copyright
```

## Data Flow

### Create Task Flow
```
User Input → Form Validation → API POST Request → Server Validation
→ Generate ID & Timestamps → Save to JSON → Response → Update UI
→ Navigate to Home
```

### Read Tasks Flow
```
Page Load → API GET Request → Read JSON File → Parse Data
→ Send Response → Update State → Render UI
```

### Update Task Flow
```
Load Task → Pre-fill Form → User Edits → Validate → API PUT Request
→ Server Update → Update Timestamps → Save JSON → Response
→ Success Message → Navigate
```

### Delete Task Flow
```
Click Delete → Navigate to Delete Page → Show Preview → User Confirms
→ Browser Confirm → API DELETE Request → Find & Remove from Array
→ Save JSON → Response → Success Message → Navigate Home
```

## State Management

### Home Page State
```javascript
{
  tasks: [],          // All tasks from API
  loading: true,      // Loading indicator
  filter: 'all',      // Current filter
  searchTerm: ''      // Search input value
}
```

### Add/Update Task State
```javascript
{
  formData: {
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Pending',
    category: 'Other'
  },
  errors: {},         // Validation errors
  loading: false,     // Submission loading
  saving: false       // Save in progress
}
```

### View/Delete Task State
```javascript
{
  task: null,         // Single task object
  loading: true,      // Loading indicator
  deleting: false     // Delete in progress
}
```

## API Response Format

### Success Response
```json
{
  "message": "Task created successfully",
  "task": {
    "id": "1704567890123",
    "title": "Complete Assignment",
    "description": "Math homework",
    "dueDate": "2025-01-15",
    "priority": "High",
    "status": "Pending",
    "category": "Assignment",
    "createdAt": "2025-01-10T10:30:00.000Z",
    "updatedAt": "2025-01-10T10:30:00.000Z"
  }
}
```

### Error Response
```json
{
  "message": "Task title is required",
  "error": "Validation failed"
}
```

## Routing Structure

```
/                    → Home (Dashboard)
/add                 → Add New Task
/view/:id            → View Task Details
/update/:id          → Update Task
/delete/:id          → Delete Task Confirmation
```

## CSS Class Structure

### Utility Classes
- `btn-primary` - Primary action buttons
- `btn-secondary` - Secondary action buttons
- `btn-danger` - Delete/danger buttons
- `card` - Card container
- `input-field` - Form inputs
- `label` - Form labels

### Color System
- Primary: `blue-600` to `indigo-600`
- Success: `green-500` to `green-600`
- Warning: `yellow-500` to `amber-500`
- Danger: `red-500` to `red-600`
- Neutral: `gray-50` to `gray-900`

---

This architecture ensures:
✅ Clear separation of concerns
✅ Maintainable code structure
✅ Scalable design
✅ Easy debugging
✅ Professional organization
