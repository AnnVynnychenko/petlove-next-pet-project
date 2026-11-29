import Image from 'next/image';
import { useState } from 'react';
import PopularityStars from '@/components/Modals/PetDetails/PopularityStars';
import PetInfo from '@/components/PetInfo';
import { formatDateDot } from '@/helpers/formatDate';
import { formatPrice } from '@/helpers/formatPrice';
import ButtonLink from '@/components/Buttons/ButtonLink';
import { PulseLoader } from 'react-spinners';

export default function PetContent({ petDetails }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isPetFavorite, setIsPetFavorite] = useState(true);

  const checkFavorites = isPetFavorite ? 'Remove from' : 'Add to';

  const {
    imgURL,
    title,
    category,
    popularity,
    name,
    sex,
    species,
    birthday: rawBirthday,
    comment,
    price,
  } = petDetails;

  const birthday = formatDateDot(rawBirthday);
  const formattedPrice = formatPrice(price);

  const detailedInfo = {
    name,
    birthday,
    sex,
    species,
  };

  function handleFavoriteClick() {}
  function handleContactClick() {}

  return (
    <div className="flex flex-col items-center flex-1 w-full">
      <div className="relative">
        <div className="relative size-30 rounded-full overflow-hidden bg-textMain/10">
          <Image
            src={imgURL}
            alt={title ? title : "Pet's photo"}
            fill
            sizes="(max-width: 640px) 100vw, 100vw"
            priority={true}
            className="object-cover"
          />
        </div>
        {category && (
          <span className="absolute top-0 left-0 flex items-center justify-center py-2 px-3.5 text-xs text-accent capitalize tracking-tight-soft bg-lightAccent rounded-full">
            {category}
          </span>
        )}
      </div>
      <h2 className="mt-5 font-bold leading-heading-custom line-clamp-1 break-words">
        {title}
      </h2>
      <PopularityStars popularity={popularity} />
      <PetInfo detailedInfo={detailedInfo} className="justify-around mt-6" />
      {comment && (
        <p className="mt-4 text-sm text-center leading-tight-custom tracking-tight-soft line-clamp-2 break-words">
          {comment}
        </p>
      )}
      <div className="w-full mt-auto pt-2 shrink-0">
        {formattedPrice && (
          <data
            value={formattedPrice}
            className="block mt-4 text-center font-bold leading-heading-custom"
          >
            {formattedPrice}
          </data>
        )}
        <div className="flex w-full gap-2.5 mt-5 tracking-tight-custom leading-heading-custom">
          <ButtonLink
            type="button"
            variant="primary"
            disabled={isLoading}
            className="h-11 flex-1 py-3"
            onClick={handleFavoriteClick}
          >
            {isLoading ? (
              <PulseLoader color="var(--color-white)" size={8} />
            ) : (
              checkFavorites
            )}
          </ButtonLink>
          <ButtonLink
            type="button"
            variant="secondary"
            className="h-11 flex-1 py-3"
            onClick={handleContactClick}
          >
            Contact
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
