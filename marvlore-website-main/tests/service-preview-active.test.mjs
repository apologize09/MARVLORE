import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveServiceActiveIndex,shouldClearAutoIndex} from '../src/services/preview-active.js';

test('manual hover and focus win over autoplay index',()=>{
 assert.equal(resolveServiceActiveIndex({hovered:2,focused:1,autoIndex:0,canAutoplay:true,pageVisible:true}),2);
 assert.equal(resolveServiceActiveIndex({hovered:null,focused:1,autoIndex:0,canAutoplay:true,pageVisible:true}),1);
});

test('autoplay keeps the current index while visible',()=>{
 assert.equal(resolveServiceActiveIndex({autoIndex:3,canAutoplay:true,pageVisible:true}),3);
 assert.equal(resolveServiceActiveIndex({autoIndex:null,canAutoplay:true,pageVisible:true}),null);
});

test('desktop clears preview when autoplay stops',()=>{
 assert.equal(resolveServiceActiveIndex({autoIndex:2,canAutoplay:false,pageVisible:true,freezeOffscreen:false}),null);
 assert.equal(shouldClearAutoIndex(false,false),true);
});

test('mobile freezes the last expanded index off-screen',()=>{
 assert.equal(resolveServiceActiveIndex({autoIndex:2,canAutoplay:false,pageVisible:true,freezeOffscreen:true}),2);
 assert.equal(resolveServiceActiveIndex({autoIndex:2,canAutoplay:false,pageVisible:false,freezeOffscreen:true}),2);
 assert.equal(shouldClearAutoIndex(false,true),false);
 assert.equal(shouldClearAutoIndex(true,true),false);
});
