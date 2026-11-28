import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { AuthLayout } from '@/components/AuthLayout';
import { ErrorNote } from '@/components/ui-bits';
import { btnPrimary, inputCls, labelCls } from '@/lib/ui';
import { safeRedirect, translateAuthError } from '@/lib/auth-helpers';
import { useDocumentTitle } from '@/hooks/use-document-title';

export default function Login() {
  useDocumentTitle('Anmelden – AuraWeb Solution');
  const [params] = useSearchParams();
  const redirect = safeRedirect(params.get('redirect'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const res = await signIn(email.trim(), password);
    setBusy(false);
    if (res.success) navigate(redirect ?? '/konto', { replace: true });else
    setError(translateAuthError(res.error));
  }

  const signupHref = `/registrieren${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ''}`;

  return (
    <AuthLayout title="Willkommen zurück" subtitle="Melden Sie sich als Unternehmen oder Gast an.">
			<form data-ev-id="ev_a7c5d84999" onSubmit={submit} className="flex flex-col gap-5">
				<ErrorNote message={error} />
				<label data-ev-id="ev_5492857cfc" className={labelCls}>
					E-Mail-Adresse
					<input data-ev-id="ev_ffaa03b3ed" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
				</label>
				<label data-ev-id="ev_e39cf64999" className={labelCls}>
					<span data-ev-id="ev_2ac34b1018" className="flex items-center justify-between">
						Passwort
						<Link data-ev-id="ev_dd783615ec" to="/passwort-vergessen" className="text-sm font-medium text-primary hover:underline">
							Passwort vergessen?
						</Link>
					</span>
					<input data-ev-id="ev_45b6fe304e"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls} />
          
				</label>
				<button data-ev-id="ev_3a33be0f6f" type="submit" disabled={busy} className={`${btnPrimary} w-full`}>
					{busy ? 'Anmeldung läuft …' : 'Anmelden'}
				</button>
				<p data-ev-id="ev_9528a30da2" className="text-center text-sm text-muted-foreground">
					Noch kein Konto?{' '}
					<Link data-ev-id="ev_b7d1096cd1" to={signupHref} className="font-semibold text-primary hover:underline">
						Jetzt registrieren
					</Link>
				</p>
			</form>
		</AuthLayout>);

}