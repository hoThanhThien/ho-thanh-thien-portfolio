import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import type { SkillCategory } from '../types/api';

type SkillsPanelProps = {
  skills: SkillCategory[];
  onCreate: (payload: SkillCategory) => Promise<void>;
  onUpdate: (payload: SkillCategory) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export function SkillsPanel({ skills, onCreate, onUpdate, onDelete }: SkillsPanelProps) {
  const [draft, setDraft] = useState<SkillCategory>({ category: '', items: [] });

  async function handleSubmit() {
    if (draft.id) {
      await onUpdate(draft);
      return;
    }
    await onCreate(draft);
    setDraft({ category: '', items: [] });
  }

  return (
    <Card className="space-y-6 p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/45">Skills</p>
          <h2 className="font-display text-4xl text-cream">Category manager</h2>
        </div>
        <Button onClick={() => void handleSubmit()}>
          <Plus className="mr-2 size-4" />
          {draft.id ? 'Update skill group' : 'Add skill group'}
        </Button>
      </div>
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="space-y-3">
          {skills.map((skill) => (
            <div key={skill.id} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <button type="button" className="w-full text-left" onClick={() => setDraft(skill)}>
                <p className="text-lg font-semibold text-white">{skill.category}</p>
                <p className="mt-2 text-sm text-white/55">{skill.items.length} items</p>
              </button>
              {skill.id ? (
                <Button className="mt-4 w-full" variant="ghost" onClick={() => void onDelete(skill.id!)}>
                  <Trash2 className="mr-2 size-4" />
                  Delete
                </Button>
              ) : null}
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <Input value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} placeholder="Category" />
          <Textarea
            value={draft.items.join('\n')}
            onChange={(event) => setDraft({ ...draft, items: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean) })}
            placeholder="One skill per line"
            className="min-h-[260px]"
          />
        </div>
      </div>
    </Card>
  );
}
