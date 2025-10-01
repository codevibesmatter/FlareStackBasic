/// <reference types="@cloudflare/workers-types" />
import { createAuth } from './auth'

export interface Env {
  DB: D1Database
  SESSIONS: KVNamespace
  CACHE: KVNamespace
}

// Cloudflare Vite plugin will inject the asset handling automatically
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url)

    // Initialize auth
    const auth = createAuth(env)

    // Auth routes (better-auth handles these)
    if (url.pathname.startsWith('/api/auth/')) {
      return auth.handler(request)
    }

    // Other API routes
    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, env, ctx, auth)
    }

    // For all other routes (frontend routes), serve the React app
    // This is necessary for client-side routing (SPA)
    const indexResponse = await fetch(new Request(`${url.origin}/index.html`, {
      method: 'GET',
      headers: request.headers
    }))

    return new Response(indexResponse.body, {
      headers: indexResponse.headers,
      status: 200
    })
  },
}

async function handleApi(request: Request, env: Env, _ctx: ExecutionContext, auth: any): Promise<Response> {
  const url = new URL(request.url)
  const path = url.pathname.replace('/api', '')

  try {
    switch (path) {
      case '/health':
        return new Response(JSON.stringify({
          status: 'ok',
          timestamp: new Date().toISOString(),
          bindings: {
            db: !!env.DB,
            sessions: !!env.SESSIONS,
            cache: !!env.CACHE
          }
        }), {
          headers: { 'Content-Type': 'application/json' }
        })

      case '/me':
        // Protected route example
        const session = await auth.api.getSession({
          headers: Object.fromEntries(request.headers.entries())
        })
        if (!session) {
          return new Response(JSON.stringify({ error: 'Unauthorized' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
          })
        }
        return new Response(JSON.stringify({
          user: session.user,
          session: { id: session.session.id, expiresAt: session.session.expiresAt }
        }), {
          headers: { 'Content-Type': 'application/json' }
        })

      default:
        return new Response('Not Found', { status: 404 })
    }
  } catch (error) {
    console.error('API Error:', error)
    return new Response(JSON.stringify({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}