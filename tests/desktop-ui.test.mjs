// © ENG.YSWEF — 170477919+yswef@users.noreply.github.com
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('desktop host packages every file required by the HTML preview', async () => {
  const project = await read('src/YApex.UI/YApex.UI.csproj');
  const host = await read('src/YApex.UI/PreviewWindow.xaml.cs');
  const html = await read('src/ui/index.html');
  for (const name of ['index.html', 'style.css', 'app.mjs', 'data.mjs', 'icon.png']) {
    assert.ok(project.includes(`../ui/${name}`), `${name} must be included in the package`);
    assert.ok(host.includes(`/${name}`), `${name} must be served by the host`);
    assert.ok((await readFile(new URL(`../src/ui/${name}`, import.meta.url))).length > 0);
  }
  assert.match(project, /CopyToPublishDirectory="PreserveNewest"/);
  assert.match(html, /src="app\.mjs"/);
  assert.match(await read('src/ui/app.mjs'), /from '\.\/data\.mjs'/);
  assert.match(host, /\["\/app\.mjs"\] = "text\/javascript/);
});

test('account forms remain unavailable and the preview has no service bridge', async () => {
  const html = await read('src/ui/index.html');
  for (const id of ['username', 'password', 'request-name', 'request-email', 'request-password']) {
    assert.match(html, new RegExp(`<input id="${id}"[^>]*disabled`));
  }
  const host = await read('src/YApex.UI/PreviewWindow.xaml.cs');
  assert.match(host, /IsWebMessageEnabled = false/);
  assert.match(host, /connect-src 'none'/);
  assert.doesNotMatch(host, /PipeClient/);
});
