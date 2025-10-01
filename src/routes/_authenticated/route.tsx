import { createFileRoute, redirect } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async ({ location }) => {
    // Check if user is authenticated
    try {
      const response = await fetch('/api/auth/get-session', {
        credentials: 'include'
      })

      if (response.ok) {
        const session = await response.json()
        if (!session || !session.user) {
          throw redirect({
            to: '/sign-in',
            search: {
              redirect: location.href,
            },
          })
        }
      } else {
        throw redirect({
          to: '/sign-in',
          search: {
            redirect: location.href,
          },
        })
      }
    } catch (error) {
      if (error instanceof Response && error.status >= 300 && error.status < 400) {
        throw error // Re-throw redirect
      }
      // Network error or other issue, redirect to sign-in
      throw redirect({
        to: '/sign-in',
        search: {
          redirect: location.href,
        },
      })
    }
  },
  component: AuthenticatedLayout,
})
