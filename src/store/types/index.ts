// Common store types
export interface BaseSlice {
  // Common methods that all slices might have
  reset?: () => void
}

// API states
export interface ApiState<T = unknown> {
  data: T | null
  loading: boolean
  error: string | null
}

// Common async actions
export interface AsyncActions {
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

// Store middleware types
export type DevtoolsConfig = {
  name: string
  enabled?: boolean
}
