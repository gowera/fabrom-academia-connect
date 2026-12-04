import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AcademyAuth } from '../src/features/academy/Auth';
import { AuthContext, useAcademyAuth, type AuthValue } from '../src/features/academy/AuthContext';

test('academy provider supplies the session to the shared consumer hook', () => {
  let observed: AuthValue | undefined;
  function Consumer() { observed = useAcademyAuth(); return null; }
  const client = new QueryClient();
  renderToString(createElement(QueryClientProvider, { client },
    createElement(AcademyAuth, { children: createElement(Consumer) })));
  assert.ok(observed);
  assert.equal(observed.student, null);
  assert.equal(typeof observed.login, 'function');
  assert.equal(typeof observed.logout, 'function');
  client.clear();
});

test('all consumers receive the same session object', () => {
  const session: AuthValue = { student: null, login: async () => {}, logout: async () => {}, refreshProfile: async () => {} };
  const observed: AuthValue[] = [];
  function Consumer() { observed.push(useAcademyAuth()); return null; }
  renderToString(createElement(AuthContext.Provider, { value: session },
    createElement(Consumer), createElement(Consumer)));
  assert.equal(observed.length, 2);
  assert.equal(observed[0], session);
  assert.equal(observed[1], session);
});

test('a missing provider still rejects instead of inventing an authenticated session', () => {
  function Consumer() { useAcademyAuth(); return null; }
  assert.throws(() => renderToString(createElement(Consumer)), /AcademyAuth is required/);
});