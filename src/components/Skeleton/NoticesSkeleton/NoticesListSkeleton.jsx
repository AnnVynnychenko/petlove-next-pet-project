import PaginationSkeleton from '../PaginationSkeleton';
import NoticeCardSkeleton from './NoticeCardSkeleton';

const NOTICE_CARD_COUNT = 6;

export default function NoticesListSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 gap-5 w-full mt-8" aria-hidden="true">
        {Array.from({ length: NOTICE_CARD_COUNT }).map((_, index) => (
          <NoticeCardSkeleton key={index} />
        ))}
      </div>
      <PaginationSkeleton />
    </>
  );
}
