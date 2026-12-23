// Lantern Kart GP v2 — hand-in program for the make.fun kart racer bounty.
// v2 polish: unclipped HUD/signs, label de-overlap, confetti behind results.
// Node 22, standard library only. Copies this repository's game/ and
// screenshots/ folders into the output directory (/output in the grader,
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there using the
// vendored make.fun library, exactly as the kit requires.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: at most 4 screenshots of 256 KiB each, a game tree of
// at most 993 entries / 48 MiB, paths up to 1000 bytes, and a dossier source
// text capped at 160 KiB. Passing them here means a local run refuses the
// same entries the grader would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

function handIn(): number {
  if (!existsSync(join(repoRoot, 'game', 'index.html'))) {
    console.error('Lantern Kart GP: game/index.html is missing — nothing to hand in');
    return 1;
  }
  mkdirSync(outputDir, { recursive: true });
  copyTree('game');
  copyTree('screenshots');
  try {
    const dossier = buildDossier(outputDir, caps);
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    const shots = readdirSync(join(outputDir, 'screenshots')).length;
    console.log(`Lantern Kart GP: dossier.json written (${dossier.length} bytes, ${shots} screenshots) to ${outputDir}`);
    return 0;
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`Lantern Kart GP: entry refused: ${err.message}`);
      return 1;
    }
    throw err;
  }
}

process.exitCode = handIn();
