'use server';

import { API_URL } from '@/constants/auth/baseApiUrl';
import { handleApiRequest } from '@/helpers/handleApiRequest';

const FIELDS = ['name', 'email', 'phone', 'avatar'];

export async function updateUserProfile(data = {}, token = '') {
  if (!token) {
    return {
      success: false,
      error: 'Unauthorized: missing auth token',
    };
  }

  const payload = {};

  for (const field of FIELDS) {
    const value = data[field];

    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed !== '') payload[field] = trimmed;
    }
  }

  const fetchPromise = fetch(`${API_URL}/users/current/edit`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  return handleApiRequest(fetchPromise);
}
