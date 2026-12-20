'use client';

import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { RingLoader } from 'react-spinners';

export default function ProfileGuard({ children }) {
  const router = useRouter();
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const hasHydrated = useAuthStore(state => state._hasHydrated);

  useEffect(() => {
    if (hasHydrated && !isLoggedIn) {
      router.replace('/login');
    }
  }, [hasHydrated, isLoggedIn, router]);

  if (!hasHydrated || !isLoggedIn) {
    return (
      <RingLoader
        color="var(--color-accent)"
        size="80px"
        className="mx-auto mt-50"
      />
    );
  }

  return children;
}
