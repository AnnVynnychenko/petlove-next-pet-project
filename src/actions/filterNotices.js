'use server';

import { handleApiRequest } from '@/helpers/handleApiRequest';

const API_URL = process.env.API_URL;

export async function findOnLocation(locationQuery = '') {
  const params = new URLSearchParams();

  if (locationQuery) params.append('keyword', locationQuery);

  const fetchPromise = fetch(`${API_URL}/cities/?${params.toString()}`, {
    cache: 'no-store',
  });

  return handleApiRequest(fetchPromise);
}
