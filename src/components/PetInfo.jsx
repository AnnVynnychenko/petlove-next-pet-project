import { twMerge } from 'tailwind-merge';

export default function PetInfo({ detailedInfo, className = '' }) {
  const entries = Object.entries(detailedInfo || {});
  if (entries.length === 0) return null;
  return (
    <ul className={twMerge('flex justify-between gap-2 w-full', className)}>
      {entries.map(([item, value]) => {
        if (!item) return null;

        return (
          <li key={item}>
            <div className="text-[10px] capitalize text-textMain/50 leading-[1.4] tracking-tight-soft">
              {item}
            </div>
            <div className="text-xs capitalize leading-[1.17] tracking-tight-soft line-clamp-2 break-words">
              {value || 'Unknown'}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
