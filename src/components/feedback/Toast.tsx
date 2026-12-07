import { useState, useEffect, useCallback, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { Button } from '../ui/Button'

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'default'

export interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
  action?: { label: string; onClick: () => void }
  dismissible?: boolean
}

const toastIcons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
  default: Info,
}

const toastColors = {
  success: 'border-green-500/30 bg-green-500/10 text-green-400',
  error: 'border-nexus-accent/30 bg-nexus-accent/10 text-nexus-accent',
  warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400',
  info: 'border-nexus-primary/30 bg-nexus-primary/10 text-nexus-primary',
  default: 'border-nexus-border text-nexus-text',
}

const iconColors = {
  success: 'text-green-500',
  error: 'text-nexus-accent',
  warning: 'text-yellow-500',
  info: 'text-nexus-primary',
  default: 'text-nexus-muted',
}

interface ToastContainerProps {
  toasts: Toast[]
  onDismiss: (id: string) => void
}

function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 w-96 max-w-full"
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = toastIcons[toast.type]
        return (
          <div
            key={toast.id}
            className={`
              glass-card p-4 shadow-2xl animate-in flex items-start gap-3
              ${toastColors[toast.type]}
              border-l-4
            `}
            role="alert"
          >
            <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColors[toast.type]}`} aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{toast.title}</p>
              {toast.message && (
                <p className="text-sm opacity-90 mt-0.5">{toast.message}</p>
              )}
              {toast.action && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toast.action.onClick}
                  className="mt-2 text-xs"
                >
                  {toast.action.label}
                </Button>
              )}
            </div>
            {toast.dismissible !== false && (
              <button
                onClick={() => onDismiss(toast.id)}
                className="p-1 hover:bg-white/10 rounded flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}

// Toast Manager - use this hook in components
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const show = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2, 9)
    const newToast = { ...toast, id, dismissible: toast.dismissible ?? true }
    setToasts(prev => [...prev, newToast])

    if (toast.duration !== 0) {
      setTimeout(() => dismiss(id), toast.duration ?? 5000)
    }
  }, [dismiss])

  const success = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    show({ type: 'success', title, message, ...options })
  }, [show])

  const error = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    show({ type: 'error', title, message, duration: 0, ...options })
  }, [show])

  const warning = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    show({ type: 'warning', title, message, ...options })
  }, [show])

  const info = useCallback((title: string, message?: string, options?: Partial<Toast>) => {
    show({ type: 'info', title, message, ...options })
  }, [show])

  return { toasts, dismiss, show, success, error, warning, info }
}

// Provider component - put at root of app
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const show = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2, 9)
    const newToast = { ...toast, id, dismissible: toast.dismissible ?? true }
    setToasts(prev => [...prev, newToast])

    if (toast.duration !== 0) {
      setTimeout(() => dismiss(id), toast.duration ?? 5000)
    }
  }, [dismiss])

  // Expose toast API globally via context or window (for non-React code)
  // For now, we'll use a simple approach - components use useToast()

  return (
    <>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </>
  )
}

// Hook for components to use toast
let globalShow: ReturnType<typeof useCallback> | null = null

export function initToast(showFn: ReturnType<typeof useCallback>) {
  globalShow = showFn
}

export function toast(toast: Omit<Toast, 'id'>) {
  globalShow?.(toast)
}