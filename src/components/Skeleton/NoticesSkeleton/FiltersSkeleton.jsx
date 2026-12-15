import { SORT_OPTIONS } from '@/constants/noticesFilters/radioButtonsConfig';
import SearchFieldSkeleton from '../SearchFieldSkeleton';

const RADIO_BUTTONS_COUNT = SORT_OPTIONS.length;

export default function FiltersSkeleton() {
  return (
    <div
      className="w-full mt-10 p-5 bg-lightAccent rounded-30 bg-textMain/5 animate-pulse"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3">
        <SearchFieldSkeleton />
        <div className="flex gap-2 w-full">
          <SearchFieldSkeleton className="flex-1" />
          <SearchFieldSkeleton className="flex-1" />
        </div>
        <SearchFieldSkeleton />
        <SearchFieldSkeleton />
      </div>
      <div className="flex flex-wrap items-center gap-2.5 mt-5 pt-5 border-t border-textMain/10 animate-pulse">
        {Array.from({ length: RADIO_BUTTONS_COUNT }).map((_, index) => (
          <div
            key={index}
            className="w-22 h-10 bg-textMain/10 animate-pulse rounded-30"
          ></div>
        ))}
      </div>
      <div className="mx-auto w-25 h-10 bg-textMain/10 animate-pulse rounded-30"></div>
    </div>
  );
}
