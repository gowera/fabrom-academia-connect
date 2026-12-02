import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { wordpressUrls } from '../src/lib/wordpress/config';

describe('WordPress installation address', () => {
  test('uses oredytech.com for the plugin API', () => {
    assert.equal(wordpressUrls().apiUrl, 'https://oredytech.com/wp-json/oredy-class/v1');
  });
  test('uses oredytech.com for teacher administration', () => {
    assert.equal(wordpressUrls().adminUrl, 'https://oredytech.com/wp-admin/');
  });
  test('keeps API and administration on the configured installation', () => {
    assert.deepEqual(wordpressUrls('https://example.com/academy/wp-json/oredy-class/v1/'), {
      apiUrl: 'https://example.com/academy/wp-json/oredy-class/v1',
      adminUrl: 'https://example.com/academy/wp-admin/',
    });
  });
});