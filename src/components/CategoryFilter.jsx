import React from 'react'

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="glass-effect border border-white/20 rounded-xl p-3 animate-slide-up mb-4">
      <h3 className="text-white text-xs font-medium mb-2">Filter by Category</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelectCategory(null)}
          className={`px-3 py-1 rounded-full text-xs transition-all duration-200 ${
            selectedCategory === null
              ? 'bg-white/30 text-white'
              : 'bg-white/10 text-white/70 hover:bg-white/20'
          }`}
        >
          All
        </button>
        
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`px-3 py-1 rounded-full text-xs transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-white/30 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
            style={{ 
              backgroundColor: selectedCategory === category.id 
                ? `rgba(${category.color}, 0.3)` 
                : `rgba(${category.color}, 0.1)`,
              color: selectedCategory === category.id 
                ? 'white' 
                : `rgba(255, 255, 255, 0.8)`
            }}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilter

