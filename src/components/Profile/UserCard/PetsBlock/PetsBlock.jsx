'use client';

import ButtonLink from '@/components/Buttons/ButtonLink';
import Icon from '@/components/Icon';
import PetCard from '@/components/Profile/UserCard/PetsBlock/PetCard';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';

export default function PetsBlock() {
  const router = useRouter();
  const favorites = useAuthStore(state => state.favorites);
  const logout = useAuthStore(state => state.logout);
  const setIsLoggingOut = useAuthStore(state => state.setIsLoggingOut);

  function handleLogOutClick() {
    setIsLoggingOut(true);
    logout();
    router.replace('/');
  }

  return (
    <div className="w-full px-5 pb-10 bg-white rounded-b-30">
      <div className="flex justify-between items-center gap-2 w-full">
        <h2 className="font-bold text-textSecondary leading-heading-custom">
          My pets
        </h2>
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
    </div>
  );
}
