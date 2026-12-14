import { SORT_OPTIONS } from '@/constants/noticesFilters/radioButtonsConfig';
import { updateSearchParams } from '@/helpers/updateSearchParams';

export function getActiveSort(searchParams) {
  const byPopularity = searchParams.get('byPopularity');
  const byPrice = searchParams.get('byPrice');

  if (byPopularity === 'false') return 'popular';
  if (byPopularity === 'true') return 'unpopular';
  if (byPrice === 'true') return 'cheap';
  if (byPrice === 'false') return 'expensive';
  return '';
}

export function handleToggleSort({
  router,
  searchParams,
  activeSort,
  selectedValue,
}) {
  if (activeSort === selectedValue) {
    updateSearchParams(router, searchParams, {
      byPopularity: null,
      byPrice: null,
      page: null,
    });
    return;
  }

  const chosen = SORT_OPTIONS.find(option => option.value === selectedValue);
  if (!chosen) return;

  updateSearchParams(router, searchParams, {
    ...chosen.params,
    page: null,
  });
}
