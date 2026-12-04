import type { Envelope, Tokens } from './types';
import { wordpressUrls } from './config';
export class WordPressError extends Error {
  constructor(message: string, public status: number, public code = 'network_error') { super(message); }
}
export function normalizeApiUrl(value: string): string {
  return wordpressUrls(value).apiUrl;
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
    const headers = new Headers(options.headers);
    headers.set('Accept', 'application/json');
    if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
    if (authenticated && this.tokens) headers.set('Authorization', `Bearer ${this.tokens.access_token}`);
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        ...options, signal: options.signal ?? AbortSignal.timeout(15000),
        headers,
      });
    } catch {
      if (authenticated && path === '/auth/me') {
        throw new WordPressError('Impossible de charger votre profil depuis oredytech.com. Votre connexion ne peut pas être finalisée. Si le problème persiste, contactez l’académie : formation@oredytech.com.', 0, 'profile_network_error');
      }
      throw new WordPressError('Le service de FABROM ACCADEMY sur oredytech.com est inaccessible. Veuillez réessayer dans un instant.', 0);
    }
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
const urls = wordpressUrls(import.meta.env?.VITE_WORDPRESS_API_URL || undefined);
export const wordpressAdminUrl = urls.adminUrl;
export const api = new WordPressClient(urls.apiUrl);
export function safeUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined; } catch { return undefined; }
}
