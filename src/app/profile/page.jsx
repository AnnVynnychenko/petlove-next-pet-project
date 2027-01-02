import MyNotices from '@/components/Profile/MyNotices/MyNotices';
import UserCard from '@/components/Profile/UserCard/UserCard';

export default function ProfilePage() {
  return (
    <section>
      <h1 className="sr-only">User profile</h1>
      <UserCard />
      <MyNotices />
    </section>
  );
}
