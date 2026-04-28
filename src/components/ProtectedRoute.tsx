import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

type ProtectedRouteProps = {
  user: unknown;
  authLoaded: boolean;
  children: ReactNode;
};

export default function ProtectedRoute({ user, authLoaded, children }: ProtectedRouteProps) {
  if (!authLoaded) {
    return (
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-soft">
        <p className="text-slate-500">Loading secure workspace…</p>
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  return <>{children}</>;
}
