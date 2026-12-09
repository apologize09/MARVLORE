import test from 'node:test';
import assert from 'node:assert/strict';
import {shouldShowEntry} from '../src/about/entry-visibility.js';
test('entry waits while the previous screen still occupies the viewport',()=>{
 assert.equal(shouldShowEntry({top:500,bottom:1800},900,false),false);
 assert.equal(shouldShowEntry({top:160,bottom:1400},900,false),false);
 assert.equal(shouldShowEntry({top:90,bottom:1330},900,false),true);
});
test('direct navigation starts entry and leaving allows a fresh entry',()=>{
 assert.equal(shouldShowEntry({top:0,bottom:1400},900,false),true);
 assert.equal(shouldShowEntry({top:-400,bottom:1000},900,true),true);
 assert.equal(shouldShowEntry({top:-1500,bottom:-100},900,true),false);
 assert.equal(shouldShowEntry({top:900,bottom:2300},900,true),false);
 assert.equal(shouldShowEntry({top:0,bottom:1400},900,false),true);
});
test('phone keeps entry sticky near the edges so remounts are rarer',()=>{
 assert.equal(shouldShowEntry({top:400,bottom:1200},900,false,true),true);
 assert.equal(shouldShowEntry({top:800,bottom:1700},900,true,true),true);
 assert.equal(shouldShowEntry({top:960,bottom:1860},900,true,true),false);
 assert.equal(shouldShowEntry({top:-950,bottom:-140},900,true,true),true);
 assert.equal(shouldShowEntry({top:-1100,bottom:-200},900,true,true),false);
});
