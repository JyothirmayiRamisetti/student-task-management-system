import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

const UpdateTask = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Pending',
    category: 'Other'
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchTask()
  }, [id])

  const fetchTask = async () => {
    try {
      const response = await axios.get(`/api/tasks/${id}`)
      const task = response.data
      setFormData({
        title: task.title,
        description: task.description || '',
        dueDate: task.dueDate || '',
        priority: task.priority,
        status: task.status,
        category: task.category
      })
    } catch (error) {
      console.error('Error fetching task:', error)
      alert('❌ Task not found!')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validate = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required'
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Task title must be at least 3 characters'
    }
    
    if (formData.dueDate) {
      const selectedDate = new Date(formData.dueDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      if (selectedDate < today) {
        newErrors.dueDate = 'Due date cannot be in the past'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validate()) {
      return
    }
    
    setSaving(true)
    
    try {
      await axios.put(`/api/tasks/${id}`, formData)
      alert('✅ Task updated successfully!')
      navigate('/')
    } catch (error) {
      console.error('Error updating task:', error)
      alert('❌ Failed to update task. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-4">
          <span className="text-5xl">✏️</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Update Task</h2>
        <p className="text-gray-600">Modify task details to keep your information up to date</p>
      </div>

      {/* Form Card */}
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Task Title */}
          <div>
            <label className="label">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`input-field ${errors.title ? 'border-red-500' : ''}`}
              placeholder="e.g., Complete Math Assignment Chapter 5"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">⚠️ {errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="label">Task Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="input-field"
              placeholder="Add details about this task..."
            ></textarea>
          </div>

          {/* Due Date, Priority, Status in a grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Due Date */}
            <div>
              <label className="label">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className={`input-field ${errors.dueDate ? 'border-red-500' : ''}`}
              />
              {errors.dueDate && (
                <p className="text-red-500 text-sm mt-1">⚠️ {errors.dueDate}</p>
              )}
            </div>

            {/* Priority */}
            <div>
              <label className="label">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="input-field"
              >
                <option value="Low">🟢 Low</option>
                <option value="Medium">🟡 Medium</option>
                <option value="High">🔴 High</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="input-field"
              >
                <option value="Pending">⏳ Pending</option>
                <option value="In Progress">🚀 In Progress</option>
                <option value="Completed">✅ Completed</option>
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="label">Category</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {['Study', 'Assignment', 'Project', 'Exam', 'Other'].map(cat => (
                <label
                  key={cat}
                  className={`flex items-center justify-center gap-2 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    formData.category === cat
                      ? 'border-green-500 bg-green-50 text-green-700 font-semibold'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    checked={formData.category === cat}
                    onChange={handleChange}
                    className="hidden"
                  />
                  <span>
                    {cat === 'Study' && '📚'}
                    {cat === 'Assignment' && '📝'}
                    {cat === 'Project' && '🚀'}
                    {cat === 'Exam' && '📊'}
                    {cat === 'Other' && '📌'}
                  </span>
                  <span className="text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  💾 Save Changes
                </>
              )}
            </button>
            <Link to={`/view/${id}`} className="btn-secondary flex-1">
              👁️ View Details
            </Link>
            <Link to="/" className="btn-secondary flex-1">
              ❌ Cancel
            </Link>
          </div>
        </form>
      </div>

      {/* Warning Notice */}
      <div className="mt-8 card bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200">
        <div className="flex items-start gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <h3 className="font-bold text-lg text-gray-800 mb-1">Important Notice</h3>
            <p className="text-sm text-gray-700">
              Make sure all information is correct before saving. Changes will be applied immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpdateTask
