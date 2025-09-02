import React, { useState } from 'react'
import { Plus } from 'lucide-react'

const TodoInput = ({ onAddTodo }) => {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAddTodo(text)
      setText('')
    }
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
              autoFocus
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default TodoInput