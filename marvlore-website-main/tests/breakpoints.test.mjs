import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {
  PHONE_MAX,
  COMPACT_MAX,
  DESKTOP_MIN,
  PHONE_MQ,
  COMPACT_MQ,
  DESKTOP_MQ,
  FINE_POINTER_MQ,
  isPhoneWidth,
  isCompactWidth,
  matchPhone,
  matchCompact,
  matchDesktop,
  matchFinePointer,
  phoneMediaQuery,
} from '../dist/breakpoints.js';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');

test('breakpoint tokens stay contiguous',()=>{
  assert.equal(PHONE_MAX,760);
  assert.equal(COMPACT_MAX,520);
  assert.equal(DESKTOP_MIN,761);
  assert.equal(DESKTOP_MIN,PHONE_MAX+1);
  assert.equal(PHONE_MQ,`(max-width: ${PHONE_MAX}px)`);
  assert.equal(COMPACT_MQ,`(max-width: ${COMPACT_MAX}px)`);
  assert.equal(DESKTOP_MQ,`(min-width: ${DESKTOP_MIN}px)`);
  assert.equal(FINE_POINTER_MQ,'(hover: hover) and (pointer: fine)');
});

test('width helpers classify phone / compact / desktop edges',()=>{
  assert.equal(isPhoneWidth(760),true);
  assert.equal(isPhoneWidth(761),false);
  assert.equal(isCompactWidth(520),true);
  assert.equal(isCompactWidth(521),false);
});

test('match helpers honor injected MediaQueryList',()=>{
  const mq=query=>({matches:query.includes('760')||query.includes('fine'),media:query});
  assert.equal(matchPhone(mq),true);
  assert.equal(matchCompact(mq),false);
  assert.equal(matchDesktop(mq),false);
  assert.equal(matchFinePointer(mq),true);
  const phone=phoneMediaQuery(mq);
  assert.equal(phone.matches,true);
});

test('layout.css documents the same breakpoint literals',()=>{
  const css=readFileSync(join(root,'dist/layout.css'),'utf8');
  assert.match(css,/--bp-phone:\s*760px/);
  assert.match(css,/--bp-compact:\s*520px/);
  assert.match(css,/--bp-desktop:\s*761px/);
  assert.match(css,/--hit-min:\s*44px/);
  assert.match(css,/@media \(max-width:\s*760px\)/);
  assert.match(css,/@media \(max-width:\s*520px\)/);
});

test('pointer.css gates sticky hover behind fine pointer',()=>{
  const css=readFileSync(join(root,'dist/pointer.css'),'utf8');
  assert.match(css,/@media \(hover: hover\) and \(pointer: fine\)/);
  assert.match(css,/@media \(pointer: coarse\)/);
  assert.match(css,/min-height:\s*var\(--hit-min/);
});

test('index.html loads pointer.css after interactions.css',()=>{
  const html=readFileSync(join(root,'dist/index.html'),'utf8');
  const interactions=html.indexOf('interactions.css');
  const pointer=html.indexOf('pointer.css');
  assert.ok(interactions>0);
  assert.ok(pointer>interactions);
});
