import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {PHONE_MAX,DESKTOP_MIN,isPhoneWidth} from '../dist/breakpoints.js';
import {wallScrollBounds} from '../dist/explore-direct-wall.js';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');

/** Collect source CSS (prefer src when present) that should stay on the 760/761 contract. */
function collectCssTexts(){
  const files=[
    'dist/layout.css',
    'dist/pointer.css',
    'dist/interactions.css',
    'dist/project-gallery.css',
    'dist/explore-scene.css',
    'src/contact/contact-layout.css',
    'src/services/experience.css',
    'src/about/reference.css',
    'src/hero/hero.css',
    'src/navigation/StaggeredMenu.css',
    'src/work/listing.css',
    'dist/work-reel.css',
  ];
  return files.map(rel=>({rel,text:readFileSync(join(root,rel),'utf8')}));
}

test('phone media queries use PHONE_MAX (760), not adjacent magic widths',()=>{
  const offenders=[];
  for(const {rel,text} of collectCssTexts()){
    for(const match of text.matchAll(/@media[^{]*max-width:\s*(\d+)px/g)){
      const width=Number(match[1]);
      // Allow a11y / legacy 640/1024 outside the phone contract; flag near-miss phone widths.
      if(width>=700&&width<=780&&width!==PHONE_MAX)offenders.push(`${rel}: max-width ${width}`);
    }
    for(const match of text.matchAll(/@media[^{]*min-width:\s*(\d+)px/g)){
      const width=Number(match[1]);
      if(width>=750&&width<=770&&width!==DESKTOP_MIN&&width!==PHONE_MAX){
        offenders.push(`${rel}: min-width ${width}`);
      }
    }
  }
  assert.deepEqual(offenders,[]);
});

test('Explore wall morph finishes earlier on phone than desktop',()=>{
  const phone=wallScrollBounds(true);
  const desktop=wallScrollBounds(false);
  assert.ok(phone.end<desktop.end);
  assert.ok(phone.start<desktop.start);
  assert.equal(isPhoneWidth(PHONE_MAX),true);
  assert.equal(isPhoneWidth(DESKTOP_MIN),false);
});

test('contact hover-swap is fine-pointer gated in source',()=>{
  const css=readFileSync(join(root,'src/contact/contact-layout.css'),'utf8');
  assert.match(css,/@media \(hover: hover\) and \(pointer: fine\)/);
  assert.match(css,/#contact \.contact-information-row:hover/);
  assert.match(css,/#contact \.contact-information-row:focus-within/);
});

test('AGENTS.md records Phase 0–2 mobile acceptance',()=>{
  const agents=readFileSync(join(root,'AGENTS.md'),'utf8');
  assert.match(agents,/Phase 0/);
  assert.match(agents,/≤760/);
  assert.match(agents,/≥761/);
  assert.match(agents,/断点 token|粗指针|回归/);
});
