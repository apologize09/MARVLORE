import {build} from 'esbuild';
import {copyFile, readFile, writeFile} from 'node:fs/promises';

// Bundle JS without injecting CSS; concatenate the linked stylesheets for orbit.css.
await build({
  entryPoints: ['src/hero/hero-entry.jsx'],
  outfile: 'dist/hero/orbit.js',
  bundle: true,
  format: 'esm',
  minify: true,
  target: ['chrome110', 'edge110', 'safari16.4'],
  jsx: 'automatic',
  define: {'process.env.NODE_ENV': '"production"'},
  legalComments: 'linked',
  loader: {'.css': 'empty'},
});

const parts = [
  'src/hero/hero.css',
  'src/hero/CircularCarousel.css',
  'src/hero/OrbitImages.css',
  'src/hero/SplitText.css',
];
const css = [];
for (const file of parts) {
  try {
    css.push(await readFile(file, 'utf8'));
  } catch {
    // Optional companion stylesheet.
  }
}
await writeFile('dist/hero/orbit.css', css.join('\n'));
await copyFile('src/vendor/react-bits/LICENSE.md', 'dist/hero/REACT-BITS-LICENSE.txt');
await copyFile('src/hero/images.js', 'dist/hero/images.js');
console.log('Built isolated React Bits hero → dist/hero/orbit.js + orbit.css');
