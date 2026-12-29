import ButtonLink from '@/components/Buttons/ButtonLink';

export default function LogOutBtn({ onClick }) {
  return (
    <ButtonLink
      variant="secondary"
      onClick={onClick}
      className="flex-start mt-5 px-7 uppercase font-bold"
    >
      Log out
    </ButtonLink>
  );
}
