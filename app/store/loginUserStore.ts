import { create } from 'zustand'

import { createJSONStorage, persist } from 'zustand/middleware'

export const loginInfoStore = create<any>()(
  persist(
    set => ({
      token: null,
      user: null,
      setLoginInfo: (token: string, user: any) => set({ token, user }),
      clearLoginInfo: () => set({ token: null, user: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)