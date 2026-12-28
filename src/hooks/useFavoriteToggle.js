'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  addNoticeToFavorites,
  removeNoticeFromFavorites,
} from '@/actions/notices/noticesActions';
import { useAuthStore } from '@/store/useAuthStore';

export function useFavoriteToggle(noticeItem) {
  const token = useAuthStore(state => state.token);
  const favorites = useAuthStore(state => state.favorites);
  const addFavoriteItem = useAuthStore(state => state.addFavoriteItem);
  const removeFavoriteItem = useAuthStore(state => state.removeFavoriteItem);

  const [isToggling, setIsToggling] = useState(false);

  const isPetFavorite = favorites.some(fav => fav._id === noticeItem?._id);

  async function toggleFavorite() {
    if (isToggling || !noticeItem?._id) return;

    setIsToggling(true);

    try {
      if (isPetFavorite) {
        const response = await removeNoticeFromFavorites(noticeItem._id, token);
        if (!response?.success) {
          toast.error(response?.error || 'Failed to remove from favorites');
          return;
        }
        removeFavoriteItem(noticeItem._id);
        toast.success('Pet removed from favorites');
      } else {
        const response = await addNoticeToFavorites(noticeItem._id, token);
        if (!response?.success) {
          toast.error(response?.error || 'Failed to add to favorites');
          return;
        }
        addFavoriteItem(noticeItem);
        toast.success('Pet added to favorites.');
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsToggling(false);
    }
  }

  return { isPetFavorite, isToggling, toggleFavorite };
}
