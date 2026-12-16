const unitFilter = document.querySelector('#unitFilter');
const addUnit = document.querySelector('#addUnit');
const tbody = document.querySelector('#rows');
const count = document.querySelector('#count');

function cell(text) {
  const td = document.createElement('td');
  td.textContent = text ?? '';
  return td;
}

async function loadUnits() {
  const units = await (await fetch('/api/units')).json();
  for (const u of units) {
    unitFilter.add(new Option(u, u));
    addUnit.add(new Option(u, u));
  }
}

async function loadResponses() {
  const unit = unitFilter.value;
  const res = await fetch('/api/responses' + (unit ? `?unit=${encodeURIComponent(unit)}` : ''));
  const rows = await res.json();

  tbody.replaceChildren();
  for (const r of rows) {
    const tr = document.createElement('tr');
    tr.append(
      cell(r.id),
      cell(r.unit),
      cell(new Date(r.surveyDate).toLocaleDateString()),
      cell(r.q1), cell(r.q2), cell(r.q3), cell(r.q4), cell(r.q5),
    );
    tbody.append(tr);
  }
  count.textContent = `Showing ${rows.length} responses`;
}

document.querySelector('#addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    unit: addUnit.value,
    surveyDate: document.querySelector('#addDate').value,
  };
  for (const k of ['q1', 'q2', 'q3', 'q4', 'q5']) {
    const v = document.querySelector('#' + k).value;
    body[k] = v === '' ? null : Number(v);
  }
  await fetch('/api/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  e.target.reset();
  loadResponses();
});

unitFilter.addEventListener('change', loadResponses);

loadUnits().then(loadResponses);
