const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { Store } = require('./src/store');
const api = require('./src/api');

const PUBLIC_DIR = path.join(__dirname, 'public');
const SEED_DIR = path.join(__dirname, 'data', 'seed');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
};

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      if (!data) return resolve(undefined);
      try {
        resolve(JSON.parse(data));
      } catch (e) {
        reject(e);
      }
    });
  });
}

function serveStatic(res, pathname) {
  const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

function createServer({ dataFile = path.join(__dirname, 'data', 'responses.json') } = {}) {
  const units = JSON.parse(fs.readFileSync(path.join(SEED_DIR, 'units.json'), 'utf8'));
  const store = new Store(dataFile, path.join(SEED_DIR, 'responses.seed.json'));

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const query = Object.fromEntries(url.searchParams);
    try {
      if (req.method === 'GET' && url.pathname === '/api/units') {
        const r = api.listUnits(units);
        return send(res, r.status, r.body);
      }
      if (req.method === 'GET' && url.pathname === '/api/responses') {
        const r = api.listResponses(store, query);
        return send(res, r.status, r.body);
      }
      if (req.method === 'POST' && url.pathname === '/api/responses') {
        let body;
        try {
          body = await readBody(req);
        } catch {
          return send(res, 400, { error: 'invalid JSON' });
        }
        const r = api.createResponse(store, body);
        return send(res, r.status, r.body);
      }
      if (req.method === 'GET' && !url.pathname.startsWith('/api/')) {
        return serveStatic(res, url.pathname);
      }
      send(res, 404, { error: 'not found' });
    } catch (err) {
      console.error(err);
      send(res, 500, { error: 'internal error' });
    }
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3001;
  createServer().listen(port, () => {
    console.log(`Survey Scorecard running at http://localhost:${port}`);
  });
}

module.exports = { createServer };
