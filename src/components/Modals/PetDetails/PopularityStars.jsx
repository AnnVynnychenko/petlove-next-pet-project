import Icon from '@/components/Icon';
import { twMerge } from 'tailwind-merge';

const MAX_RATING_STARS = 5;

export default function PopularityStars({ popularity }) {
  const safePopularity = Math.max(Number(popularity) || 0, 0);

  return (
    <div
      className="flex items-center gap-[2px] shrink-0 mt-2.5"
      aria-label={`Popularity: ${popularity}`}
    >
      <div className="flex gap-1">
        {Array.from({ length: MAX_RATING_STARS }).map((_, index) => {
          const isFilled =
            index < safePopularity ? 'text-gold' : 'text-textMain/5';
          return (
            <Icon
              key={index}
              name="star"
              className={twMerge('size-4 text-gold shrink-0', isFilled)}
            />
          );
        })}
      </div>
      <span className="text-sm leading-tight-custom">{safePopularity}</span>
    </div>
  );
}
