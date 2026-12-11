'use client';

import { useForm, useWatch } from 'react-hook-form';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { twMerge } from 'tailwind-merge';
import Input from '@/components/Input';
import Icon from '@/components/Icon';
import { updateSearchParams } from '@/helpers/updateSearchParams';

export default function SearchField({
  className = '',
  classNameInput = '',
  name = 'search',
  placeholder = 'Search',
  type = 'text',
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentUrlValue = searchParams.get(name) || '';

  const { register, handleSubmit, reset, control } = useForm({
    defaultValues: { [name]: currentUrlValue },
  });

  const searchValue = useWatch({ control, name }) || '';

  const inputStyles = searchValue ? 'pr-15' : 'pr-10';

  useEffect(() => {
    reset({ [name]: currentUrlValue });
  }, [currentUrlValue, name, reset]);

  useEffect(() => {
    if (!searchValue.trim() && searchParams.has(name)) {
      updateSearchParams(router, searchParams, { [name]: null, page: null });
    }
  }, [searchValue, router, searchParams, name]);

  async function submitData(data) {
    const query = data[name]?.trim();

    if (!query) {
      updateSearchParams(router, searchParams, { [name]: null, page: null });
      toast.error('Enter search request, please!');
      return;
    }

    updateSearchParams(router, searchParams, { [name]: query, page: null });
  }

  function handleResetSearchField() {
    reset({ [name]: '' });
    updateSearchParams(router, searchParams, { [name]: null, page: null });
  }

  return (
    <form
      className={twMerge('w-full rounded-30', className)}
      onSubmit={handleSubmit(submitData)}
      role="search"
    >
      <div className="relative flex items-center">
        <Input
          register={register}
          name={name}
          placeholder={placeholder}
          type={type}
          className={twMerge(inputStyles, classNameInput)}
        />
        <button
          type="submit"
          aria-label={`Search by ${name}`}
          className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center size-5 outline-accent"
        >
          <Icon name="search" className="size-4.5" />
        </button>
        {searchValue && (
          <button
            type="button"
            onClick={handleResetSearchField}
            aria-label={`Clear ${name} field`}
            className="absolute right-9 top-1/2 -translate-y-1/2 grid place-items-center size-5 outline-accent"
          >
            <Icon name="close" className="size-3" />
          </button>
        )}
      </div>
    </form>
  );
}
