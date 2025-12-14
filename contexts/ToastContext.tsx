'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Info, X, AlertTriangle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface Toast {
  id: string
  type: ToastType
  title: string
  message: string
}

interface ToastContextType {
  addToast: (type: ToastType, title: string, message: string) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (type: ToastType, title: string, message: string) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newToast = { id, type, title, message }
    
    setToasts((prev) => {
      // Limit to maximum 3 toasts
      const updatedToasts = [...prev, newToast]
      if (updatedToasts.length > 3) {
        return updatedToasts.slice(-3) // Keep only last 3
      }
      return updatedToasts
    })

    // Auto remove after 3 seconds
    setTimeout(() => {
      removeToast(id)
    }, 3000)
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const getIcon = (type: ToastType) => {
    const icons = {
      success: CheckCircle,
      error: AlertCircle,
      warning: AlertTriangle,
      info: Info,
    }
    return icons[type]
  }

  const getColors = (type: ToastType) => {
    const colors = {
      success: {
        bg: 'bg-green-100',
        text: 'text-green-600',
        border: 'border-green-200',
      },
      error: {
        bg: 'bg-red-100',
        text: 'text-red-600',
        border: 'border-red-200',
      },
      warning: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-600',
        border: 'border-yellow-200',
      },
      info: {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        border: 'border-blue-200',
      },
    }
    return colors[type]
  }

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}

      {/* Toast Container - Fixed Top Right */}
      <div className="fixed top-24 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast, index) => {
            const Icon = getIcon(toast.type)
            const colors = getColors(toast.type)

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, x: 400, scale: 0.3 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ 
                  opacity: 0, 
                  x: 400, 
                  scale: 0.5,
                  transition: { duration: 0.2 }
                }}
                transition={{ 
                  type: 'spring', 
                  damping: 30, 
                  stiffness: 400,
                  mass: 0.8
                }}
                className={`bg-white border ${colors.border} rounded-lg shadow-xl p-4 flex items-start gap-3 min-w-[320px] max-w-[400px] pointer-events-auto`}
              >
                <div className={`w-10 h-10 ${colors.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900">{toast.title}</p>
                  <p className="text-sm text-gray-600 mt-0.5">{toast.message}</p>
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}