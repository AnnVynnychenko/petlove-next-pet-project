'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import SearchField from '@/components/SearchField';
import { FILTER_FIELDS } from '@/constants/noticesFilters/filtersConfig';
import LocationField from '@/components/Notices/NoticesFilters/LocationField/LocationField';
import FilterSelect from '@/components/Notices/NoticesFilters/FilterSelect/FilterSelect';
import { SORT_OPTIONS } from '@/constants/noticesFilters/radioButtonsConfig';
import SortRadioButton from '@/components/Notices/NoticesFilters/SortRadioButton/SortRadioButton';
import {
  getActiveSort,
  handleToggleSort,
} from '@/components/Notices/NoticesFilters/SortRadioButton/sortRadioButtons.helpers';

export default function NoticesFilters({ filtersOptions }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeSort = getActiveSort(searchParams);

  return (
    <div className="w-full mt-10 p-5 bg-lightAccent rounded-30">
      <div className="flex flex-col gap-3">
        <SearchField
          {...FILTER_FIELDS.search}
          className="bg-white"
          classNameInput="border-white placeholder:text-textMain"
        />
        <div className="flex gap-2 w-full">
          <FilterSelect
            {...FILTER_FIELDS.category}
            filterOptions={filtersOptions.categories}
            containerStyles="flex-1"
          />
          <FilterSelect
            {...FILTER_FIELDS.gender}
            filterOptions={filtersOptions.genders}
            containerStyles="flex-1"
          />
        </div>
        <FilterSelect
          {...FILTER_FIELDS.type}
          filterOptions={filtersOptions.types}
        />
        <LocationField {...FILTER_FIELDS.location} />
      </div>
      <div
        role="radiogroup"
        aria-label="Sort notices"
        className="flex flex-wrap items-center gap-2.5 mt-5 pt-5 border-t border-textMain/10"
      >
        {SORT_OPTIONS.map(({ label, value }) => (
          <SortRadioButton
            key={value}
            label={label}
            value={value}
            isChecked={activeSort === value}
            onToggle={() =>
              handleToggleSort({
                selectedValue: value,
                activeSort,
                router,
                searchParams,
              })
            }
          />
        ))}
      </div>
    </div>
  );
}
