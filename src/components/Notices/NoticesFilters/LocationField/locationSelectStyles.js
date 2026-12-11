import { Z_INDEX } from '@/constants/zIndex';
import { twMerge } from 'tailwind-merge';

export function getLocationSelectClassName(hasValue, isOpen) {
  return {
    container: () => 'w-full',
    control: ({ isFocused }) =>
      twMerge(
        `w-full py-3 pl-3 text-textMain text-sm tracking-tight-custom
          border rounded-30 bg-white
          transition-colors duration-[var(--duration-custom)] ease-custom cursor-text`,
        hasValue ? 'pr-15' : 'pr-10',
        isFocused || isOpen
          ? 'border-accent'
          : 'border-textMain/15 hover:border-accent focus-visible:border-accent'
      ),
    valueContainer: () => 'p-0',
    input: () => 'm-0 p-0 text-textMain',
    placeholder: () => 'hidden',
    menu: () =>
      twMerge(
        'mt-1 text-sm text-textMain tracking-tight-custom rounded-2xl bg-white shadow-lg overflow-hidden',
        Z_INDEX.menu
      ),
    menuList: () => 'p-3 max-h-60 overflow-y-auto',
    option: ({ isFocused }) =>
      twMerge(
        'pb-2 last:pb-0 transition-colors cursor-pointer',
        isFocused ? 'text-textMain' : 'text-textMain/40'
      ),
    noOptionsMessage: () => 'text-sm text-textMain/60',
    loadingMessage: () => 'text-sm text-accent',
  };
}

export const locationSelectStyles = {
  option: base => ({
    ...base,
    cursor: 'pointer',
  }),
};
