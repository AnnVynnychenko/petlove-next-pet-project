import ProfileGuard from '@/components/Profile/ProfileGuard';

export default function ProfileLayout({ children }) {
  return <ProfileGuard>{children}</ProfileGuard>;
}
