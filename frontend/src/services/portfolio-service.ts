import { http } from './http';
import type {
  DashboardOverview,
  Experience,
  Identity,
  Metric,
  Portfolio,
  Project,
  ProjectListResponse,
  Seo,
  SkillCategory,
  UploadResponse,
} from '../types/api';

export async function fetchPortfolio() {
  const { data } = await http.get<Portfolio>('/portfolio');
  return data;
}

export async function fetchDashboardOverview() {
  const { data } = await http.get<DashboardOverview>('/dashboard/overview');
  return data;
}

export async function fetchProjects(page = 1) {
  const { data } = await http.get<ProjectListResponse>('/dashboard/projects', {
    params: { page, page_size: 20 },
  });
  return data;
}

export async function saveIdentity(payload: Identity) {
  const { data } = await http.put<Identity>('/dashboard/profile', payload);
  return data;
}

export async function saveMetrics(payload: Metric[]) {
  const { data } = await http.put<Metric[]>('/dashboard/metrics', payload);
  return data;
}

export async function saveSeo(payload: Seo) {
  const { data } = await http.put<Seo>('/dashboard/seo', payload);
  return data;
}

export async function createProject(payload: Project) {
  const { data } = await http.post<Project>('/dashboard/projects', payload);
  return data;
}

export async function updateProject(payload: Project) {
  const { data } = await http.put<Project>(`/dashboard/projects/${payload.id}`, payload);
  return data;
}

export async function deleteProject(id: number) {
  await http.delete(`/dashboard/projects/${id}`);
}

export async function fetchSkills() {
  const { data } = await http.get<SkillCategory[]>('/dashboard/skills');
  return data;
}

export async function createSkill(payload: SkillCategory) {
  const { data } = await http.post<SkillCategory>('/dashboard/skills', payload);
  return data;
}

export async function updateSkill(payload: SkillCategory) {
  const { data } = await http.put<SkillCategory>(`/dashboard/skills/${payload.id}`, payload);
  return data;
}

export async function deleteSkill(id: number) {
  await http.delete(`/dashboard/skills/${id}`);
}

export async function fetchExperiences() {
  const { data } = await http.get<Experience[]>('/dashboard/experiences');
  return data;
}

export async function createExperience(payload: Experience) {
  const { data } = await http.post<Experience>('/dashboard/experiences', payload);
  return data;
}

export async function updateExperience(payload: Experience) {
  const { data } = await http.put<Experience>(`/dashboard/experiences/${payload.id}`, payload);
  return data;
}

export async function deleteExperience(id: number) {
  await http.delete(`/dashboard/experiences/${id}`);
}

export async function uploadAsset(file: File, kind: 'avatar' | 'project-image', projectId?: number) {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await http.post<UploadResponse>(`/dashboard/uploads/${kind}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    params: kind === 'project-image' && projectId ? { projectId } : undefined,
  });
  return data;
}
