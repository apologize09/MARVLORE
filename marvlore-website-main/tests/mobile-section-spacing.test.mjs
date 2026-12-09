import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const read=(rel)=>readFileSync(join(root,rel),'utf8');

test('phone Services / About / Work / Awards / Contact tighten inter-section padding',()=>{
 const services=read('src/services/experience.css');
 const about=read('src/about/reference.css');
 const work=read('dist/work-reel.css');
 const awards=read('dist/award-effects.css');
 const contact=read('src/contact/contact-layout.css');
 const layout=read('dist/layout.css');

 assert.match(services,/padding:\s*clamp\(44px,\s*5\.5svh,\s*64px\)/);
 assert.match(services,/\/\* Content-sized:[^*]+\*\/\s*min-height:\s*0;/);
 assert.match(about,/padding:\s*clamp\(36px,\s*5svh,\s*56px\)\s*0\s*0/);
 assert.match(about,/--reference-ring-top:\s*calc\(var\(--reference-intro-block\)/);
 assert.match(about,/\.reference-viewport\s*\{[\s\S]*?height:\s*calc\(var\(--reference-ring-top\)/);
 assert.match(about,/\.reference-tail\s*\{[\s\S]*?height:\s*8px/);
 assert.match(work,/#work\.work-reel\s*\{[\s\S]*?min-height:\s*0;[\s\S]*?padding:clamp\(20px,3svh,32px\)/);
 assert.match(awards,/@media\(max-width:760px\)[\s\S]*?margin-top:\s*-72px/);
 assert.match(awards,/@media\(max-width:760px\)[\s\S]*?padding-top:clamp\(64px,8svh,80px\)/);
 assert.match(contact,/#contact\.contact-colophon\s*\{[\s\S]*?padding:\s*clamp\(56px,\s*7svh,\s*80px\)/);
 assert.match(layout,/--screen-padding:\s*36px/);
});
