import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user?.role && !allowedRoles.includes(user.role)) {
    if (user.role === "SUPER_ADMIN") {
      return <Navigate to="/dashboard/super-admin" replace />;
    } else if (user.role === "DEPARTMENT_ADMIN") {
      return <Navigate to="/dashboard/department" replace />;
    }
    return <Navigate to="/" replace />;
  }
  
  return <>{children} <Toaster position="top-center" reverseOrder={false} /></>;
};

export default ProtectedRoute;
