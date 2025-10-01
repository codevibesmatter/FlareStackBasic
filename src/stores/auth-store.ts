import { create } from 'zustand'
import { type AuthSession } from '@/lib/auth-client'

interface AuthUser {
  id: string
  email: string
  name: string
  image?: string | null
  emailVerified: boolean
  createdAt: string
  updatedAt: string
}

interface AuthState {
  auth: {
    user: AuthUser | null
    session: AuthSession
    isLoading: boolean
    setUser: (user: AuthUser | null) => void
    setSession: (session: AuthSession) => void
    setLoading: (loading: boolean) => void
    reset: () => void
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  auth: {
    user: null,
    session: null,
    isLoading: true,
    setUser: (user) =>
      set((state) => ({ ...state, auth: { ...state.auth, user } })),
    setSession: (session) =>
      set((state) => ({
        ...state,
        auth: {
          ...state.auth,
          session,
          user: session?.user || null
        }
      })),
    setLoading: (isLoading) =>
      set((state) => ({ ...state, auth: { ...state.auth, isLoading } })),
    reset: () =>
      set((state) => ({
        ...state,
        auth: {
          ...state.auth,
          user: null,
          session: null,
          isLoading: false
        },
      })),
  },
}))
