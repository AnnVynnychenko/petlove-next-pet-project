import Icon from '@/components/Icon';
import { twMerge } from 'tailwind-merge';

export default function SortRadioButton({
  label = '',
  value = '',
  isChecked = false,
  onToggle,
  className = '',
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isChecked}
      onClick={() => onToggle(value)}
      className={twMerge(
        `inline-flex items-center gap-1.5 p-3 rounded-30 text-sm leading-tight-custom tracking-tight-custom
        transition-colors duration-[var(--duration-custom)] ease-custom select-none`,
        isChecked
          ? 'bg-accent text-white'
          : 'bg-white text-textMain hover:bg-hoverBtn focus-visible:bg-hoverBtn',
        className
      )}
    >
      <span>{label}</span>
      {isChecked && (
        <Icon
          name="close"
          className="size-2.5 stroke-current"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
