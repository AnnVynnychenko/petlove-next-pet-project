'use client';

import SearchField from '@/components/SearchField';
import { LOCATION_FIELD, SEARCH_FIELD } from '@/constants/searchField';
import LocationField from '@/components/Notices/LocationField/LocationField';

export default function NoticeFilter() {
  const { name, placeholder, type } = SEARCH_FIELD;
  const {
    name: locationName,
    placeholder: locationPlaceholder,
    type: locationTypeButton,
  } = LOCATION_FIELD;
  return (
    <div className="w-full mt-10 p-5 bg-lightAccent rounded-30">
      <SearchField
        className="bg-white mb-3"
        name={name}
        placeholder={placeholder}
        type={type}
      />
      <LocationField
        name={locationName}
        placeholder={locationPlaceholder}
        type={locationTypeButton}
      />
    </div>
  );
}
