'use client';

import { twMerge } from 'tailwind-merge';
import { useScrollLock } from '@/hooks/useScrollLock';
import CloseButton from '@/components/Buttons/CloseButton';
import { useEscapeClose } from '@/hooks/useEscapeClose';
import { clampBuilder } from '@/helpers/clampBuilder';

export default function ModalContainer({
  onClose,
  className = '',
  ariaLabel = 'Modal',
  children,
  ...props
}) {
  useScrollLock();
  useEscapeClose(onClose);

  const containerWidth = clampBuilder(300, 335);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      style={{ width: containerWidth }}
      className={twMerge(
        'relative my-auto shrink-0 min-h-[108px] py-10 px-5 bg-white rounded-30',
        className
      )}
      {...props}
    >
      <CloseButton onClose={onClose} ariaLabel="Close modal" />
      {children}
    </div>
  );
}
