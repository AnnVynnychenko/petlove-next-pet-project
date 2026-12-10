'use server';

import { handleApiRequest } from '@/helpers/handleApiRequest';

const API_URL = process.env.API_URL;

export async function getNews(searchQuery = '', currentPage = 1, perPage = 6) {
  const params = new URLSearchParams();

  if (searchQuery) params.set('keyword', searchQuery);
  params.set('page', currentPage);
  params.set('limit', perPage);

  const fetchPromise = fetch(`${API_URL}/news?${params.toString()}`, {
    next: { revalidate: 300 },
  });

  return handleApiRequest(fetchPromise);
}
