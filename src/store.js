const fs = require('node:fs');
const path = require('node:path');

// Tiny JSON-file store. Fine for a prototype; not meant to be clever.
class Store {
  constructor(file, seedFile) {
    this.file = file;
    if (!fs.existsSync(file)) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.copyFileSync(seedFile, file);
    }
    this.rows = JSON.parse(fs.readFileSync(file, 'utf8'));
  }

  all() {
    return this.rows;
  }

  nextId() {
    const max = this.rows.reduce((m, r) => Math.max(m, Number(String(r.id).slice(1)) || 0), 0);
    return 'R' + String(max + 1).padStart(4, '0');
  }

  add(row) {
    this.rows.push(row);
    this.save();
    return row;
  }

  save() {
    fs.writeFileSync(this.file, JSON.stringify(this.rows, null, 1) + '\n');
  }
}

module.exports = { Store };
