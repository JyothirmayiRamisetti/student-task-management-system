import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

const DeleteTask = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchTask()
  }, [id])

  const fetchTask = async () => {
    try {
      const response = await axios.get(`/api/tasks/${id}`)
      setTask(response.data)
    } catch (error) {
      console.error('Error fetching task:', error)
      alert('❌ Task not found!')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you absolutely sure you want to delete this task? This action cannot be undone!')) {
      return
    }

    setDeleting(true)

    try {
      await axios.delete(`/api/tasks/${id}`)
      alert('✅ Task deleted successfully!')
      navigate('/')
    } catch (error) {
      console.error('Error deleting task:', error)
      alert('❌ Failed to delete task. Please try again.')
      setDeleting(false)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200'
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200'
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Pending': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Study': return '📚'
      case 'Assignment': return '📝'
      case 'Project': return '🚀'
      case 'Exam': return '📊'
      default: return '📌'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      </div>
    )
  }

  if (!task) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full mb-4 animate-pulse">
          <span className="text-5xl">🗑️</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Delete Task</h2>
        <p className="text-gray-600">Are you sure you want to permanently remove this task?</p>
      </div>

      {/* Warning Banner */}
      <div className="card bg-gradient-to-r from-red-50 to-red-100 border-red-300 mb-6">
        <div className="flex items-start gap-4">
          <span className="text-4xl">⚠️</span>
          <div>
            <h3 className="text-xl font-bold text-red-800 mb-2">Warning: Permanent Action</h3>
            <p className="text-red-700">
              This action cannot be undone. Once deleted, this task and all its information will be permanently removed from the system.
            </p>
          </div>
        </div>
      </div>

      {/* Task Preview Card */}
      <div className="card border-2 border-red-200">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Task to be deleted:</h3>
        </div>

        <div className="space-y-5">
          {/* Title Section */}
          <div className="flex items-start justify-between flex-wrap gap-4 pb-5 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{getCategoryIcon(task.category)}</span>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{task.title}</h3>
                <p className="text-gray-600 text-sm mt-1">Category: {task.category}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getPriorityColor(task.priority)}`}>
                {task.priority} Priority
              </span>
              <span className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="text-sm font-semibold text-gray-500 uppercase mb-2">Description</h4>
              <p className="text-gray-800">{task.description}</p>
            </div>
          )}

          {/* Task Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {task.dueDate && (
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="text-sm font-semibold text-blue-600 uppercase mb-1">Due Date</h4>
                <p className="text-gray-800 font-semibold">
                  📅 {new Date(task.dueDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            )}

            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <h4 className="text-sm font-semibold text-purple-600 uppercase mb-1">Created On</h4>
              <p className="text-gray-800 font-semibold">
                🕐 {new Date(task.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="btn-danger flex-1"
        >
          {deleting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Deleting...
            </>
          ) : (
            <>
              🗑️ Yes, Delete This Task
            </>
          )}
        </button>
        <Link to={`/view/${id}`} className="btn-secondary flex-1">
          👁️ View Details Instead
        </Link>
        <Link to="/" className="btn-primary flex-1">
          ← No, Keep This Task
        </Link>
      </div>

      {/* Additional Info */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Task ID: {task.id}
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Need to make changes instead? <Link to={`/update/${id}`} className="text-blue-600 hover:underline">Edit this task</Link>
        </p>
      </div>
    </div>
  )
}

export default DeleteTask
