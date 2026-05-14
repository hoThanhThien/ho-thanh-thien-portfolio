import { BarChart3 } from 'lucide-react';
import { Card } from '../components/ui/card';
import type { AnalyticsPoint } from '../types/api';

const toneMap: Record<string, string> = {
  blue: 'from-sky-400 to-cyan-300',
  violet: 'from-violet-400 to-fuchsia-400',
  amber: 'from-amber-300 to-yellow-200',
  emerald: 'from-emerald-400 to-lime-300',
};

export function AnalyticsPanel({ analytics }: { analytics: AnalyticsPoint[] }) {
  const maxValue = Math.max(...analytics.map((item) => item.value), 1);

  return (
    <Card className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
          <BarChart3 className="size-5 text-neon" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Analytics snapshot</p>
          <h3 className="font-display text-3xl text-cream">Content pulse</h3>
        </div>
      </div>
      <div className="space-y-4">
        {analytics.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm text-white/75">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
            <div className="h-3 rounded-full bg-white/5">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${toneMap[item.tone] ?? toneMap.blue}`}
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
