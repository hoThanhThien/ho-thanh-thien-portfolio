import { useEffect, useMemo, useState } from 'react';
import { ImagePlus, Plus, Trash2 } from 'lucide-react';
import { toSlug } from '../lib/utils';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import type { Project } from '../types/api';

const emptyProject: Project = {
  slug: '',
  name: '',
  period: '',
  description: '',
  features: [],
  techStack: [],
  demoUrl: '',
  githubUrl: '',
  previewImage: '',
  galleryImages: [],
  style: 'cinematic',
};

type ProjectsPanelProps = {
  projects: Project[];
  onCreate: (payload: Project) => Promise<void>;
  onUpdate: (payload: Project) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onUpload: (file: File, projectId?: number) => Promise<string>;
};

export function ProjectsPanel({ projects, onCreate, onUpdate, onDelete, onUpload }: ProjectsPanelProps) {
  const [selectedId, setSelectedId] = useState<number | null>(projects[0]?.id ?? null);
  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedId) ?? null,
    [projects, selectedId],
  );
  const [form, setForm] = useState<Project>(selectedProject ?? emptyProject);

  useEffect(() => {
    if (selectedProject) {
      setForm(selectedProject);
      return;
    }
    setForm(emptyProject);
  }, [selectedProject]);

  async function handleSave() {
    const payload = { ...form, slug: form.slug || toSlug(form.name) };
    if (payload.id) {
      await onUpdate(payload);
      return;
    }
    await onCreate(payload);
  }

  async function handlePreviewUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const url = await onUpload(file, form.id);
    setForm((current) => ({
      ...current,
      previewImage: url,
      galleryImages: current.galleryImages.includes(url) ? current.galleryImages : [...current.galleryImages, url],
    }));
  }

  return (
    <Card id="projects" className="space-y-6 p-6 lg:p-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Projects</p>
          <h2 className="font-display text-4xl text-cream">CRUD showcase cards</h2>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => { setSelectedId(null); setForm(emptyProject); }}>
            <Plus className="mr-2 size-4" />
            New project
          </Button>
          <Button onClick={() => void handleSave()}>Save project</Button>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-3">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedId(project.id ?? null)}
              className={`w-full rounded-[24px] border p-4 text-left transition ${selectedId === project.id ? 'border-neon/60 bg-white/[0.08]' : 'border-white/8 bg-white/[0.03] hover:border-white/15'}`}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/35">{project.period}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{project.name}</h3>
              <p className="mt-2 text-sm text-white/55">{project.style}</p>
            </button>
          ))}
        </div>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Project name" />
            <Input value={form.period} onChange={(event) => setForm({ ...form, period: event.target.value })} placeholder="Period" />
            <Input value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} placeholder="Slug" />
            <Input value={form.style} onChange={(event) => setForm({ ...form, style: event.target.value })} placeholder="Style" />
            <Input value={form.demoUrl ?? ''} onChange={(event) => setForm({ ...form, demoUrl: event.target.value })} placeholder="Demo URL" className="sm:col-span-2" />
            <Input value={form.githubUrl ?? ''} onChange={(event) => setForm({ ...form, githubUrl: event.target.value })} placeholder="GitHub URL" className="sm:col-span-2" />
          </div>
          <Textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Project description" />
          <Textarea
            value={form.features.join('\n')}
            onChange={(event) => setForm({ ...form, features: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean) })}
            placeholder="One feature per line"
          />
          <Textarea
            value={form.techStack.join(', ')}
            onChange={(event) => setForm({ ...form, techStack: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })}
            placeholder="Tech stack, separated by commas"
          />
          <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
            <Input value={form.previewImage} onChange={(event) => setForm({ ...form, previewImage: event.target.value })} placeholder="Preview image URL" />
            <label className="flex cursor-pointer items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/20 px-4 py-3 text-sm text-white/65 transition hover:border-neon/50 hover:text-white">
              <ImagePlus className="mr-2 size-4" />
              Upload image
              <input type="file" accept="image/*" className="hidden" onChange={handlePreviewUpload} />
            </label>
          </div>
          {form.previewImage ? <img src={form.previewImage} alt={form.name} className="h-56 w-full rounded-[28px] object-cover" /> : null}
          {form.id ? (
            <Button variant="secondary" onClick={() => void onDelete(form.id!)}>
              <Trash2 className="mr-2 size-4" />
              Delete project
            </Button>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
