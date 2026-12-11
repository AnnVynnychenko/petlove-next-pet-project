'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { useForm, Controller, useWatch } from 'react-hook-form';
import Select from 'react-select';
import toast from 'react-hot-toast';
import { PulseLoader } from 'react-spinners';
import { twMerge } from 'tailwind-merge';
import Icon from '@/components/Icon';
import { updateSearchParams } from '@/helpers/updateSearchParams';
import { LocationInput } from '@/components/Notices/NoticesFilters/LocationField/LocationInput';
import {
  getLocationSelectClassName,
  locationSelectStyles,
} from '@/components/Notices/NoticesFilters/LocationField/locationSelectStyles';
import {
  isErasingSelectedValue,
  validateLocationQuery,
} from '@/components/Notices/NoticesFilters/LocationField/locationField.helpers';
import { useCitySearch } from '@/components/Notices/NoticesFilters/LocationField/useCitySearch';
import { useClickOutsideMenu } from '@/hooks/useClickOutsideMenu';

export default function LocationField({
  className = '',
  name = 'location',
  placeholder = 'Location',
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentLocationName = searchParams.get(`${name}Name`) || '';

  const [inputText, setInputText] = useState(currentLocationName);
  const [lastSelectedLabel, setLastSelectedLabel] = useState(
    currentLocationName || ''
  );
  const [prevSelectedLabelLength, setPrevSelectedLabelLength] = useState(
    currentLocationName.length
  );

  const wrapperRef = useRef(null);

  const {
    cityOptions,
    hasCities,
    isOpen,
    setIsOpen,
    isLoading,
    searchCities,
    cancelSearch,
    resetMenu,
  } = useCitySearch();

  const { handleSubmit, reset, control, setValue } = useForm({
    defaultValues: {
      [name]: currentLocationName
        ? {
            value: searchParams.get(name) || '',
            label: currentLocationName,
          }
        : null,
    },
  });

  const selectedOption = useWatch({ control, name }) || '';
  const hasValue = Boolean(inputText || selectedOption?.label);

  function syncUrlParams(locationValue, locationLabel) {
    updateSearchParams(router, searchParams, {
      [name]: locationValue || null,
      [`${name}Name`]: locationLabel || null,
      page: null,
    });
  }

  function clearUrlLocationIfNeed() {
    if (searchParams.has(name) || searchParams.has(`${name}Name`)) {
      syncUrlParams(null, null);
    }
  }

  useClickOutsideMenu(wrapperRef, () => setIsOpen(false));

  function handleSelectOption(option, rhfOnChange) {
    cancelSearch();

    if (!option) {
      handleResetSearchField();
      return;
    }

    const label = option.label || '';
    rhfOnChange(option);
    setLastSelectedLabel(label);
    setPrevSelectedLabelLength(label.length);
    setInputText(label);
    resetMenu();
    syncUrlParams(option.value, label);
  }

  function handleCustomInputChange(nextVal) {
    setValue(name, null);
    setInputText(nextVal);

    if (!nextVal.trim()) {
      cancelSearch();
      setLastSelectedLabel('');
      setPrevSelectedLabelLength(0);
      resetMenu();
      clearUrlLocationIfNeed();
      return;
    }

    const isErasing = isErasingSelectedValue(
      nextVal,
      prevSelectedLabelLength,
      lastSelectedLabel
    );

    if (isErasing) {
      cancelSearch();
      resetMenu();
      return;
    }

    searchCities(nextVal);
  }

  function submitData(data) {
    const selected = data[name];
    const query = (selected?.label || inputText || '').trim();

    if (!query) {
      handleResetSearchField();
    }

    const validationError = validateLocationQuery(query);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    if (!selected?.value) {
      searchCities(query);
      return;
    }

    syncUrlParams(selected.value, selected.label);
  }

  function handleResetSearchField() {
    cancelSearch();
    reset({ [name]: null });
    setLastSelectedLabel('');
    setPrevSelectedLabelLength(0);
    setInputText('');
    resetMenu();
    syncUrlParams(null, null);
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        className={twMerge('w-full rounded-30', className)}
        onSubmit={handleSubmit(submitData)}
        role="search"
      >
        <div className="relative flex items-center">
          <Controller
            name={name}
            control={control}
            render={({ field }) => (
              <Select
                unstyled
                aria-label={placeholder}
                instanceId={`select-${name}`}
                value={null}
                inputValue={inputText}
                onCustomInputChange={handleCustomInputChange}
                onChange={option => handleSelectOption(option, field.onChange)}
                onFocus={() => {
                  if (hasCities) setIsOpen(true);
                }}
                options={cityOptions}
                isLoading={isLoading}
                menuIsOpen={isOpen}
                isClearable={false}
                placeholder={placeholder}
                noOptionsMessage={() => 'No cities found'}
                components={{
                  DropdownIndicator: () => null,
                  IndicatorSeparator: () => null,
                  LoadingIndicator: () => (
                    <PulseLoader color="var(--color-accent)" size={5} />
                  ),
                  Input: LocationInput,
                }}
                classNames={getLocationSelectClassName(hasValue, isOpen)}
                styles={locationSelectStyles}
              />
            )}
          />
          <button
            type="submit"
            aria-label={`Search by ${name}`}
            className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center size-5 outline-accent"
          >
            <Icon name="search" className="size-4.5" aria-hidden="true" />
          </button>
          {hasValue && (
            <button
              type="button"
              onClick={handleResetSearchField}
              aria-label={`Clear ${name} field`}
              className="absolute right-9 top-1/2 -translate-y-1/2 grid place-items-center size-5 outline-accent"
            >
              <Icon name="close" className="size-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
