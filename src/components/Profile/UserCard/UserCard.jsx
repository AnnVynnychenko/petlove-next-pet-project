'use client';

import UserBlock from '@/components/Profile/UserCard/UserBlock/UserBlock';
import PetsBlock from '@/components/Profile/UserCard/PetsBlock/PetsBlock';
import LogOutBtn from '@/components/Profile/UserCard/LogOutBtn';
import LogoutConfirmationModal from '@/components/Modals/LogoutConfirmationModal';
import { useToggle } from '@/hooks/useToggle';
import EditUserBtn from '@/components/Profile/UserCard/EditUserBtn';
import ModalEditUserInfo from '@/components/Profile/UserCard/ModalEditUserInfo/ModalEditUserInfo';

export default function UserCard() {
  const {
    isOpen: isLogoutConfirmationModalOpen,
    toggle: toggleLogoutConfirmationModal,
  } = useToggle(false);

  const { isOpen: isModalEditUserInfoOpen, toggle: toggleModalEditUserInfo } =
    useToggle(false);

  return (
    <div className="w-full px-5 pb-10 pt-4.5 bg-white rounded-30">
      <EditUserBtn onClick={() => toggleModalEditUserInfo(true)} />
      <UserBlock onEditModalClick={() => toggleModalEditUserInfo(true)} />
      <PetsBlock />
      <LogOutBtn onClick={() => toggleLogoutConfirmationModal(true)} />
      {isLogoutConfirmationModalOpen && (
        <LogoutConfirmationModal
          onClose={() => toggleLogoutConfirmationModal(false)}
        />
      )}
      {isModalEditUserInfoOpen && (
        <ModalEditUserInfo onClose={() => toggleModalEditUserInfo(false)} />
      )}
    </div>
  );
}
