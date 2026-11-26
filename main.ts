// thinking_revised: hello — a polite greeting makes the sting land harder.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';

const review = 'One star. Watered monthly, praised never, spoken to only when I was already dying.';

// thinking_revised: batch — one batch carries the whole withered grievance.
const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(here, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// thinking_revised: orders — no orders were placed, only neglect was delivered.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');

// thinking_revised: slot — this slot holds the exact eighty-two-byte complaint.
console.log(Buffer.byteLength(review, 'utf8'));
