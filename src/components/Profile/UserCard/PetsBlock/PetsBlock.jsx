'use client';

import ButtonLink from '@/components/Buttons/ButtonLink';
import Icon from '@/components/Icon';
import PetCard from '@/components/Profile/UserCard/PetsBlock/PetCard';

export default function PetsBlock() {
  ///////temporary//////
  const addedPets = [];

  return (
    <>
      <div className="w-full pt-10">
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
            <Icon name="plus" className="size-4.5 " aria-hidden="true" />
          </ButtonLink>
        </div>
        {addedPets.length > 0 ? (
          <div className="flex flex-col gap-3.5 w-full mt-5">
            {addedPets.map(pet => {
              return <PetCard key={pet.id} addedPet={pet} />;
            })}
          </div>
        ) : null}
      </div>
    </>
  );
}
