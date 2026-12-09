import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');

test('safe ScrollTrigger refresh defers while scrolling and forces auto behavior',()=>{
 const source=readFileSync(join(root,'src/about/safe-scroll-trigger.js'),'utf8');
 assert.match(source,/ignoreMobileResize:\s*true/);
 assert.match(source,/scrollBehavior\s*=\s*['"]auto['"]/);
 assert.match(source,/behavior:\s*['"]instant['"]/);
 assert.match(source,/pending/);
});

test('BrandCopy and work text reveal use the safe refresh helper',()=>{
 const brand=readFileSync(join(root,'src/about/BrandCopy.jsx'),'utf8');
 const reveal=readFileSync(join(root,'src/work/text-reveal.js'),'utf8');
 assert.match(brand,/safeScrollTriggerRefresh/);
 assert.doesNotMatch(brand,/ScrollTrigger\.refresh\(/);
 assert.match(reveal,/safeScrollTriggerRefresh/);
 assert.doesNotMatch(reveal,/ScrollTrigger\.refresh\(/);
});

test('work navigation keeps chips in the toolbar without document scrollIntoView',()=>{
 const source=readFileSync(join(root,'src/work-navigation.js'),'utf8')
  .replace(/\/\/.*$/gm,'')
  .replace(/\/\*[\s\S]*?\*\//g,'');
 assert.match(source,/toolbar\.scrollTo/);
 assert.doesNotMatch(source,/\.scrollIntoView\s*\(/);
});
