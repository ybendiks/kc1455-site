// Runs before every build. Stops the build with a plain-English message if a
// content file breaks a house rule, so the mistake shows up on the preview.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_MB = 5;
const problems = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p);
    else if (/\.(jpe?g|png|webp|gif|pdf)$/i.test(name) && s.size > MAX_MB * 1024 * 1024) {
      problems.push(`${p} is ${(s.size / 1048576).toFixed(1)} MB. Files must be under ${MAX_MB} MB. Shrink it or ask for help.`);
    }
    if (/\.(heic|heif)$/i.test(name)) problems.push(`${p} is a HEIC iPhone photo. Convert it to JPG first.`);
    if (/\s/.test(name) && !p.includes('gallery-inbox')) problems.push(`${p} has a space in its name. Use dashes instead, like fish-fry-2027.jpg.`);
  }
}
for (const dir of ['public', 'src/content', 'src/assets']) walk(dir);
if (problems.length) {
  console.error('\nContent check failed:\n- ' + problems.join('\n- ') + '\n');
  process.exit(1);
}
console.log('Content check passed.');
