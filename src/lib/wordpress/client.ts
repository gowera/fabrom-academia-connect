import type { Envelope, Tokens } from './types';
export class WordPressError extends Error {
  constructor(message: string, public status: number, public code = 'network_error') { super(message); }
}
export function normalizeApiUrl(value: string): string {
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('L’adresse WordPress doit utiliser HTTPS.');
  return `${url.origin}${url.pathname.replace(/\/$/, '').replace(/\/wp-json(?:\/oredy-class\/v1)?$/, '')}/wp-json/oredy-class/v1`;
}
export class WordPressClient {
  private tokens: Tokens | null = null;
  private refreshing: Promise<void> | null = null;
  onExpired?: () => void;
  constructor(private baseUrl: string) {}
  setTokens(tokens: Tokens | null) { this.tokens = tokens; }
  private async refresh() {
    if (!this.tokens) throw new WordPressError('Votre session a expiré. Veuillez vous reconnecter.', 401);
    const result = await this.request<Tokens>('/auth/refresh', { method: 'POST', body: JSON.stringify({ refresh_token: this.tokens.refresh_token }) }, false, false);
    this.tokens = result.data;
  }
  async request<T>(path: string, options: RequestInit = {}, authenticated = true, retry = true): Promise<Envelope<T>> {
    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        ...options, signal: options.signal ?? AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json', ...options.headers, ...(authenticated && this.tokens ? { Authorization: `Bearer ${this.tokens.access_token}` } : {}) },
      });
    } catch { throw new WordPressError('Connexion à FABROM ACCADEMY indisponible. Veuillez réessayer dans un instant.', 0); }
    if (response.status === 401 && authenticated && this.tokens && retry) {
      try {
        this.refreshing ??= this.refresh().finally(() => { this.refreshing = null; });
        await this.refreshing;
        return this.request<T>(path, options, authenticated, false);
      } catch { this.tokens = null; this.onExpired?.(); throw new WordPressError('Votre session a expiré. Veuillez vous reconnecter.', 401); }
    }
    let body: Envelope<T>;
    try { body = await response.json(); } catch { throw new WordPressError('Le service a renvoyé une réponse inattendue.', response.status); }
    if (!response.ok || body.success !== true) {
      if (response.status === 401 && authenticated) { this.tokens = null; this.onExpired?.(); }
      throw new WordPressError(body.message || 'Cette action est momentanément indisponible.', response.status, body.code);
    }
    return body;
  }
  async logout() {
    try { if (this.tokens) await this.request('/auth/logout', { method: 'POST', body: JSON.stringify({ refresh_token: this.tokens.refresh_token }) }); }
    finally { this.tokens = null; }
  }
}
export const api = new WordPressClient(normalizeApiUrl(import.meta.env.VITE_WORDPRESS_API_URL || 'https://jeuxdesix.com'));
export function safeUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined; } catch { return undefined; }
}
