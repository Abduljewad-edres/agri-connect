import { Navigate } from 'react-router-dom';

export default function AdminRoute({ children }) {
  const val = localStorage.getItem('isAdmin');
  console.log('[AdminRoute] isAdmin localStorage value:', val);
  const isAdmin = val === 'true';
  if (!isAdmin) {
    console.log('[AdminRoute] NOT admin — redirecting to /admin-login');
  }
  return isAdmin ? children : <Navigate to="/admin-login" replace />;
}
