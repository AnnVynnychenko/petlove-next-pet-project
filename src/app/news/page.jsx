import { Suspense } from 'react';
import NewsList from '@/components/News/NewsList';
import SearchField from '@/components/SearchField';
import NewsListSkeleton from '@/components/Skeleton/NewsSkeleton/NewsListSkeleton';
import SearchFieldSkeleton from '@/components/Skeleton/SearchFieldSkeleton';
import Title from '@/components/Title';
import { parseSearchParams } from '@/helpers/parseSearchParams';
import { SEARCH_FIELD } from '@/constants/noticesFilters/filtersConfig';

export default async function NewsPage({ searchParams }) {
  const { searchQuery, currentPage, perPage, resolvedParams } =
    await parseSearchParams(searchParams);

  const { name, placeholder, type } = SEARCH_FIELD;

  return (
    <section className="pt-8.5 pb-20">
      <Title>News</Title>

      <Suspense fallback={<SearchFieldSkeleton className="mt-5" />}>
        <SearchField
          className="mt-5"
          name={name}
          placeholder={placeholder}
          type={type}
        />
      </Suspense>

      <Suspense fallback={<NewsListSkeleton />}>
        <NewsList
          searchQuery={searchQuery}
          currentPage={currentPage}
          perPage={perPage}
          searchParams={resolvedParams}
        />
      </Suspense>
    </section>
  );
}
