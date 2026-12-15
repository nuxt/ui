export interface GoogleFont {
  name: string
  category: string
}

/**
 * The full Google Fonts catalog (family + category, popularity-ordered),
 * served by /api/fonts.json, the metadata endpoint itself has no CORS
 * headers. Fetched lazily the first time a font picker opens and shared
 * through useState so every picker searches the same copy.
 */
export function useGoogleFonts() {
  const catalog = useState<GoogleFont[]>('google-fonts-catalog', () => [])
  const status = useState<'idle' | 'loading' | 'ready' | 'error'>('google-fonts-status', () => 'idle')

  async function load() {
    if (status.value === 'ready' || status.value === 'loading') return
    status.value = 'loading'
    try {
      catalog.value = await $fetch<GoogleFont[]>('/api/fonts.json')
      status.value = 'ready'
    } catch {
      status.value = 'error'
    }
  }

  /**
   * Relevance-tiered (exact > prefix > substring) and popularity-ordered
   * within each tier, the sort being stable.
   */
  function search(query: string, limit = 30): GoogleFont[] {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const rank = (name: string) => name === q ? 0 : name.startsWith(q) ? 1 : name.includes(q) ? 2 : -1
    return catalog.value
      .map(font => ({ font, rank: rank(font.name.toLowerCase()) }))
      .filter(({ rank }) => rank >= 0)
      .sort((a, b) => a.rank - b.rank)
      .slice(0, limit)
      .map(({ font }) => font)
  }

  return { catalog, status, load, search }
}
