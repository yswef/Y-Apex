// © ENG.YSWEF — 170477919+yswef@users.noreply.github.com
import test from 'node:test';
import assert from 'node:assert/strict';
import {connections, filterConnections} from '../src/ui/data.mjs';
test('filters by app or domain without case sensitivity',()=>{
  assert.equal(filterConnections(connections,' EXAMPLE.COM ','all','all').length,1);
  assert.equal(filterConnections(connections,'المتصفح','all','all')[0].app,'المتصفح');
});
test('combines status and protocol filters',()=>{
  assert.equal(filterConnections(connections,'','allowed','UDP').length,1);
  assert.equal(filterConnections(connections,'','blocked','UDP').length,0);
  assert.equal(filterConnections(connections,'missing','all','all').length,0);
});
