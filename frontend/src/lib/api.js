// Talks to the backend. The address comes from VITE_API_URL at build time
// (see .env.example). Every call has a timeout, because the EC2 server may be
// switched off, and the page must keep working when it is.
import { useCallback, useEffect, useRef, useState } from 'react';

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
export const API_HOST = API_URL.replace(/^https?:\/\//, '');

export async function api(path, { method = 'GET', body, timeout = 6000 } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeout),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    error.fields = data.fields;
    throw error;
  }
  return data;
}

// Live server status, re-checked every 30 seconds while the tab is visible.
// state: 'checking' | 'up' | 'down'. latencyMs is measured here, in your browser.
export function useServerStatus(intervalMs = 30_000) {
  const [status, setStatus] = useState({ state: 'checking' });
  const busy = useRef(false);

  const check = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const started = performance.now();
    try {
      const data = await api('/api/status', { timeout: 5000 });
      setStatus({ state: 'up', data, latencyMs: Math.round(performance.now() - started), checkedAt: new Date() });
    } catch {
      setStatus({ state: 'down', checkedAt: new Date() });
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    check();
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') check();
    }, intervalMs);
    return () => clearInterval(timer);
  }, [check, intervalMs]);

  return { ...status, recheck: check };
}

// Projects from the API, falling back to the copy bundled with the site.
export function useProjects(fallback) {
  const [result, setResult] = useState({ projects: fallback, source: 'bundled' });
  useEffect(() => {
    let alive = true;
    api('/api/projects')
      .then((projects) => alive && Array.isArray(projects) && setResult({ projects, source: 'api' }))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return result;
}

export function formatUptime(seconds) {
  if (seconds == null) return '—';
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (d) return `${d}d ${h}h`;
  if (h) return `${h}h ${m}m`;
  return `${m}m ${seconds % 60}s`;
}
