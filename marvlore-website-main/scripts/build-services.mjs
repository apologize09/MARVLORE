import {build} from 'esbuild';
import {copyFile} from 'node:fs/promises';

await build({
  entryPoints: ['src/services/experience.jsx'],
  outfile: 'dist/services/experience.js',
  bundle: true,
  format: 'esm',
  minify: true,
  target: ['chrome110', 'edge110', 'safari16.4'],
  jsx: 'automatic',
  define: {'process.env.NODE_ENV': '"production"'},
  legalComments: 'linked',
  loader: {'.css': 'empty'},
});
// Linked from index.html as a deferred section stylesheet (not JS-injected).
await copyFile('src/services/experience.css', 'dist/services/experience.css');
console.log('Built service scroll and interactive directory');
