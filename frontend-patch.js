const API_BASE = 'http://localhost:4000/api';
let authToken = sessionStorage.getItem('aagosh_jwt') || '';

async function api(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...(options.headers || {})
    }
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.json();
}

export async function loginBackend(userId, pin) {
  const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ userId, pin }) });
  authToken = data.token;
  sessionStorage.setItem('aagosh_jwt', authToken);
  return data.user;
}

export const loadBackendBootstrap = () => api('/bootstrap');