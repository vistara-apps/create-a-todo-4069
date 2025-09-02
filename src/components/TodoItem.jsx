import React, { useState } from 'react'
import { Check, X, Edit2, Calendar, Flag, Save } from 'lucide-react'

const TodoItem = ({ todo, onToggle, onDelete, onUpdate, style, categories, priorityLevels }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editCategory, setEditCategory] = useState(todo.category)
  const [editPriority, setEditPriority] = useState(todo.priority || 'medium')
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '')
  
  // Format due date for display
  const formatDueDate = (dateString) => {
    if (!dateString) return null
    
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    // Check if due date is today or tomorrow
    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    }
    
    // Otherwise format as MM/DD
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
  
  // Check if todo is overdue
  const isOverdue = () => {
    if (!todo.dueDate) return false
    
    const dueDate = new Date(todo.dueDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    return dueDate < today && !todo.completed
  }
  
  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, {
        text: editText.trim(),
        category: editCategory,
        priority: editPriority,
        dueDate: editDueDate || null
      })
      setIsEditing(false)
    }
  }
  
  const handleCancel = () => {
    setEditText(todo.text)
    setEditCategory(todo.category)
    setEditPriority(todo.priority || 'medium')
    setEditDueDate(todo.dueDate || '')
    setIsEditing(false)
  }
  
  // Get priority color
  const getPriorityColor = (priority) => {
    return priorityLevels[priority]?.color || priorityLevels.medium.color
  }
  
  return (
    <div 
      className={`glass-effect border border-white/20 rounded-xl p-4 animate-slide-up hover:border-white/30 transition-all duration-200 ${
        isOverdue() ? 'border-red-400/50' : ''
      }`}
      style={style}
    >
      {isEditing ? (
        // Edit mode
        <div className="space-y-3">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            autoFocus
          />
          
          {/* Category selection */}
          <div>
            <label className="block text-white/60 text-xs mb-1">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setEditCategory(editCategory?.id === cat.id ? null : cat)}
                  className={`px-2 py-1 rounded-full text-xs transition-all duration-200`}
                  style={{ 
                    backgroundColor: editCategory?.id === cat.id 
                      ? `rgba(${cat.color}, 0.7)` 
                      : `rgba(${cat.color}, 0.2)`,
                    color: editCategory?.id === cat.id 
                      ? 'white' 
                      : `rgba(255, 255, 255, 0.8)`
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Priority selection */}
          <div>
            <label className="block text-white/60 text-xs mb-1">Priority</label>
            <div className="flex gap-2">
              {Object.entries(priorityLevels).map(([key, { label, color }]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEditPriority(key)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-all duration-200`}
                  style={{ 
                    backgroundColor: editPriority === key 
                      ? `rgba(${color}, 0.7)` 
                      : `rgba(${color}, 0.2)`,
                    color: editPriority === key 
                      ? 'white' 
                      : `rgba(255, 255, 255, 0.8)`
                  }}
                >
                  <Flag size={12} />
                  {label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Due date selection */}
          <div>
            <label className="block text-white/60 text-xs mb-1" htmlFor={`due-date-${todo.id}`}>
              Due Date (optional)
            </label>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-white/60" />
              <input
                id={`due-date-${todo.id}`}
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="bg-white/10 border border-white/30 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={handleCancel}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-colors"
            >
              <X size={14} className="inline mr-1" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              <Save size={14} className="inline mr-1" />
              Save
            </button>
          </div>
        </div>
      ) : (
        // View mode
        <div>
          <div className="flex items-center gap-3">
            <button
              onClick={onToggle}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                todo.completed
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-white/40 hover:border-white/60'
              }`}
              aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
            >
              {todo.completed && <Check size={12} />}
            </button>
            
            <span 
              className={`flex-1 text-sm transition-all duration-200 ${
                todo.completed 
                  ? 'text-white/60 line-through' 
                  : 'text-white'
              }`}
            >
              {todo.text}
            </span>
            
            <button
              onClick={() => setIsEditing(true)}
              className="w-6 h-6 rounded-full bg-white/10 text-white/60 hover:bg-white/20 hover:text-white transition-all duration-200 flex items-center justify-center mr-1"
              aria-label="Edit todo"
            >
              <Edit2 size={12} />
            </button>
            
            <button
              onClick={onDelete}
              className="w-6 h-6 rounded-full bg-red-500/20 text-red-300 hover:bg-red-500/30 hover:text-red-200 transition-all duration-200 flex items-center justify-center"
              aria-label="Delete todo"
            >
              <X size={12} />
            </button>
          </div>
          
          {/* Metadata row */}
          <div className="flex items-center gap-3 mt-2 pl-8">
            {/* Category tag */}
            {todo.category && (
              <span 
                className="px-2 py-0.5 rounded-full text-xs"
                style={{ 
                  backgroundColor: `rgba(${todo.category.color}, 0.3)`,
                  color: 'white'
                }}
              >
                {todo.category.name}
              </span>
            )}
            
            {/* Priority indicator */}
            {todo.priority && (
              <span 
                className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                style={{ 
                  backgroundColor: `rgba(${getPriorityColor(todo.priority)}, 0.3)`,
                  color: 'white'
                }}
              >
                <Flag size={10} />
                {priorityLevels[todo.priority]?.label || 'Medium'}
              </span>
            )}
            
            {/* Due date */}
            {todo.dueDate && (
              <span 
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                  isOverdue() ? 'bg-red-500/30 text-red-100' : 'bg-white/10 text-white/80'
                }`}
              >
                <Calendar size={10} />
                {formatDueDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default TodoItem

