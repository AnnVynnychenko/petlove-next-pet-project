import Image from 'next/image';
import { useEffect, useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { PulseLoader } from 'react-spinners';
import toast from 'react-hot-toast';
import { twMerge } from 'tailwind-merge';
import { useAuthStore } from '@/store/useAuthStore';
import { yupResolver } from '@hookform/resolvers/yup';
import Icon from '@/components/Icon';
import { EDIT_USER_INFO } from '@/constants/editUserInfoConfig';
import ButtonLink from '@/components/Buttons/ButtonLink';
import { updateUserProfile } from '@/actions/updateUserProfile';
import { extractUserData } from '@/helpers/extractUserData';
import WatchedInput from '@/components/Profile/UserCard/ModalEditUserInfo/UserModalInfo/WatchedInput';
import {
  uploadAvatarToCloudinary,
  validateAvatarFile,
} from '@/components/Profile/UserCard/ModalEditUserInfo/UserModalInfo/uploadAvatarToCloudinary.helper';
import { editUserInfoYupSchema } from '@/yup/editUserInfoYupSchema';

const inputAvatarStyle = `w-full min-w-0 text-xs tracking-tight-soft`;

export default function UserModalInfo({ onClose }) {
  const inputId = useId();
  const [draftPreview, setDraftPreview] = useState(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const { name, email, phone, avatar } =
    useAuthStore(state => state.user) || {};
  const token = useAuthStore(state => state.token);
  const updateUser = useAuthStore(state => state.updateUser);

  const displayAvatar = draftPreview || avatar;

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name, email, phone: phone ?? '', avatar: avatar ?? '' },
    resolver: yupResolver(editUserInfoYupSchema),
    mode: 'onBlur',
  });

  useEffect(() => {
    if (!draftPreview?.startsWith('blob:')) return;

    return () => {
      URL.revokeObjectURL(draftPreview);
    };
  }, [draftPreview]);

  async function handleUploadAvatar(evt) {
    const input = evt.target;
    const file = input.files?.[0];
    input.value = '';

    if (!file) return;

    const validationError = validateAvatarFile(file);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    const nextUrl = URL.createObjectURL(file);
    setDraftPreview(nextUrl);
    setIsUploadingAvatar(true);

    try {
      const response = await uploadAvatarToCloudinary(file);
      const uploadedUrl = response?.data?.secure_url || response?.data?.url;

      if (!response.success || !uploadedUrl) {
        setDraftPreview(null);
        toast.error(response?.error || 'Failed to upload photo');
        return;
      }

      setValue('avatar', uploadedUrl, {
        shouldDirty: true,
        shouldValidate: true,
      });

      setDraftPreview(uploadedUrl);
      toast.success('Photo uploaded!');
    } catch (err) {
      setDraftPreview(null);
      toast.error(err.message || 'Network error while uploading photo');
    } finally {
      setIsUploadingAvatar(false);
    }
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

  const labelText = isUploadingAvatar
    ? 'Uploading...'
    : displayAvatar
      ? 'Change photo'
      : 'Upload photo';

  const isBusy = isSubmitting || isUploadingAvatar;

  return (
    <>
      <div
        className="relative flex flex-col items-center size-20 mx-auto mb-3 bg-lightAccent
          rounded-full overflow-hidden"
      >
        {displayAvatar ? (
          <Image
            src={displayAvatar}
            alt={name ? `${name} photo` : 'User photo'}
            fill
            sizes={94}
            priority={true}
            className="object-cover"
          />
        ) : (
          <Icon name="user" className="size-8 text-accent m-auto" />
        )}
      </div>
      <form
        className="flex flex-col w-full gap-2.5"
        onSubmit={handleSubmit(submitData)}
      >
        <div className="grid w-full grid-cols-[minmax(0,56fr)_minmax(0,44fr)] items-center gap-2">
          <div className="min-w-0">
            <WatchedInput
              register={register}
              control={control}
              name="avatar"
              type="text"
              placeholder="Avatar URL"
              autoComplete="off"
              disabled={isBusy}
              error={errors.avatar}
              className={twMerge('py-[14px] truncate', inputAvatarStyle)}
            />
          </div>

          <label
            htmlFor={inputId}
            aria-label={labelText}
            className={twMerge(
              'flex gap-2 w-full min-w-0 px-3 items-center justify-center py-[13px] text-center bg-lightAccent border rounded-30 border-lightAccent cursor-pointer',
              isBusy && 'opacity-60 pointer-events-none',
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
        {EDIT_USER_INFO.map(field => {
          const {
            name = '',
            placeholder = '',
            autoComplete = '',
            type = 'text',
            isPassword = false,
          } = field;
          return (
            <WatchedInput
              key={name}
              register={register}
              control={control}
              name={name}
              placeholder={placeholder}
              autoComplete={autoComplete}
              type={type}
              disabled={isBusy}
              isPassword={isPassword}
              error={errors[name]}
            />
          );
        })}
        <ButtonLink
          type="submit"
          variant="primary"
          className={twMerge(
            'h-10.5 mt-2.5',
            isBusy && 'opacity-60 pointer-events-none'
          )}
          disabled={isBusy}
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
