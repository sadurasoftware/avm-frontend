import { create } from 'zustand'
import { RegisterInfoState } from '../types/registerStoreType'
// import { User } from '../types/userType'

export const useRegisterInfoStore = create<RegisterInfoState>()(
    set => ({
      token: null,
      user: null,
      setLoginInfo: ( user: any) => set({ user }),
      clearLoginInfo: () => set({ user: null }),
    }),
)