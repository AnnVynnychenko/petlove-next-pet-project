import PrivateRoute from '@/components/PrivateRoute';

export default function ProfileLayout({ children }) {
  return <PrivateRoute>{children}</PrivateRoute>;
}
