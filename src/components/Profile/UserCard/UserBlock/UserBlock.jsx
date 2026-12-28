'use client';

import Image from 'next/image';
import Icon from '@/components/Icon';
import { useAuthStore } from '@/store/useAuthStore';
import { useId } from 'react';
import { EDIT_USER_INFO } from '@/constants/editUserInfoConfig';
import Input from '@/components/Input';
import ButtonLink from '@/components/Buttons/ButtonLink';
import PetCard from './PetCard';
import { useRouter } from 'next/navigation';

const avatarBtnStyle = `
  relative flex items-center justify-center w-23.5 h-23.5 bg-lightAccent
  rounded-full overflow-hidden cursor-pointer outline-none
  transition-colors duration-[var(--duration-custom)] ease-custom
  group-hover:bg-hoverBtn group-focus-within:bg-hoverBtn
  `;

const titleStyles = 'font-bold text-textSecondary leading-heading-custom';

export default function UserBlock({ onClick }) {
  const router = useRouter();
  const labelId = useId();
  const user = useAuthStore(state => state.user);
  const favorites = useAuthStore(state => state.favorites);
  const logout = useAuthStore(state => state.logout);
  const setIsLoggingOut = useAuthStore(state => state.setIsLoggingOut);

  const userName = user?.name || 'User';
  const serverAvatar = user?.avatar;

  function handleLogOutClick() {
    setIsLoggingOut(true);
    logout();
    router.replace('/');
  }

  return (
    <>
      <div className="group flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={onClick}
          className={avatarBtnStyle}
          aria-label={serverAvatar ? `Change photo for ${userName}` : undefined}
          aria-labelledby={!serverAvatar ? labelId : undefined}
        >
          {serverAvatar ? (
            <Image
              src={serverAvatar}
              alt={`${userName} photo`}
              fill
              sizes="94px"
              priority={true}
              className="object-cover"
            />
          ) : (
            <Icon
              name="user"
              className="size-10 text-accent m-auto"
              aria-hidden="true"
            />
          )}
        </button>
        {!serverAvatar && (
          <button
            type="button"
            id={labelId}
            onClick={onClick}
            className="text-xs underline tracking-tight-soft cursor-pointer outline-accent"
          >
            Upload photo
          </button>
        )}
      </div>
      <div className="flex flex-col w-full gap-5 mt-7">
        <h2 className={titleStyles}>My information</h2>
        <div className="flex flex-col w-full gap-2.5">
          {EDIT_USER_INFO.map(field => {
            const { name, placeholder, type = 'text' } = field;
            const value = user?.[name] ?? '';
            return (
              <Input
                key={name}
                type={type}
                name={name}
                value={value}
                readOnly
                aria-readonly="true"
                placeholder={placeholder}
                isFilled={Boolean(value)}
              />
            );
          })}
        </div>
      </div>
      <div className="flex justify-between items-center gap-2 w-full mt-10">
        <h2 className={titleStyles}>My pets</h2>
        <ButtonLink
          href="/add-pet"
          variant="primary"
          className="gap-1 px-4 py-2.5"
        >
          <span>Add pet</span>
          <span>
            <Icon name="plus" className="size-4.5 " />
          </span>
        </ButtonLink>
      </div>
      <div className="flex flex-col gap-3.5 w-full mt-5">
        {favorites.map(favorite => {
          return <PetCard key={favorite._id} favoritePet={favorite} />;
        })}
      </div>
      <ButtonLink
        variant="secondary"
        onClick={handleLogOutClick}
        className="flex-start mt-5 px-7 uppercase font-bold"
      >
        Log out
      </ButtonLink>
    </>
  );
}
