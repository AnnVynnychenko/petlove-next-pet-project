'use client';

import Image from 'next/image';
import Icon from '@/components/Icon';
import { useAuthStore } from '@/store/useAuthStore';
import { useId } from 'react';
import { EDIT_USER_INFO } from '@/constants/editUserInfoConfig';
import Input from '@/components/Input';
import { useToggle } from '@/hooks/useToggle';
import EditUserBtn from '@/components/Profile/UserCard/UserBlock/EditUserBtn';
import ModalEditUserInfo from '@/components/Profile/UserCard/UserBlock/ModalEditUserInfo/ModalEditUserInfo';

const avatarBtnStyle = `
  relative flex items-center justify-center w-23.5 h-23.5 bg-lightAccent
  rounded-full overflow-hidden cursor-pointer outline-none
  transition-colors duration-[var(--duration-custom)] ease-custom
  group-hover:bg-hoverBtn group-focus-within:bg-hoverBtn
  `;

export default function UserBlock() {
  const labelId = useId();
  const user = useAuthStore(state => state.user);
  const { isOpen: isModalEditUserInfoOpen, toggle: toggleModalEditUserInfo } =
    useToggle(false);

  const userName = user?.name || 'User';
  const serverAvatar = user?.avatar;

  return (
    <div className="w-full px-5 pb-10 pt-4.5 bg-white rounded-t-30">
      <EditUserBtn onClick={toggleModalEditUserInfo} />
      <div className="group flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={toggleModalEditUserInfo}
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
        <h2 className="font-bold text-textSecondary leading-heading-custom">
          My information
        </h2>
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
      {isModalEditUserInfoOpen && (
        <ModalEditUserInfo onClose={toggleModalEditUserInfo} />
      )}
    </div>
  );
}
