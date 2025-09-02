import React, { useState } from 'react'
import { Plus, Calendar, Flag } from 'lucide-react'

const TodoInput = ({ onAddTodo, categories, priorityLevels }) => {
  const [text, setText] = useState('')
  const [showOptions, setShowOptions] = useState(false)
  const [category, setCategory] = useState(null)
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAddTodo({
        text: text.trim(),
        category: category,
        priority,
        dueDate: dueDate || null
      })
      
      // Reset form
      setText('')
      setShowOptions(false)
      setCategory(null)
      setPriority('medium')
      setDueDate('')
    }
  }
  
  const toggleOptions = () => {
    setShowOptions(!showOptions)
  }
  
  return (
    <form onSubmit={handleSubmit} className="animate-slide-up">
      <div className="gradient-border">
        <div className="gradient-border-inner p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a new todo..."
              className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 text-sm"
              aria-label="Todo text"
              autoFocus
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
              aria-label="Add todo"
            >
              <Plus size={16} />
            </button>
          </div>
          
          {/* Options toggle */}
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={toggleOptions}
              className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
              aria-expanded={showOptions}
              aria-controls="todo-options"
            >
              {showOptions ? 'Hide options' : 'Show options'}
            </button>
          </div>
          
          {/* Additional options */}
          {showOptions && (
            <div id="todo-options" className="mt-3 pt-3 border-t border-gray-100 space-y-3">
              {/* Category selection */}
              <div>
                <label className="block text-xs text-gray-500 mb-1">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(category?.id === cat.id ? null : cat)}
                      className={`px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                        category?.id === cat.id
                          ? 'text-white'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                      style={{ 
                        backgroundColor: category?.id === cat.id 
                          ? `rgba(${cat.color}, 0.7)` 
                          : `rgba(${cat.color}, 0.2)` 
                      }}
                      aria-pressed={category?.id === cat.id}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Priority selection */}
              <div>
                <label className="block text-xs text-gray-500 mb-1">Priority</label>
                <div className="flex gap-2">
                  {Object.entries(priorityLevels).map(([key, { label, color }]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPriority(key)}
                      className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                        priority === key
                          ? 'text-white'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                      style={{ 
                        backgroundColor: priority === key 
                          ? `rgba(${color}, 0.7)` 
                          : `rgba(${color}, 0.2)` 
                      }}
                      aria-pressed={priority === key}
                    >
                      <Flag size={12} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Due date selection */}
              <div>
                <label className="block text-xs text-gray-500 mb-1" htmlFor="due-date">
                  Due Date (optional)
                </label>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-gray-400" />
                  <input
                    id="due-date"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="bg-transparent border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  )
}

export default TodoInput

