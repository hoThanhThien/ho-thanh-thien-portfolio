import { BarChart3, BriefcaseBusiness, LogOut, Sparkles, UserRound } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useAuthStore } from '../store/auth-store';

const navItems = [
  { label: 'Overview', icon: BarChart3, href: '/dashboard' },
  { label: 'Profile', icon: UserRound, href: '/dashboard#profile' },
  { label: 'Projects', icon: BriefcaseBusiness, href: '/dashboard#projects' },
  { label: 'Brand Energy', icon: Sparkles, href: '/dashboard#media' },
];

export function DashboardLayout() {
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Portfolio CMS</p>
            <h2 className="mt-3 font-display text-4xl">Admin cockpit</h2>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                      isActive ? 'bg-white text-black' : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.08] hover:text-white'
                    }`
                  }
                >
                  <Icon className="size-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <Button className="mt-8 w-full" variant="secondary" onClick={logout}>
            <LogOut className="mr-2 size-4" />
            Sign out
          </Button>
        </aside>
        <main className="pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
