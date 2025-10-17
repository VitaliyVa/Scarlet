import { useStore } from '../index'

export const useCounter = () => ({
  count: useStore((state) => state.count),
  increment: useStore((state) => state.increment),
  decrement: useStore((state) => state.decrement),
  reset: useStore((state) => state.reset),
})
