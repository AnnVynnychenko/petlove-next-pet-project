import { twMerge } from 'tailwind-merge';

export default function SearchFieldSkeleton({ className }) {
  return (
    <div
      className={twMerge(
        'w-full h-11 bg-textMain/10 animate-pulse rounded-30',
        className
      )}
      aria-hidden="true"
    />
  );
}
