import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    rewrite: {
      input: ({ url }) => {
        const path = url.pathname
        if (path === '/') url.pathname = '/en'
        else if (path === '/about') url.pathname = '/en/about'
        else if (path === '/contact') url.pathname = '/en/contact'
        else if (path === '/privacy') url.pathname = '/en/privacy-policy'
        else if (path === '/terms') url.pathname = '/en/terms-of-service'
        else if (path.startsWith('/category/') || path.startsWith('/games/')) {
          url.pathname = `/en${path}`
        }
        return url
      },
      output: ({ url }) => {
        if (url.pathname === '/en') url.pathname = '/'
        else if (url.pathname === '/en/about') url.pathname = '/about'
        else if (url.pathname === '/en/contact') url.pathname = '/contact'
        else if (url.pathname === '/en/privacy-policy') url.pathname = '/privacy'
        else if (url.pathname === '/en/terms-of-service') url.pathname = '/terms'
        else if (
          url.pathname.startsWith('/en/category/') ||
          url.pathname.startsWith('/en/games/')
        ) {
          url.pathname = url.pathname.slice(3)
        }
        return url
      },
    },
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
