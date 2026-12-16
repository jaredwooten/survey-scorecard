const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createServer } = require('../server');

async function withServer(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scorecard-'));
  const server = createServer({ dataFile: path.join(dir, 'responses.json') });
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  try {
    await fn(base);
  } finally {
    await new Promise((r) => server.close(r));
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('GET /api/units returns the unit list', () =>
  withServer(async (base) => {
    const units = await (await fetch(`${base}/api/units`)).json();
    assert.ok(Array.isArray(units));
    assert.ok(units.includes('3 North'));
  }));

test('GET /api/responses returns response rows', () =>
  withServer(async (base) => {
    const rows = await (await fetch(`${base}/api/responses`)).json();
    assert.ok(rows.length > 0);
    assert.ok('surveyDate' in rows[0]);
  }));

test('GET /api/responses?unit= filters by unit', () =>
  withServer(async (base) => {
    const rows = await (await fetch(`${base}/api/responses?unit=3%20North`)).json();
    assert.ok(rows.length > 0);
    assert.ok(rows.every((r) => r.unit === '3 North'));
  }));

test('POST /api/responses creates a response', () =>
  withServer(async (base) => {
    const res = await fetch(`${base}/api/responses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unit: 'ICU', surveyDate: '2026-07-01', q1: 5, q2: 4, q3: null, q4: 3, q5: 5 }),
    });
    assert.strictEqual(res.status, 201);
    const row = await res.json();
    assert.strictEqual(row.unit, 'ICU');
    assert.match(row.id, /^R\d{4}$/);
  }));

test('POST /api/responses requires a unit', () =>
  withServer(async (base) => {
    const res = await fetch(`${base}/api/responses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q1: 5 }),
    });
    assert.strictEqual(res.status, 400);
  }));
