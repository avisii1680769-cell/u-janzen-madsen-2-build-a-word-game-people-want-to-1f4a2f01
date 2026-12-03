// Letterfall's deterministic artifact entrypoint, authored for this build.
// Node 22 standard library only: package the offline game and real browser captures.
// Keep the house dossier library byte-for-byte identical to the kit.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const source = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
mkdirSync(destination, { recursive: true });
for (const directory of ['game', 'screenshots']) {
  cpSync(join(source, directory), join(destination, directory), { recursive: true });
}
// Sorted paths and file bytes only: no timestamp or random metadata is emitted.
writeFileSync(join(destination, 'dossier.json'), buildDossier(destination, caps));
