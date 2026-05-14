import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import type { Experience } from '../types/api';

type ExperiencesPanelProps = {
  experiences: Experience[];
  onCreate: (payload: Experience) => Promise<void>;
  onUpdate: (payload: Experience) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export function ExperiencesPanel({ experiences, onCreate, onUpdate, onDelete }: ExperiencesPanelProps) {
  const [draft, setDraft] = useState<Experience>({ period: '', role: '', company: '', summary: '' });

  async function handleSubmit() {
    if (draft.id) {
      await onUpdate(draft);
      return;
    }
    await onCreate(draft);
    setDraft({ period: '', role: '', company: '', summary: '' });
  }

  return (
    <Card className="space-y-6 p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Experience</p>
          <h2 className="font-display text-4xl text-cream">Timeline editor</h2>
        </div>
        <Button onClick={() => void handleSubmit()}>
          <Plus className="mr-2 size-4" />
          {draft.id ? 'Update entry' : 'Add entry'}
        </Button>
      </div>
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="space-y-3">
          {experiences.map((experience) => (
            <div key={experience.id} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <button type="button" className="w-full text-left" onClick={() => setDraft(experience)}>
                <p className="text-sm uppercase tracking-[0.3em] text-white/35">{experience.period}</p>
                <p className="mt-2 text-lg font-semibold text-white">{experience.role}</p>
                <p className="text-sm text-neon/80">{experience.company}</p>
              </button>
              {experience.id ? (
                <Button className="mt-4 w-full" variant="ghost" onClick={() => void onDelete(experience.id!)}>
                  <Trash2 className="mr-2 size-4" />
                  Delete
                </Button>
              ) : null}
            </div>
          ))}
        </div>
        <div className="grid gap-4">
          <Input value={draft.period} onChange={(event) => setDraft({ ...draft, period: event.target.value })} placeholder="Period" />
          <Input value={draft.role} onChange={(event) => setDraft({ ...draft, role: event.target.value })} placeholder="Role" />
          <Input value={draft.company} onChange={(event) => setDraft({ ...draft, company: event.target.value })} placeholder="Company / Context" />
          <Textarea value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} placeholder="Summary" className="min-h-[220px]" />
        </div>
      </div>
    </Card>
  );
}
