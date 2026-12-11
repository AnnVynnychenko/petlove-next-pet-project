function normalizeParam(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || trimmed === 'undefined' || trimmed === 'null') return '';
  return trimmed;
}

export const parseSearchParams = async searchParams => {
  const resolvedParams = (await searchParams) || {};

  const searchQuery = normalizeParam(resolvedParams.search);
  const location = normalizeParam(resolvedParams.location);
  const locationName = normalizeParam(resolvedParams.locationName);
  const category = normalizeParam(resolvedParams.category);
  const gender = normalizeParam(resolvedParams.gender);
  const type = normalizeParam(resolvedParams.type);

  const currentPage = Number(resolvedParams?.page) || 1;
  const perPage = 6;

  const filters = {
    ...(searchQuery && { search: searchQuery }),
    ...(location && { location }),
    ...(locationName && { locationName }),
    ...(category && { category }),
    ...(gender && { gender }),
    ...(type && { type }),
  };

  return {
    searchQuery,
    location,
    category,
    gender,
    type,
    filters,
    currentPage,
    perPage,
    resolvedParams,
  };
};
