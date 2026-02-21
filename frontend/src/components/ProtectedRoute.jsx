import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, admin = false }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user) return <Navigate to="/login" replace />;
  if (admin && !['ADMIN', 'SUPER_ADMIN'].includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
