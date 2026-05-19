/**
 * 110 distinct dog breeds
 * Bundled snapshot: server/data/friend-data.json
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '..', 'data', 'friend-data.json');

const raw = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

export const SEED_ITEMS = Object.values(raw.items)
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((item) => ({
    id: item.id,
    label: item.name,
    species: 'Dog',
    description: item.fun_fact
      ? `${item.description} · ${item.fun_fact}`
      : item.description,
    image_url: item.image_url,
  }));

if (SEED_ITEMS.length < 100) {
  throw new Error(`Expected at least 100 items, got ${SEED_ITEMS.length}`);
}

const ids = new Set(SEED_ITEMS.map((i) => i.id));
if (ids.size !== SEED_ITEMS.length) {
  throw new Error('Duplicate item ids in seed data');
}
