import React from 'react'
import { Check, X } from 'lucide-react'

const TodoItem = ({ todo, onToggle, onDelete, style }) => {
  return (
    <div 
      className="glass-effect border border-white/20 rounded-xl p-4 animate-slide-up hover:border-white/30 transition-all duration-200"
      style={style}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onToggle}
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-white/40 hover:border-white/60'
          }`}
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
          onClick={onDelete}
          className="w-6 h-6 rounded-full bg-red-500/20 text-red-300 hover:bg-red-500/30 hover:text-red-200 transition-all duration-200 flex items-center justify-center"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  )
}

export default TodoItem