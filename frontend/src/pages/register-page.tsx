import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../animations/page-transition';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { register } from '../services/auth-service';
import { useAuthStore } from '../store/auth-store';

export function RegisterPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const [fullName, setFullName] = useState('Hồ Thành Thiện');
  const [email, setEmail] = useState('hothanhthien119@gmail.com');
  const [password, setPassword] = useState('Thien@123456');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const payload = await register({ fullName, email, password });
      setSession(payload);
      navigate('/dashboard');
    } catch {
      setErrorMessage('Registration failed. That email may already exist.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center justify-center px-6 py-16 lg:px-10">
        <Card className="w-full max-w-xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Create account</p>
          <h1 className="mt-4 font-display text-5xl text-cream">Register</h1>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Input value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Full name" />
            <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" />
            <Input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" />
            {errorMessage ? <p className="text-sm text-rose-300">{errorMessage}</p> : null}
            <Button className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Register'}
            </Button>
          </form>
        </Card>
      </div>
    </PageTransition>
  );
}
