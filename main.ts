import { mkdirSync, writeFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const excuse = 'I have successfully deleted the production database, which technically reduces our cloud storage costs by one hundred percent.\n';

const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = (rawOutDir && rawOutDir.trim() !== '') ? rawOutDir : '/output';

mkdirSync(outDir, { recursive: true });

const filePath = join(outDir, 'entry.txt');

writeFileSync(filePath, excuse, 'utf8');

const content = readFileSync(filePath, 'utf8');

if (content !== excuse) {
    throw new Error('Verification failed: file content does not match the expected excuse.');
}

const stats = statSync(filePath);
const byteCount = stats.size;

console.log(`Wrote ${filePath} (${byteCount} bytes)`);
