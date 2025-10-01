import { betterAuth } from 'better-auth'
import { withCloudflare } from 'better-auth-cloudflare'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { drizzle } from 'drizzle-orm/d1'
import { users, sessions, accounts, verifications } from '../db/schema'
import type { Env } from '../worker'

export const createAuth = (env: Env, cf?: any) => {
  const db = drizzle(env.DB)

  return betterAuth({
    ...withCloudflare(
      {
        autoDetectIpAddress: true,
        geolocationTracking: true,
        cf: cf || {},
        sessionStorage: {
          async get(key: string) {
            const cached = await env.SESSIONS.get(key)
            return cached ? JSON.parse(cached) : null
          },
          async set(key: string, data: any, ttl?: number) {
            const expirationTtl = ttl || 60 * 60 * 24 * 7 // 7 days default
            await env.SESSIONS.put(key, JSON.stringify(data), {
              expirationTtl
            })
          },
          async delete(key: string) {
            await env.SESSIONS.delete(key)
          }
        },
        rateLimit: {
          storage: {
            async get(key: string) {
              const cached = await env.CACHE.get(`ratelimit:${key}`)
              return cached ? JSON.parse(cached) : null
            },
            async set(key: string, data: any, ttl?: number) {
              const expirationTtl = ttl || 60 * 15 // 15 minutes default
              await env.CACHE.put(`ratelimit:${key}`, JSON.stringify(data), {
                expirationTtl
              })
            }
          }
        }
      },
      {
        emailAndPassword: {
          enabled: true,
          requireEmailVerification: false,
        },
        rateLimit: {
          enabled: true,
        }
      }
    ),
    database: drizzleAdapter(db, {
      provider: 'sqlite',
      schema: {
        user: users,
        session: sessions,
        account: accounts,
        verification: verifications,
      },
    }),
    trustedOrigins: ['http://localhost:5173', 'https://flarestack.team-c5f.workers.dev'],
  })
}

export type Auth = ReturnType<typeof createAuth>