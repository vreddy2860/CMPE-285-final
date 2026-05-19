import db from './db.js';
import { SEED_ITEMS } from './seed-data.js';

const clearVotes = process.argv.includes('--clear-votes');

const insert = db.prepare(`
  INSERT OR REPLACE INTO items (id, label, species, description, image_url)
  VALUES (@id, @label, @species, @description, @image_url)
`);

const seedAll = db.transaction((items) => {
  for (const item of items) insert.run(item);
});

// Replace entire catalog so old pet-001… rows never linger beside new breed ids.
db.exec('DELETE FROM items');

if (clearVotes) {
  db.exec('DELETE FROM votes; DELETE FROM analytics_events;');
  console.log('Cleared votes and analytics.');
}

seedAll(SEED_ITEMS);
console.log(`Seeded ${SEED_ITEMS.length} distinct dog breeds (Dog CEO images).`);
