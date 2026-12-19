'use server';

import { API_URL } from '@/constants/auth/baseApiUrl';
import { handleApiRequest } from '@/helpers/handleApiRequest';

function createHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getNoticeDetails(noticeId = '', token = '') {
  const fetchPromise = fetch(`${API_URL}/notices/${noticeId.toString()}`, {
    headers: createHeaders(token),
    cache: 'no-store',
  });

  return handleApiRequest(fetchPromise);
}

export async function addNoticeToFavorites(noticeId = '', token = '') {
  const fetchPromise = fetch(
    `${API_URL}/notices/favorites/add/${noticeId.toString()}`,
    {
      method: 'POST',
      headers: createHeaders(token),
      cache: 'no-store',
    }
  );

  return handleApiRequest(fetchPromise);
}

export async function removeNoticeFromFavorites(noticeId = '', token = '') {
  const fetchPromise = fetch(
    `${API_URL}/notices/favorites/remove/${noticeId.toString()}`,
    {
      method: 'DELETE',
      headers: createHeaders(token),
      cache: 'no-store',
    }
  );

  return handleApiRequest(fetchPromise);
}

export async function getCurrentUserFull(token = '') {
  const fetchPromise = fetch(`${API_URL}/users/current/full`, {
    headers: createHeaders(token),
    cache: 'no-store',
  });

  return handleApiRequest(fetchPromise);
}
