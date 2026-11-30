// © ENG.YSWEF — 170477919+yswef@users.noreply.github.com
export const connections = [
  { app: 'المتصفح', initial: 'B', domain: 'example.com', address: '93.184.216.34:443', protocol: 'TCP', result: 'allowed', time: 'الآن', usage: 42 },
  { app: 'البريد', initial: 'M', domain: 'mail.example.org', address: '192.0.2.12:443', protocol: 'TCP', result: 'allowed', time: 'قبل دقيقة', usage: 18 },
  { app: 'تطبيق تجريبي', initial: 'A', domain: 'telemetry.example.net', address: '198.51.100.25:443', protocol: 'TCP', result: 'blocked', time: 'قبل دقيقتين', usage: 9 },
  { app: 'خدمة النظام', initial: 'S', domain: 'dns.example.org', address: '203.0.113.53:53', protocol: 'UDP', result: 'allowed', time: 'قبل ٣ دقائق', usage: 4 }
];
export function filterConnections(rows, query, result, protocol) {
  const term = query.trim().toLocaleLowerCase();
  return rows.filter(row => (!term || [row.app, row.domain, row.address, row.protocol].some(value => value.toLocaleLowerCase().includes(term))) && (result === 'all' || row.result === result) && (protocol === 'all' || row.protocol === protocol));
}
