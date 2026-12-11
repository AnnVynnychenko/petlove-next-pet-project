import { DisplayError } from '@/components/DisplayError';
import Pagination from '@/components/Pagination/Pagination';
import NoticeCard from '@/components/Notices/NoticeCard';
import { checkActionsData } from '@/helpers/checkActionsData';

export default function NoticesList({ currentPage, searchQuery, result }) {
  const { items, error } = checkActionsData(result);

  if (error) {
    return <DisplayError>{error}</DisplayError>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 w-full mt-8">
        {items.map((petDetails, index) => (
          <NoticeCard
            key={petDetails._id}
            petDetails={petDetails}
            index={index}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={result.data?.totalPages}
        searchQuery={searchQuery}
      />
    </>
  );
}
