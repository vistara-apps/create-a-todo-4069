import React, { useState, useEffect } from 'react'
import { X, CheckCircle, AlertTriangle, Info, AlertCircle } from 'lucide-react'

const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning'
}

const ICONS = {
  [TOAST_TYPES.SUCCESS]: <CheckCircle size={18} />,
  [TOAST_TYPES.ERROR]: <AlertCircle size={18} />,
  [TOAST_TYPES.INFO]: <Info size={18} />,
  [TOAST_TYPES.WARNING]: <AlertTriangle size={18} />
}

const COLORS = {
  [TOAST_TYPES.SUCCESS]: 'bg-green-500/90',
  [TOAST_TYPES.ERROR]: 'bg-red-500/90',
  [TOAST_TYPES.INFO]: 'bg-blue-500/90',
  [TOAST_TYPES.WARNING]: 'bg-yellow-500/90'
}

const Toast = ({ message, type = TOAST_TYPES.INFO, duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(() => {
        onClose()
      }, 300) // Wait for fade out animation
    }, duration)
    
    return () => clearTimeout(timer)
  }, [duration, onClose])
  
  return (
    <div 
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-white ${COLORS[type]} transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
      role="alert"
    >
      <span className="text-white">{ICONS[type]}</span>
      <p className="text-sm">{message}</p>
      <button 
        onClick={() => {
          setVisible(false)
          setTimeout(() => onClose(), 300)
        }}
        className="ml-2 text-white/80 hover:text-white transition-colors"
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  )
}

export { Toast, TOAST_TYPES }
export default Toast

