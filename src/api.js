// Route handlers. Each returns { status, body }.

function badRequest(message) {
  return { status: 400, body: { error: message } };
}

function listUnits(units) {
  return { status: 200, body: units };
}

function listResponses(store, query) {
  let rows = store.all();

  if (query.unit) {
    rows = rows.filter((r) => r.unit.includes(query.unit));
  }

  const limit = Number(query.limit) || 50;
  return { status: 200, body: rows.slice(0, limit) };
}

function createResponse(store, input) {
  if (!input || typeof input !== 'object') return badRequest('JSON body required');
  if (!input.unit) return badRequest('unit is required');

  const today = new Date().toISOString().slice(0, 10);
  const row = {
    id: store.nextId(),
    unit: input.unit,
    surveyDate: input.surveyDate || today,
    q1: input.q1 ?? null,
    q2: input.q2 ?? null,
    q3: input.q3 ?? null,
    q4: input.q4 ?? null,
    q5: input.q5 ?? null,
  };
  store.add(row);
  return { status: 201, body: row };
}

module.exports = { listUnits, listResponses, createResponse };
