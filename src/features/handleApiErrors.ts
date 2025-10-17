import { showNotification } from '@/shared/ui/base/Notification'

export default function handleApiErrors(
  e: any,
  fallbackMsg = 'An error occurred. Please try again.'
) {
  // console.error('handleApiErrors called with:', e);

  try {
    // Спробуємо парсити як JSON
    if (typeof e.message === 'string') {
      const errObj = JSON.parse(e.message)
      if (errObj && errObj.errors) {
        Object.entries(errObj.errors).forEach(([field, msgs]) => {
          ;(msgs as string[]).forEach((msg) => showNotification(msg, 'error'))
        })
        return
      }
    }
  } catch (parseError) {
    // console.log('Failed to parse error as JSON:', parseError);
  }

  // Обробка різних типів помилок
  if (e.message) {
    if (e.message.includes('timeout') || e.message.includes('Request timeout')) {
      showNotification(
        'Request timed out. Please check your internet connection and try again.',
        'error'
      )
    } else if (e.message.includes('fetch') || e.message.includes('network')) {
      showNotification(
        'Network error. Please check your internet connection and try again.',
        'error'
      )
    } else if (e.message.includes('Failed to fetch')) {
      showNotification('Unable to connect to server. Please try again later.', 'error')
    } else {
      showNotification(e.message, 'error')
    }
  } else {
    showNotification(fallbackMsg, 'error')
  }
}
