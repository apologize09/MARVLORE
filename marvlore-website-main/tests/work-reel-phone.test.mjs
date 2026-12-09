import test from 'node:test';
import assert from 'node:assert/strict';
import {phoneReelLimit,phoneReelMetrics,phoneReelClosedWidth,phoneReelOpenNeighbors,phoneReelSubtitle} from '../dist/work-reel-phone.js';

test('phone accordion shows fewer strips than desktop',()=>{
 assert.equal(phoneReelLimit(0,8),0);
 assert.equal(phoneReelLimit(8,8),4);
 assert.equal(phoneReelLimit(3,8),3);
});

test('phone strips share the stage width instead of staying tiny',()=>{
 const {gap,bar}=phoneReelMetrics(390,4,12);
 assert.ok(gap<=8);
 assert.ok(bar>=80);
 assert.ok(bar*4+gap*3<=390+1);
 const closed=phoneReelClosedWidth(390,bar);
 assert.ok(closed>=28);
 assert.ok(closed<bar);
});

test('phone open state keeps side peeks around the expanded strip',()=>{
 assert.deepEqual(phoneReelOpenNeighbors([10,20,30,40,50],30),[20,30,40]);
 assert.deepEqual(phoneReelOpenNeighbors([10,20,30],10),[30,10,20]);
 assert.deepEqual(phoneReelOpenNeighbors([7],7),[7]);
});

test('phone subtitle explains tap accordion instead of hover',()=>{
 assert.match(phoneReelSubtitle(),/点按|展开/);
 assert.doesNotMatch(phoneReelSubtitle(),/移过/);
});
