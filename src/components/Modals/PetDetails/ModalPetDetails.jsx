import { RingLoader } from 'react-spinners';
import ModalBackdrop from '@/components/Modals/Containers/ModalBackdrop';
import ModalContainer from '@/components/Modals/Containers/ModalContainer';
import PetContent from '@/components/Modals/PetDetails/PetContent';

export default function ModalPetDetails({
  onClose,
  petDetails = null,
  isLoading = false,
}) {
  const { name } = petDetails || {};

  return (
    <ModalBackdrop onClose={onClose}>
      <ModalContainer
        onClose={onClose}
        ariaLabel={name ? `Pet details for ${name}` : 'Pet details modal'}
        className="flex flex-col items-center justify-center min-h-[476px] px-7"
      >
        {isLoading ? (
          <div className="min-h-[160px]">
            <RingLoader color="var(--color-accent)" size={100} />
          </div>
        ) : (
          petDetails && <PetContent petDetails={petDetails} />
        )}
      </ModalContainer>
    </ModalBackdrop>
  );
}
