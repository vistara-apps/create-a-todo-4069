import React from 'react'

const FloatingElements = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating circles */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute top-40 right-16 w-32 h-32 bg-pink-300/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-purple-300/15 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-40 right-10 w-16 h-16 bg-blue-300/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }} />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-32 right-32 w-6 h-6 bg-white/20 rotate-45 animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-32 left-32 w-4 h-4 bg-yellow-300/30 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
    </div>
  )
}

export default FloatingElements