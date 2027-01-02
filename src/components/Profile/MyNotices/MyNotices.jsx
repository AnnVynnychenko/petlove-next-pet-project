'use client';

import ButtonLink from '@/components/Buttons/ButtonLink';
import NoticeCard from '@/components/Notices/NoticeCard';
import { TABS } from '@/constants/profileTabs';
import { useAuthStore } from '@/store/useAuthStore';
import { useState } from 'react';
import { RingLoader } from 'react-spinners';
import { twMerge } from 'tailwind-merge';

export default function MyNotices() {
  const [activeTab, setActiveTab] = useState('favorites');

  const favorites = useAuthStore(state => state.favorites);
  const viewed = useAuthStore(state => state.viewed);
  const hasHydrated = useAuthStore(state => state._hasHydrated);
  const isProfileLoaded = useAuthStore(state => state.isProfileLoaded);

  const tabItems = { favorites, viewed };

  const displayedItems = tabItems[activeTab] || [];

  const isNoticesReady = hasHydrated && isProfileLoaded;

  return (
    <div className="mt-10">
      <div role="tablist" className="flex flex-wrap gap-2.5">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <ButtonLink
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={twMerge(
                'min-w-31',
                !isActive && 'bg-white text-textMain border-white'
              )}
            >
              {tab.label}
            </ButtonLink>
          );
        })}
      </div>

      {!isNoticesReady ? (
        <RingLoader
          color="var(--color-accent)"
          size="80px"
          className="mx-auto mt-20"
        />
      ) : !displayedItems.length ? (
        <p className="my-20 text-sm text-center leading-tight-custom tracking-tight-soft">
          Oops,{' '}
          <span className="font-bold text-accent">
            {"looks like there aren't any furries"}
          </span>{' '}
          {
            'on our adorable page yet. Do not worry! View your pets on the "find your favorite pet" page and add them to your favorites.'
          }
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 w-full mt-5">
          {displayedItems.map((petDetails, index) => (
            <li key={petDetails._id}>
              <NoticeCard petDetails={petDetails} index={index} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
