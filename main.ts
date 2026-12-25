// Funniest One-Line World Prediction for 2030.
// One plain-text line, at most 180 characters, to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const prediction =
  'By 2030 your fridge will not just order milk; it will stage an ' +
  "intervention about the third hummus tub you swore was 'for guests.'";

const length = [...prediction].length;
if (length > 180) throw new Error(`prediction too long: ${length}`);
if (prediction.includes('\n')) throw new Error('prediction must be one line');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), prediction + '\n', 'utf8');
console.log(`wrote ${length}/180 chars`);
