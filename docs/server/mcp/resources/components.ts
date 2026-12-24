import { defineMcpResource } from '@nuxtjs/mcp-toolkit/server'
import { useEvent } from 'nitropack/runtime'
import { queryCollection } from '@nuxt/content/v3/server'

export default defineMcpResource({
  uri: 'resource://nuxt-ui/components',
  description: 'Complete list of available Nuxt UI v4 components with metadata and categories',
  cache: '1h',
  async handler(uri: URL) {
    const event = useEvent()

    const components = await queryCollection(event, 'docs')
      .where('path', 'LIKE', '%/components/%')
      .where('extension', '=', 'md')
      .select('path', 'title', 'description', 'category', 'keywords')
      .all()

    return {
      contents: [{
        uri: uri.toString(),
        mimeType: 'application/json',
        text: JSON.stringify(components, null, 2)
      }]
    }
  }
})
