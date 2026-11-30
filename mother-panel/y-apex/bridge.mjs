// © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
// This is a proposed integration interface; the mother panel must supply the bridge.
export const APP_ID = 7;
const allowed = new Map([
  ['auth/login', ['POST']], ['auth/session', ['GET']], ['auth/logout', ['POST']],
  ['status', ['GET']], ['control', ['GET']]
]);
const ops = new Set(['overview', 'users', 'devices', 'releases', 'licenses', 'settings', 'requirements']);
export function bridgeAvailable(bridge) { return !!bridge && typeof bridge.request === 'function'; }
export async function request(bridge, path, options = {}) {
  const method = options.method || 'GET';
  if (!allowed.get(path)?.includes(method)) throw new Error('Unsupported operation');
  if (path === 'control' && !ops.has(options.op)) throw new Error('Unsupported control operation');
  if (!bridgeAvailable(bridge)) throw new Error('Bridge unavailable');
  // The host supplies authentication, CSRF protection, logging and app scoping server-side.
  return bridge.request({ app_id: APP_ID, path, method, ...(options.op ? { op: options.op } : {}), ...(options.body ? { body: options.body } : {}) });
}
export function isAdminSession(session) {
  return session?.authenticated === true && session?.app_id === APP_ID && (session?.is_admin === true || session?.is_admin === 1);
}
// © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
