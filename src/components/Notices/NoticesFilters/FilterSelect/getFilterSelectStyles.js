import { Z_INDEX } from '@/constants/zIndex';
import { twMerge } from 'tailwind-merge';

export function getFilterSelectStyles(className) {
  return {
    container: () => 'w-full',
    control: ({ selectProps }) =>
      twMerge(
        `w-full p-3 text-textMain text-sm tracking-tight-custom border border-white rounded-30 bg-white
        transition-colors duration-[var(--duration-custom)] ease-custom cursor-text`,
        selectProps.menuIsOpen
          ? 'border-white'
          : 'border-white hover:border-accent focus-visible:border-accent',
        className
      ),
    menu: () =>
      twMerge(
        'mt-1 text-sm text-textMain tracking-tight-custom rounded-2xl bg-white shadow-lg overflow-hidden',
        Z_INDEX.menu
      ),
    menuList: () => 'p-3 max-h-60 overflow-y-auto',
    option: ({ isFocused }) =>
      twMerge(
        'pb-2 last:pb-0 transition-colors cursor-pointer',
        isFocused ? 'text-accent' : 'text-textMain/60'
      ),
    placeholder: () => 'text-textMain truncate',
    singleValue: () => 'text-textMain truncate',
  };
}
