import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const css=readFileSync(join(dirname(fileURLToPath(import.meta.url)),'../src/navigation/StaggeredMenu.css'),'utf8');

test('desktop menu header has no frosted blur; phone keeps it',()=>{
 assert.match(css,/\.marvlore-menu \.staggered-menu-header\{[\s\S]*?backdrop-filter:none;/);
 assert.match(css,/@media \(max-width: 760px\)[\s\S]*?\.marvlore-menu \.staggered-menu-header \{[\s\S]*?backdrop-filter:\s*blur\(10px\)/);
});
