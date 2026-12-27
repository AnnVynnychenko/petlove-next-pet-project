'use client';

import Icon from '@/components/Icon';
import { useAuthStore } from '@/store/useAuthStore';
import Image from 'next/image';
import Link from 'next/link';

export default function UserAvatar() {
  const avatar = useAuthStore(state => state.user?.avatar);
  const userName = useAuthStore(state => state.user?.name);

  return (
    <Link
      href="/profile"
      className="relative flex items-center justify-center size-10 bg-lightAccent rounded-full text-accent overflow-hidden"
      aria-label="Go to profile"
    >
      {avatar ? (
        <Image
          src={avatar}
          alt={userName ? `${userName} photo` : 'User avatar'}
          fill
          sizes={40}
          priority={true}
          className="object-cover"
        />
      ) : (
        <Icon name="user" className="size-5 shrink-0" />
      )}
    </Link>
  );
}
