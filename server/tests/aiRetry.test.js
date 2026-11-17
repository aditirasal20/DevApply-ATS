import test from 'node:test';
import assert from 'node:assert/strict';
import { AIUnavailableError, withAIRetry, sendAIUnavailable } from '../utils/aiRetry.js';

test('returns success without waiting or retrying', async () => {
  let calls = 0;
  const result = await withAIRetry(async () => { calls += 1; return 'result'; }, {
    sleep: () => assert.fail('Unexpected delay'),
  });
  assert.equal(result, 'result');
  assert.equal(calls, 1);
});

test('recovers after temporary failures with increasing delays', async () => {
  let calls = 0;
  const delays = [];
  const result = await withAIRetry(async () => {
    calls += 1;
    if (calls < 3) throw Object.assign(new Error('Busy'), { status: 503 });
    return 'generated';
  }, { sleep: async (ms) => delays.push(ms), random: () => 0.5 });
  assert.equal(result, 'generated');
  assert.equal(calls, 3);
  assert.deepEqual(delays, [1125, 2125]);
});

for (const status of [500, 502, 503, 504]) {
  test(`stops after three attempts for provider ${status}`, async () => {
    let calls = 0;
    const cause = Object.assign(new Error('Provider failure'), { status });
    await assert.rejects(withAIRetry(async () => { calls += 1; throw cause; }, {
      sleep: async () => {},
    }), error => error instanceof AIUnavailableError && error.cause === cause);
    assert.equal(calls, 3);
  });
}

for (const status of [400, 401, 403, 404, 429, undefined]) {
  test(`does not retry non-transient error ${status}`, async () => {
    let calls = 0;
    const error = Object.assign(new Error('Request failed'), { status });
    await assert.rejects(withAIRetry(async () => { calls += 1; throw error; }, {
      sleep: () => assert.fail('Unexpected retry'),
    }), caught => caught === error);
    assert.equal(calls, 1);
  });
}

test('responds with safe 503 JSON and Retry-After', () => {
  const res = {
    set(key, value) { this.header = [key, value]; return this; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
  assert.equal(sendAIUnavailable(res, new AIUnavailableError(new Error('private details'))), true);
  assert.equal(res.statusCode, 503);
  assert.deepEqual(res.header, ['Retry-After', '15']);
  assert.deepEqual(res.body, {
    success: false,
    code: 'AI_TEMPORARILY_UNAVAILABLE',
    message: 'AI service is busy. Please try again shortly.',
  });
});

test('leaves unrelated controller errors to existing handlers', () => {
  assert.equal(sendAIUnavailable({}, new Error('Database failure')), false);
});
