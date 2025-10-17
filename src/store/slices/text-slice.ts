import type { StateCreator } from 'zustand'

export interface TextSlice {
  text: string
  setText: (value: string) => void
  resetText: () => void
}

export const createTextSlice: StateCreator<
  TextSlice,
  [['zustand/devtools', never]],
  [],
  TextSlice
> = (set) => ({
  text: '',
  setText: (value) => set({ text: value }, false, 'text/setText'),
  resetText: () => set({ text: '' }, false, 'text/resetText'),
})
