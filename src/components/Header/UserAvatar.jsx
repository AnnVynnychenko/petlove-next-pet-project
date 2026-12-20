import Icon from '@/components/Icon';
import Link from 'next/link';

export default function UserAvatar() {
  return (
    <Link
      href="/profile"
      className="flex items-center justify-center size-10 bg-lightAccent rounded-full text-accent"
    >
      <Icon name="user" className="size-5 shrink-0" />
    </Link>
  );
}
