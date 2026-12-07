import { Suspense } from 'react';
import NoticesList from '@/components/Notices/NoticesList';
import Title from '@/components/Title';
import { parseSearchParams } from '@/helpers/parseSearchParams';
import NoticeFilter from '@/components/Notices/NoticeFilter';

export default async function NoticesPage({ searchParams }) {
  const { searchQuery, currentPage, perPage, resolvedParams } =
    await parseSearchParams(searchParams);
  return (
    <section className="pt-8.5 pb-20">
      <Title>Find your favorite pet</Title>

      <Suspense fallback="">
        <NoticeFilter />
      </Suspense>

      <Suspense fallback="">
        <NoticesList
          searchQuery={searchQuery}
          currentPage={currentPage}
          perPage={perPage}
          searchParams={resolvedParams}
        />
      </Suspense>
    </section>
  );
}
