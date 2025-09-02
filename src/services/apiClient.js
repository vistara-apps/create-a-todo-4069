/**
 * API client for making HTTP requests
 * This is a mock implementation that will be replaced with actual API calls
 */

class ApiClient {
  constructor() {
    // Base URL for API requests
    this.baseUrl = process.env.REACT_APP_API_URL || 'https://api.example.com'
    
    // Default headers
    this.headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  }
  
  /**
   * Set authentication token for subsequent requests
   * @param {string} token - JWT or other auth token
   */
  setAuthToken(token) {
    if (token) {
      this.headers['Authorization'] = `Bearer ${token}`
    } else {
      delete this.headers['Authorization']
    }
  }
  
  /**
   * Make a GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} params - Query parameters
   * @returns {Promise<any>} Response data
   */
  async get(endpoint, params = {}) {
    // In a real implementation, this would make an actual HTTP request
    // For now, we'll simulate responses based on the endpoint
    
    // Simulate network delay
    await this.delay(300)
    
    // Mock responses based on endpoint
    if (endpoint === '/todos') {
      return this.mockTodosResponse(params)
    }
    
    // Default response
    return []
  }
  
  /**
   * Make a POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @returns {Promise<any>} Response data
   */
  async post(endpoint, data = {}) {
    // Simulate network delay
    await this.delay(300)
    
    // Mock responses based on endpoint
    if (endpoint === '/todos') {
      return {
        ...data,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
    }
    
    if (endpoint === '/auth/login' || endpoint === '/auth/register') {
      return this.mockAuthResponse(data)
    }
    
    // Default response
    return { success: true }
  }
  
  /**
   * Make a PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @returns {Promise<any>} Response data
   */
  async put(endpoint, data = {}) {
    // Simulate network delay
    await this.delay(300)
    
    // Mock responses based on endpoint
    if (endpoint.startsWith('/todos/')) {
      const id = endpoint.split('/').pop()
      return {
        id: Number(id),
        ...data,
        updatedAt: new Date().toISOString()
      }
    }
    
    // Default response
    return { success: true }
  }
  
  /**
   * Make a DELETE request
   * @param {string} endpoint - API endpoint
   * @returns {Promise<any>} Response data
   */
  async delete(endpoint) {
    // Simulate network delay
    await this.delay(300)
    
    // Default response
    return { success: true }
  }
  
  /**
   * Helper to simulate network delay
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise<void>}
   */
  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
  
  /**
   * Mock todos response
   * @param {Object} params - Query parameters
   * @returns {Array} Mock todos
   */
  mockTodosResponse(params) {
    // Get todos from localStorage to simulate persistence
    const savedTodos = localStorage.getItem('todos')
    let todos = savedTodos ? JSON.parse(savedTodos) : []
    
    // Apply filters if provided
    if (params.completed !== undefined) {
      todos = todos.filter(todo => todo.completed === params.completed)
    }
    
    if (params.category) {
      todos = todos.filter(todo => todo.category?.id === params.category)
    }
    
    if (params.search) {
      const searchLower = params.search.toLowerCase()
      todos = todos.filter(todo => todo.text.toLowerCase().includes(searchLower))
    }
    
    return todos
  }
  
  /**
   * Mock authentication response
   * @param {Object} data - Auth request data
   * @returns {Object} Mock auth response
   */
  mockAuthResponse(data) {
    return {
      user: {
        id: 'user-1',
        name: data.name || data.email.split('@')[0],
        email: data.email,
        createdAt: new Date().toISOString()
      },
      token: 'mock-jwt-token-' + Date.now()
    }
  }
}

// Create and export singleton instance
export const apiClient = new ApiClient()

