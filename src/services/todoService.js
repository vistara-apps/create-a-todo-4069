import { apiClient } from './apiClient'

/**
 * Service for handling todo operations
 * Currently uses localStorage, but structured to easily switch to API calls
 */
class TodoService {
  /**
   * Get all todos
   * @returns {Promise<Array>} Array of todo objects
   */
  async getTodos() {
    try {
      // For now, use localStorage
      const savedTodos = localStorage.getItem('todos')
      return savedTodos ? JSON.parse(savedTodos) : []
      
      // When API is ready, use this instead:
      // return await apiClient.get('/todos')
    } catch (error) {
      console.error('Error fetching todos:', error)
      throw new Error('Failed to fetch todos')
    }
  }
  
  /**
   * Add a new todo
   * @param {Object} todoData - Todo data (without ID)
   * @returns {Promise<Object>} Created todo with ID
   */
  async addTodo(todoData) {
    try {
      // Create new todo with ID and timestamp
      const newTodo = {
        id: Date.now(),
        text: todoData.text.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
        category: todoData.category || null,
        priority: todoData.priority || 'medium',
        dueDate: todoData.dueDate || null
      }
      
      // Get current todos
      const currentTodos = await this.getTodos()
      
      // Add new todo to the beginning
      const updatedTodos = [newTodo, ...currentTodos]
      
      // Save to localStorage
      localStorage.setItem('todos', JSON.stringify(updatedTodos))
      
      // When API is ready, use this instead:
      // return await apiClient.post('/todos', todoData)
      
      return newTodo
    } catch (error) {
      console.error('Error adding todo:', error)
      throw new Error('Failed to add todo')
    }
  }
  
  /**
   * Update a todo
   * @param {string|number} id - Todo ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} Updated todo
   */
  async updateTodo(id, updates) {
    try {
      // Get current todos
      const currentTodos = await this.getTodos()
      
      // Find and update the todo
      const updatedTodos = currentTodos.map(todo => 
        todo.id === id ? { ...todo, ...updates } : todo
      )
      
      // Save to localStorage
      localStorage.setItem('todos', JSON.stringify(updatedTodos))
      
      // When API is ready, use this instead:
      // return await apiClient.put(`/todos/${id}`, updates)
      
      return updatedTodos.find(todo => todo.id === id)
    } catch (error) {
      console.error('Error updating todo:', error)
      throw new Error('Failed to update todo')
    }
  }
  
  /**
   * Delete a todo
   * @param {string|number} id - Todo ID
   * @returns {Promise<boolean>} Success status
   */
  async deleteTodo(id) {
    try {
      // Get current todos
      const currentTodos = await this.getTodos()
      
      // Filter out the todo to delete
      const updatedTodos = currentTodos.filter(todo => todo.id !== id)
      
      // Save to localStorage
      localStorage.setItem('todos', JSON.stringify(updatedTodos))
      
      // When API is ready, use this instead:
      // return await apiClient.delete(`/todos/${id}`)
      
      return true
    } catch (error) {
      console.error('Error deleting todo:', error)
      throw new Error('Failed to delete todo')
    }
  }
  
  /**
   * Toggle todo completion status
   * @param {string|number} id - Todo ID
   * @returns {Promise<Object>} Updated todo
   */
  async toggleTodo(id) {
    try {
      // Get current todos
      const currentTodos = await this.getTodos()
      
      // Find the todo to toggle
      const todoToToggle = currentTodos.find(todo => todo.id === id)
      
      if (!todoToToggle) {
        throw new Error('Todo not found')
      }
      
      // Toggle the completed status
      return await this.updateTodo(id, { completed: !todoToToggle.completed })
    } catch (error) {
      console.error('Error toggling todo:', error)
      throw new Error('Failed to toggle todo')
    }
  }
  
  /**
   * Clear all completed todos
   * @returns {Promise<Array>} Remaining todos
   */
  async clearCompleted() {
    try {
      // Get current todos
      const currentTodos = await this.getTodos()
      
      // Filter out completed todos
      const remainingTodos = currentTodos.filter(todo => !todo.completed)
      
      // Save to localStorage
      localStorage.setItem('todos', JSON.stringify(remainingTodos))
      
      // When API is ready, use this instead:
      // return await apiClient.post('/todos/clear-completed')
      
      return remainingTodos
    } catch (error) {
      console.error('Error clearing completed todos:', error)
      throw new Error('Failed to clear completed todos')
    }
  }
  
  /**
   * Get all categories from todos
   * @returns {Promise<Array>} Array of category objects
   */
  async getCategories() {
    try {
      // Get current todos
      const todos = await this.getTodos()
      
      // Extract unique categories
      const categoryMap = new Map()
      
      todos.forEach(todo => {
        if (todo.category) {
          if (!categoryMap.has(todo.category.id)) {
            categoryMap.set(todo.category.id, todo.category)
          }
        }
      })
      
      return Array.from(categoryMap.values())
    } catch (error) {
      console.error('Error fetching categories:', error)
      throw new Error('Failed to fetch categories')
    }
  }
  
  /**
   * Replace all todos (for import functionality)
   * @param {Array} todos - New todos array
   * @returns {Promise<Array>} Updated todos
   */
  async replaceTodos(todos) {
    try {
      // Validate todos array
      if (!Array.isArray(todos)) {
        throw new Error('Invalid todos format')
      }
      
      // Save to localStorage
      localStorage.setItem('todos', JSON.stringify(todos))
      
      return todos
    } catch (error) {
      console.error('Error replacing todos:', error)
      throw new Error('Failed to replace todos')
    }
  }
}

// Create and export singleton instance
export const todoService = new TodoService()

