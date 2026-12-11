import { defineConfig } from 'vitest/config'

const cloudflareWorkersTestShim = {
  name: 'cloudflare-workers-test-shim',
  enforce: 'pre' as const,
  resolveId(id: string) {
    if (id === 'cloudflare:workers') {
      return '\0cloudflare-workers-test-shim'
    }
  },
  load(id: string) {
    if (id === '\0cloudflare-workers-test-shim') {
      return 'export const env = {}'
    }
  },
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [cloudflareWorkersTestShim],
})
