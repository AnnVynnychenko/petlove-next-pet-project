'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import Select from 'react-select';
import { getFilterSelectStyles } from '@/components/Notices/NoticesFilters/FilterSelect/getFilterSelectStyles';
import { twMerge } from 'tailwind-merge';
import { updateSearchParams } from '@/helpers/updateSearchParams';
import Icon from '@/components/Icon';

const SHOW_ALL_OPTION = { value: '', label: 'Show all' };

function DropdownIndicator() {
  return <Icon name="chevron-down" className="size-4.5" aria-hidden="true" />;
}

export default function FilterSelect({
  className = '',
  containerStyles = '',
  name = '',
  placeholder = `${name}`,
  filterOptions = [],
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const formattedOptions = filterOptions.map(option => {
    const optionCapitalize = option.charAt(0).toUpperCase() + option.slice(1);
    return {
      value: option,
      label: optionCapitalize,
    };
  });

  const options =
    formattedOptions.length > 0 ? [SHOW_ALL_OPTION, ...formattedOptions] : [];

  const currentFilter = searchParams.get(name) || '';

  const selectedOption =
    formattedOptions.find(option => option.value === currentFilter) || null;

  function handleSelectOption(option) {
    if (!option || !option.value) {
      handleResetSelect();
      return;
    }

    setIsOpen(false);
    updateSearchParams(router, searchParams, {
      [name]: option.value,
      page: null,
    });
  }

  function handleResetSelect() {
    setIsOpen(false);
    updateSearchParams(router, searchParams, { [name]: null, page: null });
  }
  return (
    <div
      ref={wrapperRef}
      className={twMerge('w-full min-w-0', containerStyles)}
    >
      <Select
        unstyled
        aria-label={placeholder}
        instanceId={`select-${name}`}
        value={selectedOption}
        options={options}
        placeholder={placeholder}
        isSearchable={false}
        menuIsOpen={isOpen}
        components={{ DropdownIndicator }}
        onMenuOpen={() => {
          if (options.length > 0) setIsOpen(true);
        }}
        onMenuClose={() => setIsOpen(false)}
        onChange={handleSelectOption}
        classNames={getFilterSelectStyles(className)}
      />
    </div>
  );
}
