export function getCityTitle(city) {
  if (!city) return '';
  const { cityEn, stateEn, countyEn, useCounty } = city;
  const locations = [stateEn];

  if (Number(useCounty) && countyEn) locations.push(countyEn);
  if (cityEn) locations.push(cityEn);

  return locations.filter(Boolean).join(', ');
}
