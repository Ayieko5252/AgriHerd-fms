/**
 * Local Postgres for development WITHOUT Docker.
 * Uses `embedded-postgres`, which downloads a real Postgres binary and runs it as a
 * child process. Keeps running until you Ctrl-C. Data persists in apps/api/.pgdata.
 *
 *   node scripts/dev-db.mjs
 *
 * Connect with: postgresql://agriherd:agriherd@localhost:5432/agriherd?schema=public
 */
import EmbeddedPostgres from 'embedded-postgres';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '..', '.pgdata');

const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: 'agriherd',
  password: 'agriherd',
  port: 5432,
  persistent: true,
});

async function main() {
  const alreadyInitialised = existsSync(join(dataDir, 'PG_VERSION'));
  if (!alreadyInitialised) {
    console.log('[db] initialising cluster (first run, downloads binary if needed)…');
    await pg.initialise();
  }

  console.log('[db] starting postgres on :5432 …');
  await pg.start();

  // Ensure the app database exists (ignore "already exists").
  try {
    await pg.createDatabase('agriherd');
    console.log('[db] created database "agriherd"');
  } catch (e) {
    if (!String(e?.message ?? e).match(/already exists/i)) throw e;
    console.log('[db] database "agriherd" already present');
  }

  console.log('[db] READY → postgresql://agriherd:agriherd@localhost:5432/agriherd');
  console.log('[db] leave this running; Ctrl-C to stop.');

  const shutdown = async () => {
    console.log('\n[db] stopping…');
    try {
      await pg.stop();
    } finally {
      process.exit(0);
    }
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('[db] fatal:', err);
  process.exit(1);
});
