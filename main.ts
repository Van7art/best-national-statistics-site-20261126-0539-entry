// Statistika — the hand-in program (Node 22, standard library only).
//
// It assembles the entry's /output directory: a copy of the site in app/,
// a copy of the screenshots, and dossier.json — the summary the judge
// reads — built from those files with the kit's vendored library.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output, e.g. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
// The site itself is plain static files; this program only copies them
// and writes the dossier, so the hand-in is byte-for-byte reproducible.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree(join(root, 'app'), join(outDir, 'app'));
copyTree(join(root, 'screenshots'), join(outDir, 'screenshots'));

// The gate's own caps, as the scorer reads them: at most 4 screenshots,
// 256 KiB each; app/ at most 993 entries and 16 MiB; the dossier text
// capped at 160 KiB. buildDossier refuses anything over those limits,
// so a bad hand-in fails here instead of silently at the gate.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`hand-in written to ${outDir}`);
