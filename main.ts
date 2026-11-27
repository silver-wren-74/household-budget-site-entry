// main.ts — HearthLedger's hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS and
// ES modules a browser opens with no build step and no network. This program's one
// job is to hand that site in — it copies app/ and screenshots/ into the output
// directory and writes dossier.json there with the kit's vendored library
// (vendor/makefun-frontend.ts, kept byte for byte as the kit ships it, because the
// scorer rebuilds the dossier with its own copy and compares the two).
//
// Run it the way the grader does, or locally with an output directory of your own:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own limits, passed to the dossier builder so an entry that would
// be refused is refused here first, with the same words: at most 4 screenshots of
// 256 KiB each, at most 993 files and 16 MiB under app/, dossier text capped at
// 160 KiB.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(repoDir, 'screenshots');
if (existsSync(shotsDir)) {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_CAPS));
