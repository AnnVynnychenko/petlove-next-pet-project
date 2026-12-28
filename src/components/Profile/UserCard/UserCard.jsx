'use client';

import UserBlock from '@/components/Profile/UserCard/UserBlock/UserBlock';
import EditUserBtn from '@/components/Profile/UserCard/EditUserBtn';
import ModalEditUserInfo from '@/components/Profile/UserCard/ModalEditUserInfo/ModalEditUserInfo';
import { useToggle } from '@/hooks/useToggle';

export default function UserCard() {
  const { isOpen: isModalEditUserInfoOpen, toggle: toggleModalEditUserInfo } =
    useToggle(false);

  return (
    <>
      <div className="w-full px-5 pt-4.5 pb-10 bg-white rounded-30">
        <EditUserBtn onClick={toggleModalEditUserInfo} />
        <UserBlock onClick={toggleModalEditUserInfo} />
      </div>
      {isModalEditUserInfoOpen && (
        <ModalEditUserInfo onClose={toggleModalEditUserInfo} />
      )}
    </>
  );
}
