// Shared by the layouts, the navbar toggle and the search, in both playgrounds
const open = ref(true)
const searchOpen = ref(false)

export function usePlaygroundSidebar() {
  return { open, searchOpen }
}
