import React from 'react'
import TodoItem from './TodoItem'

const TodoList = ({ todos, onToggleTodo, onDeleteTodo }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="text-white/60 text-lg mb-2">📝</div>
        <p className="text-white/80 text-sm">No todos yet. Add one above!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3 animate-fade-in">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => onToggleTodo(todo.id)}
          onDelete={() => onDeleteTodo(todo.id)}
          style={{ animationDelay: `${index * 0.1}s` }}
        />
      ))}
    </div>
  )
}

export default TodoList