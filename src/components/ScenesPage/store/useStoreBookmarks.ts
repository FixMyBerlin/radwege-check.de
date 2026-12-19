import { create } from 'zustand'
import { useStore } from 'zustand'
import { trackContentInteraction } from '~/components/utils'

type SceneIds = string

type BookmarksState = {
  bookmarks: SceneIds[]
}

type BookmarkActions = {
  setBookmarks: (bookmark: SceneIds[]) => void
  addBookmark: (bookmark: SceneIds) => void
  removeBookmark: (sceneId: string) => void
  toggleBookmark: (sceneId: string) => void
}

type StoreBookmarksData = BookmarksState & { actions: BookmarkActions }

const bookmarksStore = create<StoreBookmarksData>((set, get) => ({
  bookmarks: [],
  actions: {
    setBookmarks: (externalBookmarks) => {
      set({ bookmarks: externalBookmarks.sort((a, b) => a.localeCompare(b)) })
      externalBookmarks.forEach((sceneId) =>
        trackContentInteraction({
          action: 'refill bookmarks',
          id: sceneId,
          representation: 'result page',
          url: `#${sceneId}`,
        }),
      )
    },
    addBookmark: (sceneId) => {
      const { bookmarks } = get()
      const newBookmarks = [...bookmarks, sceneId]
      set({ bookmarks: newBookmarks.sort((a, b) => a.localeCompare(b)) })
      trackContentInteraction({
        action: 'add bookmark',
        id: sceneId,
        representation: 'result page',
        url: `#${sceneId}`,
      })
    },
    removeBookmark: (sceneId) => {
      const { bookmarks } = get()
      set({ bookmarks: bookmarks.filter((b) => b !== sceneId) })
      trackContentInteraction({
        action: 'remove bookmark',
        id: sceneId,
        representation: 'result page',
        url: `#${sceneId}`,
      })
    },
    toggleBookmark: (sceneId) => {
      const { removeBookmark, addBookmark } = get().actions
      if (get().bookmarks.includes(sceneId)) {
        removeBookmark(sceneId)
      } else {
        addBookmark(sceneId)
      }
    },
  },
}))

export const useBookmarksState = () => useStore(bookmarksStore, (s) => s.bookmarks)

/** Subscribes to one scene, so only its pin re-renders when the bookmarks change. */
export const useIsBookmarked = (sceneId: string) =>
  useStore(bookmarksStore, (s) => s.bookmarks.includes(sceneId))

export const useBookmarkActions = () => useStore(bookmarksStore, (s) => s.actions)
