import { useStore } from '../index'

export const useTextStore = () => ({
  text: useStore((state) => state.text),
  setText: useStore((state) => state.setText),
  resetText: useStore((state) => state.resetText),
})
