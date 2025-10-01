import { createAuthClient } from 'better-auth/client'

export const authClient = createAuthClient({
  baseURL: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
})

export type User = {
  id: string
  email: string
  name: string
  image?: string | null
  emailVerified: boolean
  createdAt: string
  updatedAt: string
}

export type Session = {
  id: string
  userId: string
  expiresAt: string
  token: string
  createdAt: string
  updatedAt: string
  ipAddress?: string
  userAgent?: string
}

export type AuthSession = {
  user: User
  session: Session
} | null