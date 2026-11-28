import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth, type AccountRole } from '@/contexts/AuthContext';
import { FullPageSpinner } from '@/components/ui-bits';
import { dashboardFor } from '@/lib/routes';

export function ProtectedRoute({ role: required, operator, children }: {role?: AccountRole;operator?: boolean;children: ReactNode;}) {
  const { user, role, isOperator, mfaVerified, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`, { replace: true });
    } else if (!mfaVerified) {
      navigate(`/bestaetigen?redirect=${encodeURIComponent(location.pathname)}`, { replace: true });
    } else if (required && role && role !== required) {
      navigate(dashboardFor(role), { replace: true });
    }
  }, [loading, user, role, mfaVerified, required, navigate, location.pathname]);

  if (loading || !user || !mfaVerified || required && role && role !== required) return <FullPageSpinner />;

  if (operator && !isOperator) {
    return (
      <div data-ev-id="ev_48cc8c5bc2" className="flex min-h-screen flex-col items-center justify-center gap-3 bg-muted px-5 text-center">
        <h1 data-ev-id="ev_00fce676f6" className="font-heading text-2xl font-bold text-ink">Kein Zugriff</h1>
        <p data-ev-id="ev_1082ab8a94" className="max-w-md text-muted-foreground">Dieser Bereich ist nur für den Plattformbetreiber AuraWeb Solution freigegeben.</p>
        <a data-ev-id="ev_d7702aaa39" href="/konto" className="font-semibold text-primary hover:underline">Zu meinem Konto</a>
      </div>);
  }

  if (required && !role) {
    return (
      <div data-ev-id="ev_b170ab6f53" className="flex min-h-screen items-center justify-center bg-muted px-5 text-center text-muted-foreground">
				Für Ihr Konto wurde kein Kontotyp gefunden. Bitte wenden Sie sich an den Support.
			</div>);

  }

  return <>{children}</>;
}