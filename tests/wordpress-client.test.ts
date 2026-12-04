import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { WordPressClient, WordPressError } from '../src/lib/wordpress/client';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

test('a blocked profile request rejects instead of finalizing login', async () => {
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  await assert.rejects(client.request('/auth/me'), (error: unknown) => {
    assert.ok(error instanceof WordPressError);
    assert.equal(error.status, 0);
    assert.equal(error.code, 'profile_network_error');
    return true;
  });
});

test('profile requests keep bearer authentication out of the URL and body', async () => {
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://oredytech.com/wp-json/oredy-class/v1/auth/me');
    assert.equal(new Headers(options?.headers).get('Authorization'), 'Bearer test-access-token');
    assert.equal(options?.body, undefined);
    return new Response(JSON.stringify({ success: true, data: { id: 12 } }), {
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  client.setTokens({ access_token: 'test-access-token', refresh_token: 'test-refresh-token', expires_in: 900, token_type: 'Bearer' });
  const result = await client.request<{ id: number }>('/auth/me');
  assert.equal(result.data.id, 12);
});