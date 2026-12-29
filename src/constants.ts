import path from 'path';
import url from 'url';

// `node -e`, `node -p` and stdin scripts define require and __filename as globals, so a typeof check alone
// sends the ESM build down the CJS branch there; only the CJS build has module-scoped bindings that differ from the globals.
const __dirname = path.dirname(typeof __filename !== 'undefined' && __filename !== global.__filename ? __filename : url.fileURLToPath(import.meta.url));

/** The cache shipped in the package, seeded by `npm run build:cache`. It is only read: refreshes are written to `~/.node-filename-to-dist-paths/cache/<format>/`. */
export const SEED_PATH = path.join(__dirname, '..', '..', 'data');
/** @deprecated Use SEED_PATH. */
export const CACHE_PATH = SEED_PATH;
export const DISTS_URL = 'https://nodejs.org/dist/index.json';
export const CACHE_FORMAT = 'v1';
export const CACHE_NAME = 'node-filename-to-dist-paths';
