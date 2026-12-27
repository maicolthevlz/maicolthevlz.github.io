// GitHub Pages: 404.html is the prerendered "not found" page, and .nojekyll
// keeps files whose names start with an underscore.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = join('dist', 'portafolio', 'browser');
const notFound = join(out, 'no-encontrado', 'index.html');
if (!existsSync(notFound)) {
  console.error('postbuild: missing', notFound);
  process.exit(1);
}
copyFileSync(notFound, join(out, '404.html'));
writeFileSync(join(out, '.nojekyll'), '');
console.log('postbuild: 404.html and .nojekyll written');
