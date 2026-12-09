import { defineStore } from 'pinia'

const STORAGE_KEY = 'parwani_wishlist'

/**
 * Saved products, kept in this browser's localStorage by product handle (there's no wishlist table
 * on the server yet). Prices and stock are always fetched fresh when the wishlist page opens.
 */
export const useWishlistStore = defineStore('wishlist', () => {
  const handles = ref<string[]>([])
  const ready = ref(false)

  const count = computed(() => handles.value.length)
  const has = (handle: string) => handles.value.includes(handle)

  function hydrate() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed: unknown = raw ? JSON.parse(raw) : []
      handles.value = Array.isArray(parsed) ? parsed.filter((h): h is string => typeof h === 'string') : []
    } catch {
      handles.value = []
    }
    ready.value = true
  }
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(handles.value))
    } catch {
      // storage full or blocked: the list still works for this visit
    }
  }

  function toggle(handle: string) {
    handles.value = has(handle) ? handles.value.filter((h) => h !== handle) : [handle, ...handles.value]
    persist()
  }
  function remove(handle: string) {
    handles.value = handles.value.filter((h) => h !== handle)
    persist()
  }
  function clear() {
    handles.value = []
    persist()
  }

  return { handles, ready, count, has, hydrate, toggle, remove, clear }
})
