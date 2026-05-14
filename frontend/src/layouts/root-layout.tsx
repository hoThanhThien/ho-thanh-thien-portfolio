import { Outlet, Link } from 'react-router-dom';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { CursorGlow } from '../components/effects/cursor-glow';
import { ParticleField } from '../components/effects/particle-field';
import { useAuthStore } from '../store/auth-store';

export function RootLayout() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070709] text-white">
      <CursorGlow />
      <ParticleField />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(86,182,255,0.16),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,207,112,0.08),transparent_26%)]" />
      <div className="pointer-events-none fixed inset-x-0 top-[-18rem] z-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_36%),radial-gradient(circle_at_top,rgba(86,182,255,0.18),transparent_48%)] blur-3xl" />
      <header className="sticky top-0 z-30 border-b border-white/5 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-sm font-semibold">
              HT
            </div>
            <div>
              <p className="font-display text-2xl leading-none">Ho Thanh Thien</p>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Cinematic Portfolio</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 lg:flex">
            <a href="/#projects" className="text-sm text-white/70 transition hover:text-white">
              Projects
            </a>
            <a href="/#achievements" className="text-sm text-white/70 transition hover:text-white">
              Achievements
            </a>
            <a href="/#education" className="text-sm text-white/70 transition hover:text-white">
              Education
            </a>
            <a href="/#contact" className="text-sm text-white/70 transition hover:text-white">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Badge className="hidden md:inline-flex">Cinematic portfolio system</Badge>
            {user ? (
              <Link to="/dashboard">
                <Button variant="secondary">Dashboard</Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button variant="secondary">Admin Login</Button>
              </Link>
            )}
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
