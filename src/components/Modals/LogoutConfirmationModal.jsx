import { useRouter } from 'next/navigation';
import { LIVING_MODAL } from '@/constants/modalConfig';
import ModalBackdrop from '@/components/Modals/Containers/ModalBackdrop';
import ModalContainer from '@/components/Modals/Containers/ModalContainer';
import QuickModalContainer from '@/components/Modals/Containers/QuickModalContainer';
import Icon from '@/components/Icon';
import ButtonLink from '@/components/Buttons/ButtonLink';
import { useAuthStore } from '@/store/useAuthStore';

export default function LogoutConfirmationModal({ onClose }) {
  const { ariaLabel, title, confirmBtn, cancelBtn } = LIVING_MODAL;

  const router = useRouter();
  const logout = useAuthStore(state => state.logout);
  const setIsLoggingOut = useAuthStore(state => state.setIsLoggingOut);

  function handleConfirmLogout() {
    onClose?.();
    setIsLoggingOut(true);
    logout();
    router.replace('/');
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <ModalContainer onClose={onClose} ariaLabel={ariaLabel}>
        <QuickModalContainer
          icon={<Icon name="cat" className="size-11" />}
          title={title}
          titleStyles="text-textMain"
        >
          <div className="flex gap-2 mt-7">
            <ButtonLink
              variant="primary"
              className="flex-1 font-bold leading-tight-custom"
              onClick={handleConfirmLogout}
            >
              {confirmBtn}
            </ButtonLink>
            <ButtonLink
              className="flex-1 text-textMain font-bold leading-tight-custom bg-textMain/5 border-transparent"
              onClick={onClose}
            >
              {cancelBtn}
            </ButtonLink>
          </div>
        </QuickModalContainer>
      </ModalContainer>
    </ModalBackdrop>
  );
}
