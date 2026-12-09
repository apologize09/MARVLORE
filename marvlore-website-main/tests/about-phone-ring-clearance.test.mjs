import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const css=readFileSync(join(dirname(fileURLToPath(import.meta.url)),'../src/about/reference.css'),'utf8');

test('phone About ring top clears intro via size-based offset',()=>{
 assert.match(css,/--reference-ring-top:\s*calc\(var\(--reference-intro-block\)\s*\+\s*\(var\(--reference-size\)\s*\*\s*\.74\)/);
 assert.match(css,/--reference-size:\s*min\(78vw,\s*40svh,\s*280px\)/);
 assert.match(css,/@media \(max-width: 760px\) and \(max-height: 720px\)/);
 assert.match(css,/@media \(max-width: 760px\) and \(max-height: 640px\)/);
});

test('phone About copy stacks above ring cards',()=>{
 assert.match(css,/\.reference-copy\s*\{[\s\S]*?z-index:\s*50/);
 assert.match(css,/\.reference-ring\s*\{[\s\S]*?z-index:\s*1/);
 assert.match(css,/\.reference-ring\s*\{[\s\S]*?isolation:\s*isolate/);
});

test('phone About opens ring heart with smaller tiles',()=>{
 const data=readFileSync(join(dirname(fileURLToPath(import.meta.url)),'../src/about/reference-data.js'),'utf8');
 assert.match(data,/phoneCardSize\s*=\s*16/);
 assert.match(data,/phoneTopY\s*=\s*\[4,\s*-6,\s*-14,\s*-6,\s*4\]/);
 assert.match(data,/phoneBottomY\s*=\s*\[80,\s*90,\s*98,\s*90,\s*80\]/);
 assert.match(data,/withPhoneGeometry/);
});
