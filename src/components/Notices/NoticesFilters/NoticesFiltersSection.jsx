import {
  getCategories,
  getGenders,
  getTypes,
} from '@/actions/notices/filterNotices';
import NoticesFilters from '@/components/Notices/NoticesFilters/NoticesFilters';

function extractOptions(result) {
  if (!result?.success) return [];
  if (Array.isArray(result.data)) return result.data;
  return [];
}

export default async function NoticesFiltersSection() {
  const [categoriesData, gendersData, typesData] = await Promise.all([
    getCategories(),
    getGenders(),
    getTypes(),
  ]);

  const filtersOptions = {
    categories: extractOptions(categoriesData),
    genders: extractOptions(gendersData),
    types: extractOptions(typesData),
  };

  return <NoticesFilters filtersOptions={filtersOptions} />;
}
