'use client';

import { getCurrentUserFull } from '@/actions/notices/noticesActions';
import { extractUserData } from '@/helpers/extractUserData';
import { useAuthStore } from '@/store/useAuthStore';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

export default function AuthInitializer() {
  const token = useAuthStore(state => state.token);
  const hasHydrated = useAuthStore(state => state._hasHydrated);
  const setFavorites = useAuthStore(state => state.setFavorites);
  const logout = useAuthStore(state => state.logout);
  const setIsFavoritesLoaded = useAuthStore(
    state => state.setIsFavoritesLoaded
  );
  const updateUser = useAuthStore(state => state.updateUser);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!token) {
      setIsFavoritesLoaded(true);
      return;
    }

    let isCancelled = false;

    getCurrentUserFull(token)
      .then(response => {
        if (isCancelled) return;

        if (!response?.success) {
          if (
            response?.error?.includes('401') ||
            response?.error === 'Unauthorized'
          ) {
            logout();
          } else {
            toast.error(
              response?.error || 'Something went wrong. Please try again.'
            );
          }
          return;
        }

        const { noticesFavorites, userData } = extractUserData(response?.data);

        updateUser(userData);
        setFavorites(noticesFavorites);
      })
      .catch(() => {
        if (!isCancelled) {
          toast.error('Something went wrong. Please try again.');
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsFavoritesLoaded(true);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [
    hasHydrated,
    logout,
    setFavorites,
    setIsFavoritesLoaded,
    token,
    updateUser,
  ]);

  return null;
}
