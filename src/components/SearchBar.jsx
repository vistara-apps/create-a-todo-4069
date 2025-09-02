import React, { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')
  
  // Debounce search term to avoid excessive filtering
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm)
    }, 300)
    
    return () => clearTimeout(timer)
  }, [searchTerm, onSearch])
  
  const handleClear = () => {
    setSearchTerm('')
    onSearch('')
  }
  
  return (
    <div className="glass-effect border border-white/20 rounded-xl p-3 animate-slide-up mb-4">
      <div className="flex items-center gap-2">
        <Search size={16} className="text-white/60" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search todos..."
          className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/50 text-sm"
          aria-label="Search todos"
        />
        {searchTerm && (
          <button 
            onClick={handleClear}
            className="text-white/60 hover:text-white/80 transition-colors"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar

