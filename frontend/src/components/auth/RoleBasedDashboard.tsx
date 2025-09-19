import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingAnimation from '../common/LoadingAnimation';

const RoleBasedDashboard = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingAnimation />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "SUPER_ADMIN") {
    return <Navigate to="/dashboard/super-admin" replace />;
  } else if (user.role === "DEPARTMENT_ADMIN") {
    return <Navigate to="/dashboard/department" replace />;
  }

  return <Navigate to="/" replace />;
};

export default RoleBasedDashboard;
