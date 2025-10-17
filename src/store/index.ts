import { create } from 'zustand'
import { devtools, subscribeWithSelector } from 'zustand/middleware'
import { type CounterSlice, createCounterSlice } from './slices/counter-slice'
import { type TextSlice, createTextSlice } from './slices/text-slice'

type StoreState = CounterSlice & TextSlice

export const useStore = create<StoreState>()(
  subscribeWithSelector(
    devtools(
      (...args) => ({
        ...createCounterSlice(...args),
        ...createTextSlice(...args),
      }),
      {
        name: 'app-store',
        enabled: process.env.NODE_ENV === 'development',
      }
    )
  )
)
