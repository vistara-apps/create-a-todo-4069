import React, { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

const LoginForm = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const validate = () => {
    const newErrors = {}
    
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validate()) return
    
    setIsLoading(true)
    try {
      await onLogin({ email, password })
    } catch (error) {
      setErrors({ form: error.message || 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="glass-effect border border-white/20 rounded-xl p-6 w-full max-w-md mx-auto animate-slide-up">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Login</h2>
      
      {errors.form && (
        <div className="bg-red-500/20 text-red-100 p-3 rounded-lg mb-4 text-sm">
          {errors.form}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-white/80 text-sm mb-1" htmlFor="email">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail size={16} className="text-white/40" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-white/10 border ${
                errors.email ? 'border-red-400' : 'border-white/20'
              } rounded-lg py-2 pl-10 pr-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50`}
              placeholder="your@email.com"
            />
          </div>
          {errors.email && <p className="text-red-300 text-xs mt-1">{errors.email}</p>}
        </div>
        
        <div>
          <label className="block text-white/80 text-sm mb-1" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock size={16} className="text-white/40" />
            </div>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-white/10 border ${
                errors.password ? 'border-red-400' : 'border-white/20'
              } rounded-lg py-2 pl-10 pr-10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50`}
              placeholder="••••••••"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white/60"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-red-300 text-xs mt-1">{errors.password}</p>}
        </div>
        
        <div className="flex justify-end">
          <button
            type="button"
            className="text-white/60 hover:text-white text-sm transition-colors"
            onClick={() => {/* Handle forgot password */}}
          >
            Forgot password?
          </button>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <div className="mt-6 text-center">
        <p className="text-white/60 text-sm">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="text-white hover:text-purple-300 transition-colors"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  )
}

export default LoginForm

