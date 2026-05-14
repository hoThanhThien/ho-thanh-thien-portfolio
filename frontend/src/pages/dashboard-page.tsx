import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { DashboardOverview as DashboardOverviewType, Experience, Identity, Metric, Project, Seo, SkillCategory } from '../types/api';
import {
  createExperience,
  createProject,
  createSkill,
  deleteExperience,
  deleteProject,
  deleteSkill,
  fetchDashboardOverview,
  saveIdentity,
  saveMetrics,
  saveSeo,
  updateExperience,
  updateProject,
  updateSkill,
  uploadAsset,
} from '../services/portfolio-service';
import { AnalyticsPanel } from '../dashboard/analytics-panel';
import { ExperiencesPanel } from '../dashboard/experiences-panel';
import { ProfilePanel } from '../dashboard/profile-panel';
import { ProjectsPanel } from '../dashboard/projects-panel';
import { SkillsPanel } from '../dashboard/skills-panel';

function useDashboardMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] });

  return {
    identity: useMutation({ mutationFn: saveIdentity, onSuccess: invalidate }),
    metrics: useMutation({ mutationFn: saveMetrics, onSuccess: invalidate }),
    seo: useMutation({ mutationFn: saveSeo, onSuccess: invalidate }),
    createProject: useMutation({ mutationFn: createProject, onSuccess: invalidate }),
    updateProject: useMutation({ mutationFn: updateProject, onSuccess: invalidate }),
    deleteProject: useMutation({ mutationFn: deleteProject, onSuccess: invalidate }),
    createSkill: useMutation({ mutationFn: createSkill, onSuccess: invalidate }),
    updateSkill: useMutation({ mutationFn: updateSkill, onSuccess: invalidate }),
    deleteSkill: useMutation({ mutationFn: deleteSkill, onSuccess: invalidate }),
    createExperience: useMutation({ mutationFn: createExperience, onSuccess: invalidate }),
    updateExperience: useMutation({ mutationFn: updateExperience, onSuccess: invalidate }),
    deleteExperience: useMutation({ mutationFn: deleteExperience, onSuccess: invalidate }),
  };
}

export function DashboardPage() {
  const { data, isLoading } = useQuery<DashboardOverviewType>({
    queryKey: ['dashboard-overview'],
    queryFn: fetchDashboardOverview,
  });
  const mutations = useDashboardMutations();

  if (isLoading || !data) {
    return <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-10 text-white/60">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      <AnalyticsPanel analytics={data.analytics} />
      <ProfilePanel
        identity={data.portfolio.identity}
        metrics={data.portfolio.metrics}
        seo={data.portfolio.seo}
        onSaveIdentity={async (payload: Identity) => {
          await mutations.identity.mutateAsync(payload);
        }}
        onSaveMetrics={async (payload: Metric[]) => {
          await mutations.metrics.mutateAsync(payload);
        }}
        onSaveSeo={async (payload: Seo) => {
          await mutations.seo.mutateAsync(payload);
        }}
        onUploadAvatar={async (file: File) => (await uploadAsset(file, 'avatar')).url}
      />
      <ProjectsPanel
        projects={data.portfolio.projects}
        onCreate={async (payload: Project) => void (await mutations.createProject.mutateAsync(payload))}
        onUpdate={async (payload: Project) => void (await mutations.updateProject.mutateAsync(payload))}
        onDelete={async (id: number) => void (await mutations.deleteProject.mutateAsync(id))}
        onUpload={async (file: File, projectId?: number) => (await uploadAsset(file, 'project-image', projectId)).url}
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <SkillsPanel
          skills={data.portfolio.skills}
          onCreate={async (payload: SkillCategory) => void (await mutations.createSkill.mutateAsync(payload))}
          onUpdate={async (payload: SkillCategory) => void (await mutations.updateSkill.mutateAsync(payload))}
          onDelete={async (id: number) => void (await mutations.deleteSkill.mutateAsync(id))}
        />
        <ExperiencesPanel
          experiences={data.portfolio.experiences}
          onCreate={async (payload: Experience) => void (await mutations.createExperience.mutateAsync(payload))}
          onUpdate={async (payload: Experience) => void (await mutations.updateExperience.mutateAsync(payload))}
          onDelete={async (id: number) => void (await mutations.deleteExperience.mutateAsync(id))}
        />
      </div>
    </div>
  );
}
