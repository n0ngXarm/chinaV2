const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export function request(path, options) {
  return fetch(`${API_BASE}${path}`, options).then(async (response) => {
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  });
}


