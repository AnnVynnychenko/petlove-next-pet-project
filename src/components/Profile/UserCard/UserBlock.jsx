'use client';

import Image from 'next/image';
import Icon from '@/components/Icon';
import { useAuthStore } from '@/store/useAuthStore';
import { useId, useState } from 'react';

const avatarBtnStyle = `
  relative flex items-center justify-center w-23.5 h-23.5 bg-lightAccent
  rounded-full overflow-hidden cursor-pointer outline-none
  transition-colors duration-[var(--duration-custom)] ease-custom
  group-hover:bg-hoverBtn group-focus-within:bg-hoverBtn
  `;

export default function UserBlock({ onClick }) {
  const labelId = useId();
  const user = useAuthStore(state => state.user);
  const [draftPreview, setDraftPreview] = useState(null);

  const userName = user?.name || 'User';
  const serverAvatar = user?.avatar;
  const displayAvatar = draftPreview || serverAvatar;

  return (
    <div className="group flex flex-col gap-2 items-center justify-center">
      <button
        type="button"
        onClick={onClick}
        className={avatarBtnStyle}
        aria-label={serverAvatar ? `Change photo for ${userName}` : undefined}
        aria-labelledby={!serverAvatar ? labelId : undefined}
      >
        {serverAvatar ? (
          <Image
            src={serverAvatar}
            alt={`${userName} photo`}
            fill
            sizes="94px"
            priority={true}
            className="object-cover"
          />
        ) : (
          <Icon
            name="user"
            className="size-10 text-accent m-auto"
            aria-hidden="true"
          />
        )}
      </button>
      {!serverAvatar && (
        <button
          type="button"
          id={labelId}
          onClick={onClick}
          className="text-xs underline tracking-tight-soft cursor-pointer outline-accent"
        >
          Upload photo
        </button>
      )}
    </div>
  );
}
