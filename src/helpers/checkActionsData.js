export function checkActionsData(
  result,
  emptyMessage = 'Nothing found for your search.'
) {
  if (!result?.success) {
    return { items: [], error: result?.error || 'Something went wrong.' };
  }

  const items = Array.isArray(result?.data?.results) ? result.data.results : [];

  if (!items?.length) {
    return { items: [], error: emptyMessage };
  }

  return { items, error: null };
}
