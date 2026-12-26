import { initBotId } from 'botid/client/core'

// Vercel checks the requests to the AI routes come from a browser, see `server/api/ai.post.ts`
export default defineNuxtPlugin({
  enforce: 'pre',
  setup() {
    initBotId({
      protect: [
        { path: '/api/ai', method: 'POST' },
        { path: '/api/chat', method: 'POST' },
        { path: '/api/completion', method: 'POST' }
      ]
    })
  }
})
