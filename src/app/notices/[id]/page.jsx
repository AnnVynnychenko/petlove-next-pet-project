'use client';

import PetContent from '@/components/Modals/PetDetails/PetContent';
import { clampBuilder } from '@/helpers/clampBuilder';
import { useNoticeDetails } from '@/hooks/useNoticeDetails';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { RingLoader } from 'react-spinners';

const backLinkStyles = `inline-block mb-6
text-sm font-medium text-accent
underline decoration-transparent underline-offset-4
transition-all duration-[var(--duration-custom)] ease-custom
hover:decoration-accent focus-visible:decoration-accent outline-none`;

export default function NoticeDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const handleError = useCallback(() => {
    router.replace('/notices');
  }, [router]);

  const { petDetails, isLoading } = useNoticeDetails(id, handleError);

  const containerWidth = clampBuilder(300, 335);

  return (
    <section className="pb-6">
      <Link href="/notices" className={backLinkStyles}>
        ← Back to pets
      </Link>

      <div
        style={{ width: containerWidth }}
        className="relative flex flex-col items-center justify-center min-h-[476px] my-auto mx-auto py-10 px-5 bg-white rounded-30"
      >
        {isLoading ? (
          <div className="min-h-[160px]">
            <RingLoader color="var(--color-accent)" size={100} />
          </div>
        ) : (
          petDetails && <PetContent petDetails={petDetails} />
        )}
      </div>
    </section>
  );
}
