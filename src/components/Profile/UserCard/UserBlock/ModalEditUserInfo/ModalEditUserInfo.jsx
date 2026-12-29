'use client';

import { RingLoader } from 'react-spinners';
import ModalBackdrop from '@/components/Modals/Containers/ModalBackdrop';
import ModalContainer from '@/components/Modals/Containers/ModalContainer';
import { useAuthStore } from '@/store/useAuthStore';
import UserModalInfo from '@/components/Profile/UserCard/UserBlock/ModalEditUserInfo/UserModalInfo/UserModalInfo';

export default function ModalEditUserInfo({ onClose, isLoading = false }) {
  const user = useAuthStore(state => state.user);
  const userName = user?.name || 'User';

  return (
    <ModalBackdrop onClose={onClose}>
      <ModalContainer
        onClose={onClose}
        ariaLabel={`Edit information for ${userName}`}
      >
        <h2 className="mb-5 text-xl text-textSecondary font-bold leading-none">
          Edit information
        </h2>
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[160px]">
            <RingLoader color="var(--color-accent)" size={100} />
          </div>
        ) : (
          <UserModalInfo onClose={onClose} />
        )}
      </ModalContainer>
    </ModalBackdrop>
  );
}
