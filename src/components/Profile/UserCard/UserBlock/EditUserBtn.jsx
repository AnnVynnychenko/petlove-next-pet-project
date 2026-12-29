'use client';

import Icon from '@/components/Icon';
import { useAuthStore } from '@/store/useAuthStore';

export default function EditUserBtn({ onClick }) {
  const user = useAuthStore(state => state.user);
  const userName = user?.name || 'User';

  return (
    <div className="flex justify-between gap-2">
      <div className="flex gap-1 px-3.5 py-2.5 bg-accent rounded-30">
        <span className="text-sm text-white leading-tight-custom tracking-tight-soft">
          User
        </span>
        <Icon name="user" className="size-4.5 text-white" aria-hidden="true" />
      </div>
      <button
        type="button"
        aria-label={`Edit ${userName} information`}
        className="flex items-center justify-center size-9.5 rounded-full bg-lightAccent outline-none transition-colors duration-[var(--duration-custom)] ease-custom hover:bg-hoverBtn focus-visible:bg-hoverBtn shrink-0"
        onClick={onClick}
      >
        <Icon name="edit" className="size-4.5 text-accent" aria-hidden="true" />
      </button>
    </div>
  );
}
