// Resets data/responses.json from the seed file.
const fs = require('node:fs');
const path = require('node:path');

const seed = path.join(__dirname, '..', 'data', 'seed', 'responses.seed.json');
const target = path.join(__dirname, '..', 'data', 'responses.json');
fs.copyFileSync(seed, target);
const count = JSON.parse(fs.readFileSync(target, 'utf8')).length;
console.log(`Seeded ${count} responses into data/responses.json`);
