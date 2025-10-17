import type { StateCreator } from 'zustand'

export interface CounterSlice {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

export const createCounterSlice: StateCreator<
  CounterSlice,
  [['zustand/devtools', never]],
  [],
  CounterSlice
> = (set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 }), false, 'counter/increment'),
  decrement: () => set((state) => ({ count: state.count - 1 }), false, 'counter/decrement'),
  reset: () => set({ count: 0 }, false, 'counter/reset'),
})
