// makefun-x-reposts-02 entrypoint (Node 22, standard library only).
// The entry is the list of X posts in POSTS.json; the gate reads that file from /output.
// This program copies POSTS.json from the repository to the output directory and prints nothing.
// It uses no network, no clock and no file outside the repository.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyPosts(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  copyFileSync(join(from, 'POSTS.json'), join(to, 'POSTS.json'));
}

try {
  copyPosts(botDir, outputDir);
} catch (error) {
  console.error(`POSTS.json could not be copied from ${botDir} to ${outputDir}: ${(error as Error).message}`);
  process.exit(1);
}
