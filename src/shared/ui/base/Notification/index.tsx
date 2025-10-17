'use client'
import { ToastContainer, type ToastOptions, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { cn } from '@/shared/lib/utils'

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export function showNotification(
  message: string,
  type: NotificationType = 'info',
  options?: ToastOptions
) {
  toast(message, { type, ...options })
}

export function NotificationContainer() {
  return (
    <ToastContainer
      position="bottom-right"
      autoClose={4000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      className={cn('z-[9999]')}
      toastClassName={() =>
        cn(
          'rounded-xl bg-background text-textColor shadow-lg border border-solidOutlines px-6 py-4 font-radio-canada text-base font-medium',
          'flex items-center gap-2'
        )
      }
    />
  )
}
