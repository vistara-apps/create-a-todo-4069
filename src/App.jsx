import React, { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import TodoStats from './components/TodoStats'
import FloatingElements from './components/FloatingElements'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import ExportImportButtons from './components/ExportImportButtons'
import { Toast, TOAST_TYPES } from './components/Toast'
import ErrorBoundary from './components/ErrorBoundary'
import LoginForm from './components/auth/LoginForm'
import RegisterForm from './components/auth/RegisterForm'
import UserProfile from './components/auth/UserProfile'
import { AuthProvider, useAuth } from './context/AuthContext'
import { todoService } from './services/todoService'
import { exportTodos, importTodos, mergeTodos } from './utils/exportImport'
import { Calendar, Clock, Flag } from 'lucide-react'

// Default categories with color values
const DEFAULT_CATEGORIES = [
  { id: 'work', name: 'Work', color: '59, 130, 246' },
  { id: 'personal', name: 'Personal', color: '249, 115, 22' },
  { id: 'shopping', name: 'Shopping', color: '236, 72, 153' },
  { id: 'health', name: 'Health', color: '16, 185, 129' }
]

// Priority levels with their display properties
const PRIORITY_LEVELS = {
  low: { label: 'Low', color: '16, 185, 129' },
  medium: { label: 'Medium', color: '249, 115, 22' },
  high: { label: 'High', color: '239, 68, 68' }
}

function TodoApp() {
  const [todos, setTodos] = useState([])
  const [filteredTodos, setFilteredTodos] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [toast, setToast] = useState(null)
  const { user, logout, updateProfile } = useAuth()

  // Load todos from service on component mount
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const loadedTodos = await todoService.getTodos()
        setTodos(loadedTodos)
      } catch (error) {
        showToast('Failed to load todos', TOAST_TYPES.ERROR)
      }
    }
    
    loadTodos()
  }, [])

  // Apply filters whenever todos, search term, or category changes
  useEffect(() => {
    let result = [...todos]
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(todo => 
        todo.text.toLowerCase().includes(term)
      )
    }
    
    // Apply category filter
    if (selectedCategory) {
      result = result.filter(todo => 
        todo.category && todo.category.id === selectedCategory
      )
    }
    
    // Sort by priority and due date
    result.sort((a, b) => {
      // First sort by completion status
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1
      }
      
      // Then by priority (high to low)
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      const priorityA = priorityOrder[a.priority || 'medium']
      const priorityB = priorityOrder[b.priority || 'medium']
      
      if (priorityA !== priorityB) {
        return priorityA - priorityB
      }
      
      // Then by due date (if available)
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
      
      // Items with due dates come before those without
      if (a.dueDate && !b.dueDate) return -1
      if (!a.dueDate && b.dueDate) return 1
      
      // Finally by creation date (newest first)
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
    
    setFilteredTodos(result)
  }, [todos, searchTerm, selectedCategory])

  // Helper to show toast notifications
  const showToast = (message, type = TOAST_TYPES.INFO) => {
    setToast({ message, type })
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToast(null)
    }, 3000)
  }

  // Add a new todo
  const addTodo = async (todoData) => {
    try {
      const newTodo = await todoService.addTodo(todoData)
      setTodos(prev => [newTodo, ...prev])
      showToast('Todo added successfully', TOAST_TYPES.SUCCESS)
    } catch (error) {
      showToast('Failed to add todo', TOAST_TYPES.ERROR)
    }
  }

  // Toggle todo completion status
  const toggleTodo = async (id) => {
    try {
      await todoService.toggleTodo(id)
      setTodos(prev => 
        prev.map(todo => 
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      )
    } catch (error) {
      showToast('Failed to update todo', TOAST_TYPES.ERROR)
    }
  }

  // Delete a todo
  const deleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id)
      setTodos(prev => prev.filter(todo => todo.id !== id))
      showToast('Todo deleted', TOAST_TYPES.SUCCESS)
    } catch (error) {
      showToast('Failed to delete todo', TOAST_TYPES.ERROR)
    }
  }

  // Clear completed todos
  const clearCompleted = async () => {
    try {
      const remainingTodos = await todoService.clearCompleted()
      setTodos(remainingTodos)
      showToast('Completed todos cleared', TOAST_TYPES.SUCCESS)
    } catch (error) {
      showToast('Failed to clear completed todos', TOAST_TYPES.ERROR)
    }
  }

  // Export todos to JSON file
  const handleExport = () => {
    try {
      exportTodos(todos)
      showToast('Todos exported successfully', TOAST_TYPES.SUCCESS)
    } catch (error) {
      showToast('Failed to export todos', TOAST_TYPES.ERROR)
    }
  }

  // Import todos from JSON file
  const handleImport = (importData) => {
    try {
      const importedTodos = importTodos(importData)
      const mergedTodos = mergeTodos(todos, importedTodos, 'merge')
      
      // Update todos in state and localStorage
      setTodos(mergedTodos)
      todoService.replaceTodos(mergedTodos)
      
      showToast(`${importedTodos.length} todos imported successfully`, TOAST_TYPES.SUCCESS)
    } catch (error) {
      showToast('Failed to import todos: ' + error.message, TOAST_TYPES.ERROR)
    }
  }

  // Update todo (for editing)
  const updateTodo = async (id, updates) => {
    try {
      await todoService.updateTodo(id, updates)
      setTodos(prev => 
        prev.map(todo => 
          todo.id === id ? { ...todo, ...updates } : todo
        )
      )
      showToast('Todo updated successfully', TOAST_TYPES.SUCCESS)
    } catch (error) {
      showToast('Failed to update todo', TOAST_TYPES.ERROR)
    }
  }

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 relative overflow-hidden">
      <FloatingElements />
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 animate-bounce-in">
            Todo App
          </h1>
          <p className="text-white/80 text-sm">
            Stay organized and productive
          </p>
        </div>

        {user ? (
          <>
            <UserProfile 
              user={user} 
              onLogout={logout} 
              onUpdateProfile={updateProfile} 
            />
            
            <div className="mt-6 space-y-6">
              <ExportImportButtons 
                onExport={handleExport} 
                onImport={handleImport} 
              />
              
              <TodoInput 
                onAddTodo={addTodo} 
                categories={categories}
                priorityLevels={PRIORITY_LEVELS}
              />
              
              <SearchBar onSearch={setSearchTerm} />
              
              <CategoryFilter 
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
              
              <TodoStats 
                completed={completedCount} 
                total={totalCount} 
                onClearCompleted={clearCompleted}
              />
              
              <TodoList 
                todos={filteredTodos}
                onToggleTodo={toggleTodo}
                onDeleteTodo={deleteTodo}
                onUpdateTodo={updateTodo}
                categories={categories}
                priorityLevels={PRIORITY_LEVELS}
              />
            </div>
          </>
        ) : (
          <div className="mt-6">
            <LoginForm 
              onLogin={async (credentials) => {
                try {
                  await login(credentials)
                  showToast('Login successful', TOAST_TYPES.SUCCESS)
                } catch (error) {
                  // Error is handled in the form
                }
              }}
              onSwitchToRegister={() => setShowLogin(false)}
            />
          </div>
        )}
      </div>
      
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}

// Auth wrapper component
function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <TodoApp />
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App

