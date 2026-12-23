import Input from '@/components/Input';
import { useWatch } from 'react-hook-form';

export default function WatchedInput({
  control,
  register,
  name,
  className,
  ...props
}) {
  const value = useWatch({ control, name });
  const isFilled = Boolean(String(value ?? '').trim());

  return (
    <Input
      register={register}
      name={name}
      isFilled={isFilled}
      className={className}
      {...props}
    />
  );
}
