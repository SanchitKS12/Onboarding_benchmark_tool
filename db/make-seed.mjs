// Builds db/seed.sql from src/data/*.json so the JSON stays the single source of truth.
import { readFileSync, writeFileSync } from 'node:fs'
const read = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'))
const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`)
const out = []
read('categories.json').forEach((c, i) => out.push(`insert into categories values (${q(c.id)}, ${q(c.label)}, ${q(c.blurb)}, ${i});`))
read('scoringRules.json').dimensions.forEach((d, i) => out.push(`insert into scoring_rules values (${q(d.id)}, ${q(d.label)}, ${q(d.tip)}, ${i});`))
Object.entries(read('questions.json')).forEach(([cat, list]) => list.forEach((x, i) =>
  out.push(`insert into questions values (${q(x.id)}, ${q(cat)}, ${q(x.dimension)}, ${q(x.label)}, ${q(x.type)}, ${q(x.goodWhen)}, ${!!x.invert}, ${i});`)))
Object.entries(read('apps.json')).forEach(([cat, list]) => list.forEach((n) =>
  out.push(`insert into apps (category_id, name) values (${q(cat)}, ${q(n)});`)))
writeFileSync(new URL('./seed.sql', import.meta.url), out.join('\n') + '\n')
console.log(`Wrote ${out.length} statements to db/seed.sql`)
