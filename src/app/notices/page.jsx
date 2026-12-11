import { Suspense } from 'react';
import NoticesList from '@/components/Notices/NoticesList';
import Title from '@/components/Title';
import { parseSearchParams } from '@/helpers/parseSearchParams';
import NoticesFilters from '@/components/Notices/NoticesFilters/NoticesFilters';
import { getNotices } from '@/actions/notices/getNotices';
import {
  getCategories,
  getGenders,
  getTypes,
} from '@/actions/notices/filterNotices';

function extractOptions(result) {
  if (!result?.success) return [];
  if (Array.isArray(result.data)) return result.data;
  return [];
}

export default async function NoticesPage({ searchParams }) {
  const { filters, searchQuery, currentPage, perPage } =
    await parseSearchParams(searchParams);

  const [noticeData, categoriesData, gendersData, typesData] =
    await Promise.all([
      getNotices(filters, searchQuery, currentPage, perPage),
      getCategories(),
      getGenders(),
      getTypes(),
    ]);

  const filtersOptions = {
    categories: extractOptions(categoriesData),
    genders: extractOptions(gendersData),
    types: extractOptions(typesData),
  };

  return (
    <section className="pt-8.5 pb-20">
      <Title>Find your favorite pet</Title>

      <Suspense fallback="">
        <NoticesFilters filtersOptions={filtersOptions} />
      </Suspense>

      <Suspense fallback="">
        <NoticesList
          searchQuery={searchQuery}
          currentPage={currentPage}
          result={noticeData}
        />
      </Suspense>
    </section>
  );
}
