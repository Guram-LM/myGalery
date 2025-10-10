import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { GalleryType } from '../components/interface/Interface'


interface useGlobalStateType {
  searchQuery: string                
  gallery: GalleryType[]             
  page: number                       
  scrollY: number                    
  cachedPhotos: Record<string, GalleryType>

 
  setSearchQuery: (query: string) => void
  resetGallery: (items: GalleryType[]) => void
  appendGallery: (items: GalleryType[]) => void
  setPage: (page: number) => void
  saveScroll: (y: number) => void
  clear: () => void

  
  cachePhoto: (photo: GalleryType) => void
  getCachedPhoto: (id: string) => GalleryType | undefined
}


export const useGlobalState = create<useGlobalStateType>()(
  persist(
    (set, get) => ({
      searchQuery: '',
      gallery: [],
      page: 1,
      scrollY: 0,
      cachedPhotos: {}, 

      
      setSearchQuery: (query) =>
        set({
          searchQuery: query,
          page: 1,
        }),

      
      resetGallery: (items) =>
        set({
          gallery: items,
          page: 1,
        }),

    
      appendGallery: (items) => {
        const existing = get().gallery
        const existingIds = new Set(existing.map((i) => i.id))
        const unique = items.filter((i) => !existingIds.has(i.id))
        set({ gallery: [...existing, ...unique] })
      },

     
      setPage: (page) => set({ page }),

     
      saveScroll: (y) => set({ scrollY: y }),

      
      cachePhoto: (photo) =>
        set((state) => ({
          cachedPhotos: { ...state.cachedPhotos, [photo.id]: photo },
        })),

      
      getCachedPhoto: (id) => get().cachedPhotos[id],

      
      clear: () =>
        set({
          searchQuery: '',
          gallery: [],
          page: 1,
          scrollY: 0,
          cachedPhotos: {},
        }),
    }),
    {
      name: 'search-storage',
      partialize: (state) => ({
        searchQuery: state.searchQuery,
        gallery: state.gallery,
        cachedPhotos: state.cachedPhotos, 
      }),
    }
  )
)
