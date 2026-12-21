import Image from 'next/image';
import { useEffect, useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuthStore } from '@/store/useAuthStore';
import { yupResolver } from '@hookform/resolvers/yup';
import Icon from '@/components/Icon';
import Input from '@/components/Input';
import { EDIT_USER_INFO } from '@/constants/editUserInfoConfig';
import ButtonLink from '@/components/Buttons/ButtonLink';
import { PulseLoader } from 'react-spinners';
import { updateUserProfile } from '@/actions/updateUserProfile';
import toast from 'react-hot-toast';
import { extractUserData } from '@/helpers/extractUserData';
import { twMerge } from 'tailwind-merge';

const inputAvatarStyle = `
text-xs text-textMain tracking-tight-soft  placeholder:text-textMain/50
border rounded-30 transition-colors duration-[var(--duration-custom)] ease-custom
`;

export default function UserModalInfo({ onClose }) {
  const inputId = useId();
  const [draftPreview, setDraftPreview] = useState(null);
  const { name, email, phone, avatar } = useAuthStore(state => state.user);
  const token = useAuthStore(state => state.token);
  const updateUser = useAuthStore(state => state.updateUser);

  const displayAvatar = draftPreview || avatar;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name, email, phone },
    mode: 'onBlur',
  });

  useEffect(() => {
    if (!draftPreview?.startsWith('blob:')) return;

    return () => {
      URL.revokeObjectURL(draftPreview);
    };
  }, [draftPreview]);

  function handleUploadAvatar(evt) {
    const file = evt.target.files?.[0];

    if (!file) return;

    const nextUrl = URL.createObjectURL(file);
    setDraftPreview(nextUrl);
  }

  async function submitData(data) {
    try {
      const result = await updateUserProfile(data, token);

      if (!result.success) {
        toast.error(result.error || 'Failed to update profile');
        return;
      }

      const { userData } = extractUserData(result?.data);

      updateUser(userData);
      toast.success('Profile updated!');
      onClose?.();
    } catch (err) {
      toast.error(err.message || 'Network error, try again later');
      console.error(err.message);
    }
  }

  const labelText = displayAvatar ? 'Change photo' : 'Upload photo';

  return (
    <>
      <div
        className="relative flex flex-col items-center w-20 h-20 mx-auto mb-3 bg-lightAccent
          rounded-full overflow-hidden"
      >
        {displayAvatar ? (
          <Image
            src={displayAvatar}
            alt={`${name} photo`}
            fill
            sizes={94}
            priority={true}
            className="object-cover"
          />
        ) : (
          <Icon name="user" className="size-8 text-accent m-auto" />
        )}
      </div>
      <div className="grid w-full grid-cols-[minmax(0,56fr)_minmax(0,44fr)] items-center gap-2 mb-2.5">
        <input
          type="text"
          placeholder="Avatar URL"
          className={twMerge(
            'w-full min-w-0 px-3 py-[14px] border-textMain/15 truncate hover:border-accent focus-visible:border-accent',
            inputAvatarStyle
          )}
        />
        <label
          htmlFor={inputId}
          aria-label={labelText}
          className={twMerge(
            'flex gap-2 w-full min-w-0 p-3 cursor-pointer items-center justify-center text-center bg-lightAccent border-lightAccent',
            inputAvatarStyle
          )}
        >
          <span className="truncate">{labelText}</span>
          <Icon name="cloud" className="size-4.5 shrink-0 text-accent" />
        </label>
        <input
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleUploadAvatar}
          className="sr-only"
        />
      </div>
      <form
        className="flex flex-col w-full gap-2.5"
        onSubmit={handleSubmit(submitData)}
      >
        {EDIT_USER_INFO.map(field => {
          const {
            name = '',
            placeholder = '',
            autoComplete = '',
            type = 'text',
            isPassword = false,
          } = field;
          return (
            <Input
              key={name}
              register={register}
              name={name}
              placeholder={placeholder}
              autoComplete={autoComplete}
              type={type}
              disabled={isSubmitting}
              isPassword={isPassword}
              error={errors[name]}
            />
          );
        })}
        <ButtonLink
          type="submit"
          variant="primary"
          className="h-10.5 mt-2.5"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <PulseLoader color="var(--color-white)" size={8} />
          ) : (
            'Go to profile'
          )}
        </ButtonLink>
      </form>
    </>
  );
}
