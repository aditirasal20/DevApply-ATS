import test from 'node:test';
import assert from 'node:assert/strict';
import { AIUnavailableError } from '../utils/aiRetry.js';

// Provider responses are mocked: these tests never contact Gemini.
process.env.GEMINI_API_KEY = 'test-only-key';
const { generateAIResponse, analyzeResumeWithAI } = await import('../services/ai.service.js');

test('shared generation retries provider calls and returns the successful text', async (t) => {
  let calls = 0;
  t.mock.method(globalThis, 'setTimeout', (callback) => { queueMicrotask(callback); return 0; });
  t.mock.method(globalThis, 'fetch', async () => {
    calls += 1;
    if (calls < 3) return new Response(JSON.stringify({ error: { message: 'Busy' } }), { status: 503 });
    return new Response(JSON.stringify({ candidates: [{ content: { role: 'model', parts: [{ text: 'Generated letter' }] }, finishReason: 'STOP' }] }), { status: 200 });
  });
  assert.equal(await generateAIResponse('Test prompt'), 'Generated letter');
  assert.equal(calls, 3);
});

test('resume exhaustion rejects instead of returning a chargeable fallback result', async (t) => {
  let calls = 0;
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'setTimeout', (callback) => { queueMicrotask(callback); return 0; });
  t.mock.method(globalThis, 'fetch', async () => {
    calls += 1;
    return new Response(JSON.stringify({ error: { message: 'Busy' } }), { status: 503 });
  });
  await assert.rejects(analyzeResumeWithAI('Test resume'), AIUnavailableError);
  assert.equal(calls, 3);
});
