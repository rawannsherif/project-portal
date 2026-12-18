import type { ComponentType } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';

export function withAuth<P extends object>(Component: ComponentType<P>, options?: { role?: Role }) {
  function AuthenticatedComponent(props: P) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
      const from = location.pathname + location.search + location.hash;
      return <Navigate to="/login" replace state={{ from }} />;
    }

    if (options?.role && user.role !== options.role) {
      return <p role="alert">You do not have access to this page.</p>;
    }

    return <Component {...props} />;
  }

  AuthenticatedComponent.displayName = `withAuth(${Component.displayName || Component.name || 'Component'})`;
  return AuthenticatedComponent;
}
