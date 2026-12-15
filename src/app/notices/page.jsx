import { Suspense } from 'react';
import Title from '@/components/Title';
import { parseSearchParams } from '@/helpers/parseSearchParams';
import FiltersSkeleton from '@/components/Skeleton/NoticesSkeleton/FiltersSkeleton';
import NoticesFiltersSection from '@/components/Notices/NoticesFilters/NoticesFiltersSection';
import NoticesListSection from '@/components/Notices/NoticesListSection';
import NoticesListSkeleton from '@/components/Skeleton/NoticesSkeleton/NoticesListSkeleton';

export default async function NoticesPage({ searchParams }) {
  const { filters, searchQuery, currentPage, perPage } =
    await parseSearchParams(searchParams);

  return (
    <section className="pt-8.5 pb-20">
      <Title>Find your favorite pet</Title>

      <Suspense fallback={<FiltersSkeleton />}>
        <NoticesFiltersSection />
      </Suspense>

      <Suspense fallback={<NoticesListSkeleton />}>
        <NoticesListSection
          filters={filters}
          searchQuery={searchQuery}
          currentPage={currentPage}
          perPage={perPage}
        />
      </Suspense>
    </section>
  );
}
