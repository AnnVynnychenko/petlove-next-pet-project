export const SORT_OPTIONS = [
  {
    label: 'Popular',
    value: 'popular',
    params: { byPopularity: 'false', byPrice: null },
  },
  {
    label: 'Unpopular',
    value: 'unpopular',
    params: { byPopularity: 'true', byPrice: null },
  },
  {
    label: 'Cheap',
    value: 'cheap',
    params: { byPrice: 'true', byPopularity: null },
  },
  {
    label: 'Expensive',
    value: 'expensive',
    params: { byPrice: 'false', byPopularity: null },
  },
];
