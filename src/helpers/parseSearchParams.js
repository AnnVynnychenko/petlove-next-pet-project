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
  const category = normalizeParam(resolvedParams.category);
  const gender = normalizeParam(resolvedParams.sex);
  const type = normalizeParam(resolvedParams.species);
  const byPrice = normalizeParam(resolvedParams.byPrice);
  const byPopularity = normalizeParam(resolvedParams.byPopularity);

  const currentPage = Number(resolvedParams?.page) || 1;
  const perPage = 6;

  const filters = {
    ...(searchQuery && { search: searchQuery }),
    ...(location && { location }),
    ...(category && { category }),
    ...(gender && { sex: gender }),
    ...(type && { species: type }),
    ...(byPrice && { byPrice }),
    ...(byPopularity && { byPopularity }),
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
