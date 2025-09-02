import React, { createContext, useState, useContext, useEffect } from 'react'

// Create the context
const AuthContext = createContext(null)

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        console.error('Failed to parse stored user:', err)
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])
  
  // Login function - in a real app, this would call an API
  const login = async ({ email, password }) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // For demo purposes, just check if email and password are provided
      if (!email || !password) {
        throw new Error('Email and password are required')
      }
      
      // Create mock user
      const mockUser = {
        id: 'user-1',
        name: email.split('@')[0],
        email,
        createdAt: new Date().toISOString()
      }
      
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(mockUser))
      setUser(mockUser)
      return mockUser
    } catch (err) {
      setError(err.message || 'Login failed')
      throw err
    } finally {
      setLoading(false)
    }
  }
  
  // Register function - in a real app, this would call an API
  const register = async ({ name, email, password }) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // For demo purposes, just check if required fields are provided
      if (!name || !email || !password) {
        throw new Error('All fields are required')
      }
      
      // Create mock user
      const mockUser = {
        id: 'user-' + Date.now(),
        name,
        email,
        createdAt: new Date().toISOString()
      }
      
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(mockUser))
      setUser(mockUser)
      return mockUser
    } catch (err) {
      setError(err.message || 'Registration failed')
      throw err
    } finally {
      setLoading(false)
    }
  }
  
  // Logout function
  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }
  
  // Update profile function
  const updateProfile = async (updates) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update user
      const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() }
      
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setUser(updatedUser)
      return updatedUser
    } catch (err) {
      setError(err.message || 'Failed to update profile')
      throw err
    } finally {
      setLoading(false)
    }
  }
  
  // Context value
  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user
  }
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext

