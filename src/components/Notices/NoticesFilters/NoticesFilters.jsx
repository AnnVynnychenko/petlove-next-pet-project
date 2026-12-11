'use client';

import SearchField from '@/components/SearchField';
import {
  CATEGORY_SELECT,
  LOCATION_FIELD,
  SEARCH_FIELD,
} from '@/constants/filtersConfig';
import LocationField from '@/components/Notices/NoticesFilters/LocationField/LocationField';
import FilterSelect from '@/components/Notices/NoticesFilters/FilterSelect/FilterSelect';

export default function NoticesFilters({ filtersOptions }) {
  const { name, placeholder, type } = SEARCH_FIELD;

  const { name: locationName, placeholder: locationPlaceholder } =
    LOCATION_FIELD;

  const { name: categoryName, placeholder: categoryPlaceholder } =
    CATEGORY_SELECT;

  return (
    <div className="w-full mt-10 p-5 bg-lightAccent rounded-30">
      <div className="flex flex-col gap-3">
        <SearchField
          className="bg-white"
          classNameInput="placeholder:text-textMain"
          name={name}
          placeholder={placeholder}
          type={type}
        />
        <div className="flex gap-2">
          <FilterSelect
            name={categoryName}
            placeholder={categoryPlaceholder}
            filtersOptions={filtersOptions.categories}
          />
        </div>
        <LocationField name={locationName} placeholder={locationPlaceholder} />
      </div>
    </div>
  );
}
