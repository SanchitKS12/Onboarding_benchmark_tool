# Onboarding Benchmark

Compare the onboarding of two competing apps. Pick a category, describe each app's first-run experience, and get a scored comparison with a radar chart, a verdict and quick wins.

## Run it
```
npm install
cp .env.example .env
npm run dev
```

## Two data backends
The UI only talks to `src/services/dataService.js`, which delegates to one adapter.

| Phase | `VITE_DATA_BACKEND` | Adapter | Storage |
|---|---|---|---|
| 1 | `local` | `localAdapter.js` | `src/data/*.json` + browser localStorage |
| 2 | `supabase` | `supabaseAdapter.js` | Postgres via Supabase |

### Switching to Supabase
1. Create a Supabase project and run `db/schema.sql` in the SQL editor.
2. Run `npm run seed:sql`, then run the generated `db/seed.sql`.
3. Put the project URL and anon key in `.env` and set `VITE_DATA_BACKEND=supabase`.

## Structure
- `src/pages` the four wizard steps plus History
- `src/components` reusable UI pieces
- `src/logic` scoring, verdict and quick-win rules (pure functions)
- `src/data` question sets and scoring tips, which become DB seed data
- `db` schema and seed generator
- `design` wireframes, user flow and design system for the case study
