// © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
import test from 'node:test';
import assert from 'node:assert/strict';
import { APP_ID, bridgeAvailable, isAdminSession, request } from './bridge.mjs';

test('requires a valid app-scoped admin session', () => {
  assert.equal(isAdminSession({authenticated:true, app_id:APP_ID, is_admin:1}), true);
  for (const s of [null, {authenticated:true,app_id:8,is_admin:1}, {authenticated:true,app_id:7,is_admin:0}, {authenticated:false,app_id:7,is_admin:1}, {authenticated:true,app_id:7,is_admin:'1'}]) assert.equal(isAdminSession(s), false);
});
test('requires a bridge and restricts operations to reads and authentication', async () => {
  assert.equal(bridgeAvailable(null), false);
  await assert.rejects(request(null, 'status'));
  const calls=[]; const bridge={request: async call=>{calls.push(call); return {};}};
  await request(bridge,'control',{op:'users'});
  assert.deepEqual(calls,[{app_id:7,path:'control',method:'GET',op:'users'}]);
  await assert.rejects(request(bridge,'control',{method:'POST',op:'users'}));
  await assert.rejects(request(bridge,'control',{op:'github_token'}));
  await assert.rejects(request(bridge,'sync',{method:'POST'}));
  assert.equal(calls.length,1);
});
// © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
