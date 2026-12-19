'use server';

import { API_URL } from '@/constants/auth/baseApiUrl';
import { handleApiRequest } from '@/helpers/handleApiRequest';

export async function getUkrainianCities(locationQuery = '') {
  const params = new URLSearchParams();

  if (locationQuery) params.append('keyword', locationQuery);

  const fetchPromise = fetch(`${API_URL}/cities/?${params.toString()}`, {
    cache: 'no-store',
  });

  return handleApiRequest(fetchPromise);
}

export async function getCategories() {
  const fetchPromise = fetch(`${API_URL}/notices/categories`, {
    next: { revalidate: 60 * 60 * 24 },
  });

  return handleApiRequest(fetchPromise);
}

export async function getGenders() {
  const fetchPromise = fetch(`${API_URL}/notices/sex`, {
    cache: 'force-cache',
  });

  return handleApiRequest(fetchPromise);
}

export async function getTypes() {
  const fetchPromise = fetch(`${API_URL}/notices/species`, {
    next: { revalidate: 60 * 60 * 24 },
  });

  return handleApiRequest(fetchPromise);
}
