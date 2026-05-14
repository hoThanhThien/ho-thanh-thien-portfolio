import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageTransition } from '../animations/page-transition';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { login } from '../services/auth-service';
import { useAuthStore } from '../store/auth-store';

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const [email, setEmail] = useState('admin@hothanhthien.dev');
  const [password, setPassword] = useState('Admin@123456');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const payload = await login({ email, password });
      setSession(payload);
      const redirectTarget = (location.state as { from?: string } | null)?.from ?? '/dashboard';
      navigate(redirectTarget, { replace: true });
    } catch {
      setErrorMessage('Login failed. Check email or password and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center justify-center px-6 py-16 lg:px-10">
        <Card className="w-full max-w-xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Admin access</p>
          <h1 className="mt-4 font-display text-5xl text-cream">Login</h1>
          <p className="mt-4 text-sm leading-7 text-white/62">Use the seeded admin account to access the portfolio dashboard, edit projects, upload assets, and manage profile content.</p>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" />
            <Input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" />
            {errorMessage ? <p className="text-sm text-rose-300">{errorMessage}</p> : null}
            <Button className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Enter dashboard'}
            </Button>
          </form>
          <div className="mt-5 flex items-center justify-between text-sm text-white/50">
            <a href="/forgot-password" className="hover:text-white">Forgot password</a>
            <a href="/register" className="hover:text-white">Create account</a>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
