import { getNoticeDetails } from '@/actions/notices/noticesActions';
import { useAuthStore } from '@/store/useAuthStore';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export function useNoticeDetails(id, onClose) {
  const token = useAuthStore(state => state.token);
  const hasHydrated = useAuthStore(state => state._hasHydrated);

  const [loadedPet, setLoadedPet] = useState(null);

  useEffect(() => {
    if (!id || !hasHydrated) return;
    let isCancelled = false;

    getNoticeDetails(id, token)
      .then(response => {
        if (isCancelled) return;

        const hasValidPet =
          Boolean(response.data) &&
          typeof response.data === 'object' &&
          Boolean(
            response.data._id || response.data.title || response.data.name
          );

        if (!response.success || !hasValidPet) {
          toast.error(response.error || 'Pet details not found');
          onClose?.();
          return;
        }

        setLoadedPet({ id, data: response.data });
      })
      .catch(() => {
        if (isCancelled) return;
        toast.error('Something went wrong. Please try again.');
        onClose?.();
      });

    return () => {
      isCancelled = true;
    };
  }, [id, token, hasHydrated, onClose]);

  const petDetails = loadedPet?.id === id ? loadedPet.data : null;
  const isLoading = !hasHydrated || (Boolean(id) && !petDetails);

  return { petDetails, isLoading };
}
