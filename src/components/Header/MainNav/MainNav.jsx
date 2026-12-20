'use client';

import LinkMainNav from '@/components/Header/MainNav/LinkMainNav';
import { useFindPath } from '@/hooks/useFindPath';
import { useAuthStore } from '@/store/useAuthStore';

export default function MainNav({ className = '', onClose = () => {} }) {
  const { isFriends, isNews, isNotices, isProfile } = useFindPath();
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);

  return (
    <nav className={`w-[119px] ${className}`}>
      <ul className="flex flex-col gap-[10px]">
        <LinkMainNav
          href="/news"
          onClose={onClose}
          className={isNews && 'border-white/50'}
          aria-current={isNews ? 'page' : undefined}
        >
          News
        </LinkMainNav>
        <LinkMainNav
          href="/notices"
          onClose={onClose}
          className={isNotices && 'border-white/50'}
          aria-current={isNotices ? 'page' : undefined}
        >
          Find pet
        </LinkMainNav>
        <LinkMainNav
          href="/friends"
          onClose={onClose}
          className={isFriends && 'border-white/50'}
          aria-current={isFriends ? 'page' : undefined}
        >
          Our friends
        </LinkMainNav>
        {isLoggedIn && (
          <LinkMainNav
            href="/profile"
            onClose={onClose}
            className={isProfile && 'border-white/50'}
            aria-current={isProfile ? 'page' : undefined}
          >
            Profile
          </LinkMainNav>
        )}
      </ul>
    </nav>
  );
}
