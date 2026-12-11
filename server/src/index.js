import { createApp, ensureBilling } from './app.js';
import { seedIfEmpty } from './seed.js';
import { dbPath } from './db.js';

const PORT = Number(process.env.PORT) || 4000;

seedIfEmpty();
ensureBilling();

createApp().listen(PORT, () => {
  console.log(`PropTrack API ready on http://localhost:${PORT}  (database: ${dbPath})`);
});
