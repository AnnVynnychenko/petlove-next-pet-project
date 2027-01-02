'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { PulseLoader } from 'react-spinners';
import Icon from '@/components/Icon';
import defaultNoticeImg from '@images/notices/default-notice-img.webp';
import ButtonLink from '@/components/Buttons/ButtonLink';
import CardImgBg from '@/components/CardImgBg';
import PetInfo from '@/components/PetInfo';
import { formatPrice } from '@/helpers/formatPrice';
import { useAuthStore } from '@/store/useAuthStore';
import { useToggle } from '@/hooks/useToggle';
import ModalAttention from '@/components/Modals/ModalAttention';
import { formatDateDot } from '@/helpers/formatDate';
import { useFavoriteToggle } from '@/hooks/useFavoriteToggle';

export default function NoticeCard({ petDetails, index }) {
  const router = useRouter();
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const hasHydrated = useAuthStore(state => state._hasHydrated);
  const isProfileLoaded = useAuthStore(state => state.isProfileLoaded);
  const addViewedItem = useAuthStore(state => state.addViewedItem);

  const [isPending, startTransition] = useTransition();
  const { isOpen: isModalAttentionOpen, toggle: toggleModalAttention } =
    useToggle(false);
  const { isPetFavorite, isToggling, toggleFavorite } =
    useFavoriteToggle(petDetails);

  const {
    _id,
    species,
    category,
    price,
    title,
    name,
    birthday: rawBirthday,
    sex,
    imgURL,
    comment,
    popularity,
  } = petDetails;

  const birthday = formatDateDot(rawBirthday);

  const detailedInfo = {
    name,
    birthday,
    sex,
    species,
    category,
  };

  const src = imgURL ? imgURL : defaultNoticeImg;
  const alt = title || "Pet's photo";

  const formattedPrice = formatPrice(price);

  const isIconReady = hasHydrated && (!isLoggedIn || isProfileLoaded);

  function handleLearnMoreClick() {
    if (!isLoggedIn) {
      toggleModalAttention(true);
      return;
    }

    addViewedItem(petDetails);

    startTransition(() => {
      router.push(`/notices/${_id}`);
    });
  }

  function handleToggleFavoriteClick() {
    if (!isLoggedIn) {
      toggleModalAttention(true);
      return;
    }
    toggleFavorite();
  }

  return (
    <>
      <article className="flex flex-col w-full h-[454px] p-6 bg-white rounded-2xl text-textSecondary overflow-hidden">
        <CardImgBg
          src={src}
          alt={alt}
          index={index}
          className="h-44.5 shrink-0"
        />
        <div className="flex justify-between gap-2 mt-6 shrink-0">
          <h2 className="font-bold leading-heading-custom min-w-0 flex-1 line-clamp-1 break-words">
            {title}
          </h2>
          <div className="flex items-center gap-1 shrink-0">
            <Icon name="star" className="size-4 text-gold shrink-0" />
            <span className="text-sm leading-tight-custom">{popularity}</span>
          </div>
        </div>
        <div className="flex flex-col gap-4 mt-2">
          <PetInfo detailedInfo={detailedInfo} className="shrink-0" />
          {comment && (
            <p className="min-h-0 overflow-hidden text-sm leading-tight-custom tracking-tight-soft line-clamp-2 break-words">
              {comment}
            </p>
          )}
        </div>
        <div className="mt-auto shrink-0">
          {formattedPrice && (
            <data
              value={formattedPrice}
              className="block mt-4 font-bold leading-heading-custom"
            >
              {formattedPrice}
            </data>
          )}
          <div className="flex w-full gap-2.5 mt-3">
            <ButtonLink
              type="button"
              variant="primary"
              disabled={isPending}
              className="h-11.5 flex-1 py-3.5"
              onClick={handleLearnMoreClick}
            >
              {isPending ? (
                <PulseLoader color="var(--color-white)" size={8} />
              ) : (
                'Learn more'
              )}
            </ButtonLink>
            <button
              type="button"
              disabled={isToggling}
              aria-label={
                isPetFavorite ? 'Remove from favorites' : 'Add to favorites'
              }
              aria-pressed={isPetFavorite ? 'true' : 'false'}
              className="flex items-center justify-center size-11.5 rounded-full bg-lightAccent transition-color duration-[var(--duration-custom)] ease-custom hover:bg-hoverBtn focus-visible:bg-hoverBtn shrink-0"
              onClick={handleToggleFavoriteClick}
            >
              {!isIconReady ? null : isPetFavorite ? (
                <Icon
                  name="trash"
                  className="size-4.5 text-accent"
                  aria-hidden="true"
                />
              ) : (
                <Icon
                  name="heart"
                  className="size-4.5 text-accent stroke-[1.5]"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </article>
      {isModalAttentionOpen && (
        <ModalAttention onClose={toggleModalAttention} />
      )}
    </>
  );
}
