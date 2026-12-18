import { createFileRoute } from '@tanstack/react-router'
import { regionResponse } from '#/lib/consent-region'

export const Route = createFileRoute('/api/consent-region')({
  server: {
    handlers: {
      GET: ({ request }) => regionResponse(request),
    },
  },
})
