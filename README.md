# Survey Scorecard

A small internal app for browsing patient survey responses by hospital unit.

## Run it

Requires Node 20 or newer. There are no dependencies to install.

```bash
npm run seed    # load the sample data into data/responses.json
npm start       # then open http://localhost:3000
npm test        # run the tests
```

## Layout

| Path | What it is |
|---|---|
| `server.js` | HTTP server: static files + JSON API |
| `src/api.js` | Route handlers |
| `src/store.js` | JSON-file storage |
| `public/` | The browser UI (plain HTML/JS, no build step) |
| `data/seed/` | Sample data (`npm run seed` copies it to `data/responses.json`) |
| `docs/scorecard.xlsx` | The spreadsheet the quality team uses today |
| `test/` | Tests (`node --test`) |

## API

| Method | Path | Notes |
|---|---|---|
| GET | `/api/units` | List of unit names |
| GET | `/api/responses?unit=<name>` | Survey responses, optionally for one unit |
| POST | `/api/responses` | Add a response: `{ unit, surveyDate, q1..q5 }` |

Each response has five question scores (`q1`..`q5`) on a 1-5 scale. A skipped question is `null`.
