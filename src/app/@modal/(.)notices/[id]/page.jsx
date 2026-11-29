'use client';

import { useParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import ModalPetDetails from '@/components/Modals/PetDetails/ModalPetDetails';
import { useNoticeDetails } from '@/hooks/useNoticeDetails';

export default function PetDetailsModalPage() {
  const { id } = useParams();
  const router = useRouter();

  const handleClose = useCallback(() => {
    router.back();
  }, [router]);

  const { petDetails, isLoading } = useNoticeDetails(id, handleClose);

  return (
    <ModalPetDetails
      onClose={handleClose}
      petDetails={petDetails}
      isLoading={isLoading}
    />
  );
}
