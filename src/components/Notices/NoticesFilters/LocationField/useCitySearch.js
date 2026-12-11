import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MAX_CHARS,
  MIN_CHARS,
} from '@/components/Notices/NoticesFilters/LocationField/locationField.helpers';
import { getUkrainianCities } from '@/actions/notices/filterNotices';
import { getCityTitle } from '@/helpers/formatCityTitle';

const DEBOUNCE_MS = 300;

export function useCitySearch() {
  const [cities, setCities] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const timerRef = useRef(null);

  const cityOptions = cities.map(city => ({
    value: city._id,
    label: getCityTitle(city),
  }));

  const cancelSearch = useCallback(() => clearTimeout(timerRef.current), []);

  function resetMenu() {
    setCities([]);
    setIsOpen(false);
  }

  function searchCities(rawQuery) {
    cancelSearch();

    const query = (rawQuery || '').trim();

    if (!query || query.length < MIN_CHARS || query.length > MAX_CHARS) {
      resetMenu();
      return;
    }

    timerRef.current = setTimeout(async () => {
      setIsLoading(true);
      try {
        const result = await getUkrainianCities(query);
        if (!result?.success || !result?.data?.length) {
          setCities([]);
          return;
        }

        setCities(result.data);
      } catch {
        setCities([]);
      } finally {
        setIsLoading(false);
        setIsOpen(true);
      }
    }, DEBOUNCE_MS);
  }

  useEffect(() => cancelSearch, [cancelSearch]);

  return {
    cityOptions,
    hasCities: cities.length > 0,
    isOpen,
    setIsOpen,
    isLoading,
    searchCities,
    cancelSearch,
    resetMenu,
  };
}
