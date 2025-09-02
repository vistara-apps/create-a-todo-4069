/**
 * Utility functions for exporting and importing todo data
 */

/**
 * Exports todos to a JSON file that the user can download
 * @param {Array} todos - Array of todo objects to export
 * @returns {void}
 */
export const exportTodos = (todos) => {
  try {
    // Create export data with metadata
    const exportData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      todos: todos
    }
    
    // Convert to JSON string
    const jsonString = JSON.stringify(exportData, null, 2)
    
    // Create a blob and download link
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    
    // Create download link and trigger download
    const a = document.createElement('a')
    a.href = url
    a.download = `todos-export-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    
    // Clean up
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    return true
  } catch (error) {
    console.error('Export error:', error)
    throw new Error('Failed to export todos: ' + error.message)
  }
}

/**
 * Validates and imports todos from a JSON file
 * @param {Object} importData - Data object from imported JSON
 * @returns {Array} - Array of validated todo objects
 */
export const importTodos = (importData) => {
  try {
    // Basic validation
    if (!importData || typeof importData !== 'object') {
      throw new Error('Invalid import data format')
    }
    
    // Check if it's our expected format
    if (!Array.isArray(importData.todos) && !Array.isArray(importData)) {
      throw new Error('No todos found in import data')
    }
    
    // Get the todos array (handle both formats)
    const todos = Array.isArray(importData.todos) ? importData.todos : importData
    
    // Validate each todo
    const validatedTodos = todos.map(todo => {
      // Ensure required fields
      if (!todo.id || typeof todo.text !== 'string') {
        throw new Error('Invalid todo format in import data')
      }
      
      // Create a valid todo object with defaults for missing fields
      return {
        id: todo.id,
        text: todo.text,
        completed: Boolean(todo.completed),
        createdAt: todo.createdAt || new Date().toISOString(),
        // Add any additional fields with defaults
        category: todo.category || null,
        priority: todo.priority || 'medium',
        dueDate: todo.dueDate || null
      }
    })
    
    return validatedTodos
  } catch (error) {
    console.error('Import error:', error)
    throw new Error('Failed to import todos: ' + error.message)
  }
}

/**
 * Merges imported todos with existing todos
 * @param {Array} existingTodos - Current todos in the app
 * @param {Array} importedTodos - Todos from import
 * @param {string} strategy - Merge strategy: 'replace', 'append', or 'merge'
 * @returns {Array} - Resulting merged todos
 */
export const mergeTodos = (existingTodos, importedTodos, strategy = 'merge') => {
  switch (strategy) {
    case 'replace':
      // Replace all existing todos with imported ones
      return [...importedTodos]
      
    case 'append':
      // Add imported todos to the end of existing ones
      return [...existingTodos, ...importedTodos]
      
    case 'merge':
    default:
      // Merge by ID, with imported todos taking precedence
      const mergedMap = new Map()
      
      // Add existing todos to map
      existingTodos.forEach(todo => {
        mergedMap.set(todo.id, todo)
      })
      
      // Override with imported todos
      importedTodos.forEach(todo => {
        mergedMap.set(todo.id, todo)
      })
      
      // Convert map back to array
      return Array.from(mergedMap.values())
  }
}

