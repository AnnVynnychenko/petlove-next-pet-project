'use server';

import { API_URL } from '@/constants/auth/baseApiUrl';
import { handleApiRequest } from '@/helpers/handleApiRequest';

export async function getNotices(
  filters = {},
  searchQuery = '',
  currentPage = 1,
  perPage = 6
) {
  const params = new URLSearchParams();

  if (searchQuery) params.set('keyword', searchQuery);

  const paramMap = {
    location: 'locationId',
  };

  Object.entries(filters).forEach(([filter, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      const queryKey = paramMap[filter] || filter;
      params.set(queryKey, value);
    }
  });

  params.set('page', currentPage);
  params.set('limit', perPage);

  const fetchPromise = fetch(`${API_URL}/notices?${params.toString()}`, {
    cache: 'no-store',
  });

  return handleApiRequest(fetchPromise);
}
