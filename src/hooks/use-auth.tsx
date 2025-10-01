import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { type AuthSession, type User } from '@/lib/auth-client'

interface AuthContextType {
  user: User | null
  session: AuthSession
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signOut: () => Promise<void>
  refreshSession: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshSession = async () => {
    try {
      const response = await fetch('/api/auth/get-session', {
        credentials: 'include'
      })

      if (response.ok) {
        const data = await response.json()
        if (data && data.user) {
          setSession(data)
        } else {
          setSession(null)
        }
      } else {
        setSession(null)
      }
    } catch (error) {
      console.error('Failed to get session:', error)
      setSession(null)
    } finally {
      setIsLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/sign-in/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        credentials: 'include'
      })

      const data = await response.json()

      if (response.ok && data.user) {
        await refreshSession()
        return { success: true }
      } else {
        return { success: false, error: data.message || 'Sign in failed' }
      }
    } catch (error) {
      return { success: false, error: 'Network error' }
    }
  }

  const signUp = async (name: string, email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/sign-up/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
        credentials: 'include'
      })

      const data = await response.json()

      if (response.ok && data.user) {
        await refreshSession()
        return { success: true }
      } else {
        return { success: false, error: data.message || 'Sign up failed' }
      }
    } catch (error) {
      return { success: false, error: 'Network error' }
    }
  }

  const signOut = async () => {
    try {
      await fetch('/api/auth/sign-out', {
        method: 'POST',
        credentials: 'include'
      })
      setSession(null)
    } catch (error) {
      console.error('Sign out error:', error)
      // Still clear local session even if request fails
      setSession(null)
    }
  }

  useEffect(() => {
    refreshSession()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user: session?.user || null,
        session,
        isLoading,
        signIn,
        signUp,
        signOut,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}