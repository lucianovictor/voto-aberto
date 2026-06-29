const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function apiFetch(path: string, options?: RequestInit) {
  const url = `${API_URL}${path}`;
  const res = await fetch(url, { cache: 'no-store', ...options });
  if (!res.ok) return null;
  return res.json();
}
