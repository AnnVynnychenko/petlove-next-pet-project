'use client';

import { useToggle } from '@/hooks/useToggle';
import EyeIconBtn from '@/components/Auth/EyeIconBtn';
import Icon from '@/components/Icon';
import { twMerge } from 'tailwind-merge';
import { useWatch } from 'react-hook-form';

export default function Input({
  register,
  control,
  name = '',
  error = null,
  isPassword = false,
  type = 'text',
  isSecurePassword = false,
  className = '',
  ...props
}) {
  const { isOpen: showPassword, toggle: togglePasswordVisibility } =
    useToggle(false);

  const watchedValue = useWatch({ control, name, disabled: !control || !name });

  const hasValue = Boolean(String(watchedValue ?? '').trim());

  const inputType = isPassword
    ? showPassword && isPassword
      ? 'text'
      : 'password'
    : type;

  const paddingRightClass =
    (error && isPassword) || isSecurePassword
      ? 'pr-15'
      : error || isPassword
        ? 'pr-9'
        : 'pr-3';

  const borderClasses = error
    ? 'border-rejected hover:border-rejected focus-visible:border-rejected'
    : isSecurePassword
      ? 'border-approve hover:border-approve focus-visible:border-approve'
      : hasValue
        ? 'border-accent hover:border-accent focus-visible:border-accent'
        : 'border-textMain/15 hover:border-accent focus-visible:border-accent';

  const iconErrorPosition =
    isPassword && error ? 'right-9.5' : error && 'right-4';

  const errorId = `${name}-error`;
  const secureId = `${name}-secure-status`;
  const describedBy = error ? errorId : isSecurePassword ? secureId : undefined;

  return (
    <div className="w-full">
      <div className="relative">
        <input
          {...register(name)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={twMerge(
            `w-full py-3 pl-3 text-textMain text-sm tracking-tight-custom placeholder:text-textMain/50
            border rounded-30 transition-colors duration-[var(--duration-custom)] ease-custom`,
            paddingRightClass,
            borderClasses,
            className
          )}
          type={inputType}
          {...props}
        />
        {isPassword && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <EyeIconBtn
              showPassword={showPassword}
              togglePasswordVisibility={togglePasswordVisibility}
            />
          </div>
        )}
        {isSecurePassword && (
          <div className="absolute size-4.5 right-9.5 top-1/2 -translate-y-1/2">
            <Icon name="check" className="size-4.5 text-approve" />
          </div>
        )}
        {error && (
          <div
            className={twMerge(
              'absolute size-[11px] top-1/2 -translate-y-1/2',
              iconErrorPosition
            )}
          >
            <Icon name="close" className="size-[11px] text-rejected" />
          </div>
        )}
      </div>
      {isSecurePassword && (
        <p
          id={secureId}
          aria-live="polite"
          className="ml-3 mt-[2px] text-[10px] text-approve tracking-tight-custom leading-[1.2]"
        >
          Password is secure
        </p>
      )}
      {error && (
        <p
          id={errorId}
          className="ml-3 mt-[2px] text-[10px] text-rejected tracking-tight-custom leading-[1.2]"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}
