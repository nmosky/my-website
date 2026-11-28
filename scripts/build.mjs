import { cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
mkdirSync(output, { recursive: true });
for (const file of ['index.html', 'styles.css', 'site.js', 'assets', 'CNAME', '.nojekyll']) {
  cpSync(new URL(file, root), new URL(file, output), { recursive: true });
}
console.log('Built static website in ' + fileURLToPath(output));
