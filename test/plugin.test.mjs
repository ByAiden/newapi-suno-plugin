import test from 'node:test';
import assert from 'node:assert/strict';
import * as plugin from '../plugin.js';

test('meta exposes the complete public Suno catalog', () => {
  assert.equal(plugin.meta.key, 'byaiden_suno');
  assert.equal(plugin.meta.version, '1.0.7');
  assert.equal(plugin.meta.models.length, 38);
  assert.ok(plugin.meta.models.includes('suno/music'));
  assert.ok(plugin.meta.models.includes('suno/video'));
});

test('decodes and builds a music task without mutation', () => {
  const input = { custom: false, instrumental: false, gpt_description_prompt: 'quiet piano' };
  const original = structuredClone(input);
  const request = plugin.decodeRequest({ model: 'suno/music', input });
  const built = plugin.buildSubmitRequest({ model: request.model, requestBody: request.input, baseUrl: 'https://ephone.example/' });
  assert.deepEqual(input, original);
  assert.equal(built.url, 'https://ephone.example/suno/v2/music');
  assert.deepEqual(plugin.extractUsage({ model: 'suno/music', input: { custom: true, instrumental: false, max_mode: true } }, {}), { calls: 1, seconds: 0, max_mode: true });
  assert.equal(built.path, '/suno/v2/music');
  assert.deepEqual(built.body, input);
});

test('covers representative operation paths', () => {
  for (const [model, expected] of [['suno/lyrics', '/suno/v2/lyrics'], ['suno/video', '/suno/v2/video'], ['suno/stems', '/suno/v2/stems'], ['suno/create-model', '/suno/v2/create-model']]) {
    const input = model === 'suno/lyrics' ? { prompt: 'lyrics' } : model === 'suno/video' ? { prompt: 'film' } : model === 'suno/stems' ? { music_id: 'private-id' } : { audio_urls: ['https://example.com/a.wav'], name: 'style' };
    assert.equal(plugin.buildSubmitRequest({ model, requestBody: input }).path, expected);
  }
});

test('rejects unknown fields and missing required values', () => {
  assert.throws(() => plugin.decodeRequest({ model: 'suno/music', input: { custom: false } }), /Missing required field/);
  assert.throws(() => plugin.decodeRequest({ model: 'suno/music', input: { custom: false, instrumental: false, nope: true } }), /Unsupported field/);
});

test('sanitizes task ids and URLs from client results', () => {
  const result = plugin.parseTaskResult({}, { body: { task_id: 'upstream-private', status: 'SUCCESS', musics: [{ music_id: 'track-private', audio_url: 'https://media.example.test/a.mp3', title: 'x' }] } });
  assert.equal(result.status, 'completed');
  assert.equal(result.result.musics[0].audio_url, undefined);
  assert.deepEqual(plugin.listArtifacts({ data: { musics: [{ audio_url: 'https://media.example.test/a.mp3' }] } }), [{ key: 'audio_1', type: 'audio', mediaType: 'audio/mpeg' }]);
});

test('handles failed and pending task states', () => {
  assert.equal(plugin.parseTaskResult({}, { body: { task_id: 'x', status: 'IN_PROGRESS' } }).status, 'in_progress');
  assert.equal(plugin.parseTaskResult({}, { body: { task_id: 'x', status: 'FAILURE' } }).status, 'failed');
});
