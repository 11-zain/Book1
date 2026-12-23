// Browser requests stay on Vite's origin; Vite forwards them to Uvicorn.
export async function api(path = '', options = {}) {
  const headers = { ...options.headers };
  if (options.body) headers['Content-Type'] = 'application/json';
  const response = await fetch(`/lesson-posts${path}`, { ...options, headers });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const detail = payload.detail;
    const message = typeof detail === 'string' ? detail :
      Array.isArray(detail) ? detail.map(item => item.msg).join('; ') : `HTTP ${response.status}`;
    throw new Error(message);
  }
  return response.status === 204 ? null : response.json();
}
