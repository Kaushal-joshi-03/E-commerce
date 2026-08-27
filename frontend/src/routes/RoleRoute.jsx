import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RoleRoute = ({ allowedRoles = [], children }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    const redirectPath = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${redirectPath}`} replace />;
  }

  const hasRole = allowedRoles.includes(user?.role);

  if (!hasRole) {
    return (
      <Container className="py-20 text-center max-w-md">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mx-auto mb-4 shadow-sm">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">
          Access Restricted
        </span>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Insufficient Permissions</h2>
        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          Your account ({user?.email}) has the <strong className="text-slate-800 font-bold">{user?.role}</strong> role, which does not have authorization to view this portal.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/">
            <Button variant="primary" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Return to Store
            </Button>
          </Link>
        </div>
      </Container>
    );
  }

  return children;
};

export default RoleRoute;
