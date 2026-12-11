import { getNews } from '@/actions/getNews';
import { DisplayError } from '@/components/DisplayError';
import NewsCard from '@/components/News/NewsCard';
import Pagination from '@/components/Pagination/Pagination';
import { checkActionsData } from '@/helpers/checkActionsData';

export default async function NewsList({
  searchQuery,
  currentPage,
  perPage,
  searchParams,
}) {
  const result = await getNews(searchQuery, currentPage, perPage);
  const { items, error } = checkActionsData(result);

  if (error) {
    return <DisplayError>{error}</DisplayError>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 w-full mt-6">
        {items.map((newsItem, index) => (
          <NewsCard key={newsItem._id} newsItem={newsItem} index={index} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={result.data?.totalPages}
        searchParams={searchParams}
      />
    </>
  );
}
