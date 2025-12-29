import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

const ViewTask = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)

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
        <div className="inline-block p-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-4">
          <span className="text-5xl">👁️</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Task Details</h2>
        <p className="text-gray-600">Complete information about this task</p>
      </div>

      {/* Task Card */}
      <div className="card space-y-6">
        {/* Title Section */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{getCategoryIcon(task.category)}</span>
              <h3 className="text-3xl font-bold text-gray-800">{task.title}</h3>
            </div>
            <div className="flex gap-2">
              <span className={`px-4 py-2 rounded-lg text-sm font-semibold border ${getPriorityColor(task.priority)}`}>
                {task.priority} Priority
              </span>
              <span className={`px-4 py-2 rounded-lg text-sm font-semibold border ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Description */}
          <div className="md:col-span-2">
            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
              <h4 className="text-sm font-semibold text-gray-500 uppercase mb-2">Description</h4>
              <p className="text-gray-800 text-lg">
                {task.description || <span className="text-gray-400 italic">No description provided</span>}
              </p>
            </div>
          </div>

          {/* Category */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-5 border border-purple-200">
            <h4 className="text-sm font-semibold text-purple-600 uppercase mb-2">Category</h4>
            <p className="text-gray-800 text-xl font-semibold flex items-center gap-2">
              {getCategoryIcon(task.category)} {task.category}
            </p>
          </div>

          {/* Due Date */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-5 border border-blue-200">
            <h4 className="text-sm font-semibold text-blue-600 uppercase mb-2">Due Date</h4>
            <p className="text-gray-800 text-xl font-semibold">
              {task.dueDate ? (
                <>
                  📅 {new Date(task.dueDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </>
              ) : (
                <span className="text-gray-400 italic">No due date</span>
              )}
            </p>
          </div>

          {/* Created Date */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-5 border border-green-200">
            <h4 className="text-sm font-semibold text-green-600 uppercase mb-2">Created On</h4>
            <p className="text-gray-800 text-xl font-semibold">
              🕐 {new Date(task.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
          </div>

          {/* Last Updated */}
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-5 border border-yellow-200">
            <h4 className="text-sm font-semibold text-yellow-600 uppercase mb-2">Last Updated</h4>
            <p className="text-gray-800 text-xl font-semibold">
              ⏱️ {new Date(task.updatedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
          <Link to={`/update/${task.id}`} className="btn-primary flex-1">
            ✏️ Edit Task
          </Link>
          <Link to={`/delete/${task.id}`} className="btn-danger flex-1">
            🗑️ Delete Task
          </Link>
          <Link to="/" className="btn-secondary flex-1">
            ← Back to All Tasks
          </Link>
        </div>
      </div>

      {/* Task ID Info */}
      <div className="mt-6 text-center text-sm text-gray-500">
        Task ID: {task.id}
      </div>
    </div>
  )
}

export default ViewTask
