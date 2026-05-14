const base = 'http://localhost:8000/api';

function authHeaders(token, extra = {}) {
  return { Authorization: `Bearer ${token}`, ...extra };
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const text = await response.text();
  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!response.ok) {
    throw new Error(`${url} -> ${response.status} ${text}`);
  }

  return data;
}

async function main() {
  const login = await fetchJson(`${base}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@hothanhthien.dev',
      password: 'Admin@123456',
    }),
  });

  if (!login.accessToken || !login.refreshToken) {
    throw new Error('Missing token pair after login');
  }

  const me = await fetchJson(`${base}/auth/me`, {
    headers: authHeaders(login.accessToken),
  });

  const refreshed = await fetchJson(`${base}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: login.refreshToken }),
  });

  if (!refreshed.accessToken) {
    throw new Error('Refresh token flow failed');
  }

  const overview = await fetchJson(`${base}/dashboard/overview`, {
    headers: authHeaders(login.accessToken),
  });

  const originalIdentity = overview.portfolio.identity;
  const tempIdentity = {
    ...originalIdentity,
    heroQuote: 'Code with clarity. Build with taste. Ship with intent. [E2E]',
  };

  const savedIdentity = await fetchJson(`${base}/dashboard/profile`, {
    method: 'PUT',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify(tempIdentity),
  });

  if (!savedIdentity.heroQuote.includes('[E2E]')) {
    throw new Error('Profile update failed');
  }

  await fetchJson(`${base}/dashboard/profile`, {
    method: 'PUT',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify(originalIdentity),
  });

  const createdProject = await fetchJson(`${base}/dashboard/projects`, {
    method: 'POST',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      slug: 'e2e-project-temp',
      name: 'E2E Temp Project',
      period: '05/2026',
      description: 'Temporary CRUD validation record.',
      features: ['Create project', 'Update project', 'Delete project'],
      techStack: ['React', 'FastAPI'],
      demoUrl: null,
      githubUrl: null,
      previewImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      galleryImages: ['https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'],
      style: 'lab',
    }),
  });

  const updatedProject = await fetchJson(`${base}/dashboard/projects/${createdProject.id}`, {
    method: 'PUT',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({ ...createdProject, name: 'E2E Temp Project Updated' }),
  });

  if (updatedProject.name !== 'E2E Temp Project Updated') {
    throw new Error('Project update failed');
  }

  await fetchJson(`${base}/dashboard/projects/${createdProject.id}`, {
    method: 'DELETE',
    headers: authHeaders(login.accessToken),
  });

  const createdSkill = await fetchJson(`${base}/dashboard/skills`, {
    method: 'POST',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      category: 'E2E Skill Group',
      items: ['Validation', 'Cleanup'],
    }),
  });

  const updatedSkill = await fetchJson(`${base}/dashboard/skills/${createdSkill.id}`, {
    method: 'PUT',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({ ...createdSkill, items: ['Validation', 'Cleanup', 'Updated'] }),
  });

  if (updatedSkill.items.length !== 3) {
    throw new Error('Skill update failed');
  }

  await fetchJson(`${base}/dashboard/skills/${createdSkill.id}`, {
    method: 'DELETE',
    headers: authHeaders(login.accessToken),
  });

  const createdExperience = await fetchJson(`${base}/dashboard/experiences`, {
    method: 'POST',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      period: '05/2026',
      role: 'E2E Validator',
      company: 'Local Test',
      summary: 'Temporary experience record for CRUD validation.',
    }),
  });

  const updatedExperience = await fetchJson(`${base}/dashboard/experiences/${createdExperience.id}`, {
    method: 'PUT',
    headers: authHeaders(login.accessToken, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      ...createdExperience,
      summary: 'Temporary experience record for CRUD validation. Updated.',
    }),
  });

  if (!updatedExperience.summary.endsWith('Updated.')) {
    throw new Error('Experience update failed');
  }

  await fetchJson(`${base}/dashboard/experiences/${createdExperience.id}`, {
    method: 'DELETE',
    headers: authHeaders(login.accessToken),
  });

  const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aF9sAAAAASUVORK5CYII=';
  const pngBytes = Uint8Array.from(Buffer.from(pngBase64, 'base64'));
  const form = new FormData();
  form.append('file', new Blob([pngBytes], { type: 'image/png' }), 'e2e.png');

  const uploadResponse = await fetch(`${base}/dashboard/uploads/avatar`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${login.accessToken}` },
    body: form,
  });
  const uploadText = await uploadResponse.text();

  if (!uploadResponse.ok) {
    throw new Error(`Upload failed -> ${uploadResponse.status} ${uploadText}`);
  }

  const upload = JSON.parse(uploadText);

  console.log(
    JSON.stringify(
      {
        login: 'ok',
        me: me.email,
        refresh: 'ok',
        overviewAnalytics: overview.analytics.length,
        profileUpdate: 'ok',
        projectCrud: 'ok',
        skillCrud: 'ok',
        experienceCrud: 'ok',
        upload: upload.url,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
