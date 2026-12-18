// Bulk IBAN checksum validator: reads /input/<id>.in, writes /output/<id>.out.
// One pass over the bytes; the running number is reduced mod 97 at every
// character, so no BigInt and no value past 2^53 is ever carried.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

for (const name of readdirSync(inDir)) {
  const lines = readFileSync(`${inDir}/${name}`, 'utf8').split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) out[i] = judge(lines[i]);
  writeFileSync(`${outDir}/${name.replace(/\.in$/, '.out')}`, out.join('\n') + '\n');
}

function judge(line: string): string {
  const cs: number[] = [];
  for (let i = 0; i < line.length; i++) {
    const c = line.charCodeAt(i);
    if (c === 32) continue; // spaces are removed wherever they sit
    cs.push(c >= 97 && c <= 122 ? c - 32 : c); // a-z upper-cased as they come
  }
  const n = cs.length;
  const c0 = n > 0 ? cs[0] : 0, c1 = n > 1 ? cs[1] : 0;
  if (n < 2 || c0 < 65 || c0 > 90 || c1 < 65 || c1 > 90) return 'XX INVALID';
  const cc = String.fromCharCode(c0, c1);
  if (n < 15 || n > 34) return cc + ' INVALID';
  if (cs[2] < 48 || cs[2] > 57 || cs[3] < 48 || cs[3] > 57) {
    return cc + ' INVALID'; // check digits must be digits
  }
  // /^[A-Z]{2}\d{2}[A-Z0-9]+$/ plus mod 97, in one rotated pass.
  let r = 0;
  for (let i = 0; i < n; i++) {
    const c = cs[(i + 4) % n];
    if (c >= 48 && c <= 57) r = (r * 10 + c - 48) % 97;
    else if (c >= 65 && c <= 90) r = (r * 100 + c - 55) % 97;
    else return cc + ' INVALID';
  }
  return cc + (r === 1 ? ' VALID' : ' INVALID');
}
