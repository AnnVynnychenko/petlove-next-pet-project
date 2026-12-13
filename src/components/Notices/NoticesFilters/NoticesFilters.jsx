'use client';

import SearchField from '@/components/SearchField';
import {
  CATEGORY_SELECT,
  GENDER_SELECT,
  LOCATION_FIELD,
  SEARCH_FIELD,
  TYPE_SELECT,
} from '@/constants/filtersConfig';
import LocationField from '@/components/Notices/NoticesFilters/LocationField/LocationField';
import FilterSelect from '@/components/Notices/NoticesFilters/FilterSelect/FilterSelect';

export default function NoticesFilters({ filtersOptions }) {
  const { name, placeholder, type } = SEARCH_FIELD;

  const { name: locationName, placeholder: locationPlaceholder } =
    LOCATION_FIELD;

  const { name: categoryName, placeholder: categoryPlaceholder } =
    CATEGORY_SELECT;

  const { name: genderName, placeholder: genderPlaceholder } = GENDER_SELECT;

  const { name: typeName, placeholder: typePlaceholder } = TYPE_SELECT;

  return (
    <div className="w-full mt-10 p-5 bg-lightAccent rounded-30">
      <div className="flex flex-col gap-3">
        <SearchField
          className="bg-white"
          classNameInput="border-white placeholder:text-textMain"
          name={name}
          placeholder={placeholder}
          type={type}
        />
        <div className="flex gap-2 w-full">
          <FilterSelect
            name={categoryName}
            placeholder={categoryPlaceholder}
            filterOptions={filtersOptions.categories}
            containerStyles="flex-1"
          />
          <FilterSelect
            name={genderName}
            placeholder={genderPlaceholder}
            filterOptions={filtersOptions.genders}
            containerStyles="flex-1"
          />
        </div>
        <FilterSelect
          name={typeName}
          placeholder={typePlaceholder}
          filterOptions={filtersOptions.types}
        />
        <LocationField name={locationName} placeholder={locationPlaceholder} />
      </div>
    </div>
  );
}
