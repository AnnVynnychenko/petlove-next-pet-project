import PrivateRoute from '@/components/PrivateRoute';

export default function AddPetLayout({ children }) {
  return <PrivateRoute>{children}</PrivateRoute>;
}
