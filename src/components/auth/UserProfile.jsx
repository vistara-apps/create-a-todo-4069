import React, { useState } from 'react'
import { User, Mail, LogOut, Edit2, Save, X } from 'lucide-react'

const UserProfile = ({ user, onLogout, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!name.trim()) {
      setError('Name cannot be empty')
      return
    }
    
    setIsLoading(true)
    setError(null)
    
    try {
      await onUpdateProfile({ name })
      setIsEditing(false)
    } catch (err) {
      setError(err.message || 'Failed to update profile')
    } finally {
      setIsLoading(false)
    }
  }
  
  const cancelEdit = () => {
    setName(user?.name || '')
    setError(null)
    setIsEditing(false)
  }
  
  return (
    <div className="glass-effect border border-white/20 rounded-xl p-6 animate-slide-up">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Profile</h2>
        <button
          onClick={onLogout}
          className="flex items-center gap-1 text-white/60 hover:text-white/90 transition-colors text-sm"
          aria-label="Logout"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
      
      {error && (
        <div className="bg-red-500/20 text-red-100 p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}
      
      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm mb-1" htmlFor="name">
              Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={16} className="text-white/40" />
              </div>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                placeholder="Your name"
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={cancelEdit}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
              disabled={isLoading}
            >
              <X size={16} className="inline mr-1" />
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50"
              disabled={isLoading}
            >
              <Save size={16} className="inline mr-1" />
              {isLoading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <User size={20} className="text-white/60" />
            <div className="flex-1">
              <p className="text-white/60 text-xs">Name</p>
              <p className="text-white">{user?.name || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
            <Mail size={20} className="text-white/60" />
            <div className="flex-1">
              <p className="text-white/60 text-xs">Email</p>
              <p className="text-white">{user?.email || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
            >
              <Edit2 size={16} />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserProfile

