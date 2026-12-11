import toast from 'react-hot-toast';

export const MIN_CHARS = 3;
export const MAX_CHARS = 48;

export function isErasingSelectedValue(nextVal, prevLength, hasSelectedCity) {
  return Boolean(hasSelectedCity) && nextVal.length < prevLength;
}

export function validateLocationQuery(query) {
  if (!query) {
    return 'Enter search request, please!';
  }

  if (query.length < MIN_CHARS) {
    return `Enter at least ${MIN_CHARS} characters`;
  }

  if (query.length > MAX_CHARS) {
    return `Enter less then ${MAX_CHARS + 1} characters`;
  }

  return null;
}
