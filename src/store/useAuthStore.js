import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoggedIn: false,
      isLoggingOut: false,
      favorites: [],
      viewed: [],
      isProfileLoaded: false,
      _hasHydrated: false,

      setHasHydrated: state => set({ _hasHydrated: state }),

      setIsProfileLoaded: state => set({ isProfileLoaded: state }),

      setIsLoggingOut: state => set({ isLoggingOut: state }),

      setAuth: (userData, token) =>
        set({
          user: userData,
          token: token,
          isLoggedIn: true,
          isLoggingOut: false,
        }),

      updateUser: updateData =>
        set(state => ({
          user: state.user ? { ...state.user, ...updateData } : updateData,
        })),

      setFavorites: favorites =>
        set({
          favorites: Array.isArray(favorites) ? favorites : [],
          isProfileLoaded: true,
        }),

      setViewed: viewed => set({ viewed: Array.isArray(viewed) ? viewed : [] }),

      addFavoriteItem: item => {
        if (!item?._id) return;
        const current = get().favorites;
        const exists = current.some(fav => fav._id === item._id);

        if (!exists) {
          set({ favorites: [...current, item] });
        }
      },

      addViewedItem: item => {
        if (!item?._id) return;
        const current = get().viewed;

        const filtered = current.filter(viewed => viewed._id !== item._id);
        set({ viewed: [item, ...filtered] });
      },

      removeFavoriteItem: noticeId => {
        if (!noticeId) return;
        const current = get().favorites;

        set({ favorites: current.filter(fav => fav._id !== noticeId) });
      },

      logout: () =>
        set({
          user: null,
          token: null,
          isLoggedIn: false,
          favorites: [],
          viewed: [],
          isProfileLoaded: false,
        }),
    }),
    {
      name: 'auth-storage',
      partialize: state => ({
        user: state.user,
        token: state.token,
        isLoggedIn: state.isLoggedIn,
      }),
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(true);
      },
    }
  )
);
