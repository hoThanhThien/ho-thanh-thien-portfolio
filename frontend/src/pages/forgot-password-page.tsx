import { useState } from 'react';
import { PageTransition } from '../animations/page-transition';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { forgotPassword } from '../services/auth-service';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('admin@hothanhthien.dev');
  const [message, setMessage] = useState('');
  const [tokenPreview, setTokenPreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    const response = await forgotPassword({ email });
    setMessage(response.message);
    setTokenPreview(response.previewResetToken ?? '');
    setIsSubmitting(false);
  }

  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center justify-center px-6 py-16 lg:px-10">
        <Card className="w-full max-w-xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Recover access</p>
          <h1 className="mt-4 font-display text-5xl text-cream">Forgot password</h1>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" />
            <Button className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? 'Creating reset flow...' : 'Generate reset token'}
            </Button>
          </form>
          {message ? <p className="mt-5 text-sm text-white/70">{message}</p> : null}
          {tokenPreview ? (
            <div className="mt-4 rounded-3xl border border-white/10 bg-black/30 p-4 font-mono text-xs text-neon/90">
              {tokenPreview}
            </div>
          ) : null}
        </Card>
      </div>
    </PageTransition>
  );
}
