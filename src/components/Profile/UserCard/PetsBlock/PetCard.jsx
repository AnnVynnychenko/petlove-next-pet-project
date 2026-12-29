'use client';

import Icon from '@/components/Icon';
import PetInfo from '@/components/PetInfo';
import { formatDateDot } from '@/helpers/formatDate';
import { useFavoriteToggle } from '@/hooks/useFavoriteToggle';
import Image from 'next/image';

export default function PetCard({ favoritePet }) {
  const {
    imgURL,
    title,
    name,
    birthday: rawBirthday,
    sex,
    species,
  } = favoritePet;
  const { toggleFavorite } = useFavoriteToggle(favoritePet);

  const birthday = formatDateDot(rawBirthday);

  const detailedInfo = {
    name,
    birthday,
    sex,
    species,
  };

  return (
    <div className="w-full pl-4 pt-3 pr-3 pb-4 bg-white border border-textMain/10 rounded-[20px]">
      <div className="flex items-start gap-1">
        <div className="flex gap-3.5 flex-1 min-w-0 mt-1">
          <div className="relative size-16.5 rounded-full overflow-hidden bg-textMain/10 shrink-0">
            <Image
              src={imgURL}
              alt={title ? title : "Pet's photo"}
              fill
              sizes="(max-width: 640px) 100vw, 100vw"
              priority={true}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 min-w-0 flex-1">
            <h3 className="text-sm text-textSecondary font-bold leading-tight-custom truncate">
              {title}
            </h3>
            <PetInfo
              detailedInfo={detailedInfo}
              className="flex-wrap justify-start gap-x-2.5 gap-y-1.5"
            />
          </div>
        </div>
        <button
          type="button"
          aria-label="Remove from favorites"
          className="flex items-center justify-center size-7.5 rounded-full bg-lightAccent transition-color duration-[var(--duration-custom)] ease-custom hover:bg-hoverBtn focus-visible:bg-hoverBtn shrink-0"
          onClick={toggleFavorite}
        >
          <Icon
            name="trash"
            className="size-4 text-accent"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
