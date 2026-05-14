import { useEffect, useState } from 'react';
import { ImagePlus, Save } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import type { Identity, Metric, Seo } from '../types/api';

type ProfilePanelProps = {
  identity: Identity;
  metrics: Metric[];
  seo: Seo;
  onSaveIdentity: (payload: Identity) => Promise<void>;
  onSaveMetrics: (payload: Metric[]) => Promise<void>;
  onSaveSeo: (payload: Seo) => Promise<void>;
  onUploadAvatar: (file: File) => Promise<string>;
};

export function ProfilePanel({
  identity,
  metrics,
  seo,
  onSaveIdentity,
  onSaveMetrics,
  onSaveSeo,
  onUploadAvatar,
}: ProfilePanelProps) {
  const [form, setForm] = useState(identity);
  const [metricForm, setMetricForm] = useState(metrics);
  const [seoForm, setSeoForm] = useState(seo);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => setForm(identity), [identity]);
  useEffect(() => setMetricForm(metrics), [metrics]);
  useEffect(() => setSeoForm(seo), [seo]);

  async function handleSave() {
    setIsSaving(true);
    setMessage('');
    await Promise.all([onSaveIdentity(form), onSaveMetrics(metricForm), onSaveSeo(seoForm)]);
    setMessage('Profile stack updated.');
    setIsSaving(false);
  }

  async function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const url = await onUploadAvatar(file);
    setForm((current) => ({ ...current, avatar: { ...current.avatar, image: url } }));
  }

  return (
    <Card id="profile" className="space-y-8 p-6 lg:p-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Profile editor</p>
          <h2 className="font-display text-4xl text-cream">Identity, metrics and SEO</h2>
        </div>
        <Button onClick={() => void handleSave()} disabled={isSaving}>
          <Save className="mr-2 size-4" />
          {isSaving ? 'Saving...' : 'Save all'}
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" />
          <Input value={form.displayRole} onChange={(event) => setForm({ ...form, displayRole: event.target.value })} placeholder="Display role" />
          <Input value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} placeholder="Role" />
          <Input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="Location" />
          <Input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" />
          <Input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone" />
          <Input value={form.github} onChange={(event) => setForm({ ...form, github: event.target.value })} placeholder="GitHub" className="sm:col-span-2" />
          <Textarea value={form.headline} onChange={(event) => setForm({ ...form, headline: event.target.value })} placeholder="Headline" className="sm:col-span-2 min-h-[100px]" />
          <Textarea value={form.objective} onChange={(event) => setForm({ ...form, objective: event.target.value })} placeholder="Objective" className="sm:col-span-2 min-h-[180px]" />
          <Textarea value={form.heroQuote} onChange={(event) => setForm({ ...form, heroQuote: event.target.value })} placeholder="Hero quote" />
          <Textarea value={form.availability} onChange={(event) => setForm({ ...form, availability: event.target.value })} placeholder="Availability" />
          <Input value={form.resumeUrl} onChange={(event) => setForm({ ...form, resumeUrl: event.target.value })} placeholder="Resume URL" className="sm:col-span-2" />
        </div>

        <div className="space-y-4 rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
          <img src={form.avatar.image} alt={form.avatar.alt} className="h-56 w-full rounded-[24px] object-cover" />
          <Input value={form.avatar.alt} onChange={(event) => setForm({ ...form, avatar: { ...form.avatar, alt: event.target.value } })} placeholder="Avatar alt" />
          <label className="flex cursor-pointer items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/20 px-4 py-5 text-sm text-white/65 transition hover:border-neon/50 hover:text-white">
            <ImagePlus className="mr-2 size-4" />
            Upload avatar
            <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Metrics</p>
          {metricForm.map((metric, index) => (
            <div key={`${metric.label}-${index}`} className="grid gap-3 sm:grid-cols-2">
              <Input
                value={metric.value}
                onChange={(event) =>
                  setMetricForm((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, value: event.target.value } : item))
                }
                placeholder="Value"
              />
              <Input
                value={metric.label}
                onChange={(event) =>
                  setMetricForm((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, label: event.target.value } : item))
                }
                placeholder="Label"
              />
            </div>
          ))}
        </div>
        <div className="space-y-4 rounded-[28px] border border-white/8 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">SEO</p>
          <Input value={seoForm.title} onChange={(event) => setSeoForm({ ...seoForm, title: event.target.value })} placeholder="SEO title" />
          <Textarea value={seoForm.description} onChange={(event) => setSeoForm({ ...seoForm, description: event.target.value })} placeholder="SEO description" />
          <Textarea
            value={seoForm.keywords.join(', ')}
            onChange={(event) => setSeoForm({ ...seoForm, keywords: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })}
            placeholder="SEO keywords, separated by commas"
            className="min-h-[120px]"
          />
        </div>
      </div>
      {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
    </Card>
  );
}
