import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import { useBusiness } from '../features/business/BusinessContext';
import { DEMO_MODE } from '../services';
import { PageSpinner } from '../components/common/Spinner';

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <PageSpinner label="Loading your account..." />;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
}

// Requires the user to already own/belong to a business workspace; sends
// brand-new users into onboarding first.
export function RequireWorkspace() {
  const { hasWorkspace, loading } = useBusiness();
  const { user } = useAuth();
  const location = useLocation();
  if (DEMO_MODE && user?.email === 'customer@novawellness.demo') return <Navigate to="/portal" replace />;
  if (loading) return <PageSpinner label="Loading your workspace..." />;
  if (!hasWorkspace && location.pathname !== '/onboarding') return <Navigate to="/onboarding" replace />;
  return <Outlet />;
}

export function RoleGuard({ allow, children }) {
  const { role } = useBusiness();
  if (!role || !allow.includes(role)) return <Navigate to="/app/unauthorized" replace />;
  return children;
}

export function GuestOnlyRoute() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();
  if (isLoading) return <PageSpinner />;
  if (DEMO_MODE && location.pathname === '/login' && ['owner','admin','staff','customer'].includes(new URLSearchParams(location.search).get('demo'))) return <Outlet />;
  if (isAuthenticated) return <Navigate to={DEMO_MODE && user?.email === "customer@novawellness.demo" ? "/portal" : "/app"} replace />;
  return <Outlet />;
}
