import NewsCardSkeleton from '@/components/Skeleton/NewsSkeleton/NewsCardSkeleton';
import PaginationSkeleton from '@/components/Skeleton/PaginationSkeleton';

const NOTICE_CARD_COUNT = 6;

export default function NewsListSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 gap-6 w-full mt-6" aria-hidden="true">
        {Array.from({ length: NOTICE_CARD_COUNT }).map((_, index) => (
          <NewsCardSkeleton key={index} />
        ))}
      </div>
      <PaginationSkeleton />
    </>
  );
}
