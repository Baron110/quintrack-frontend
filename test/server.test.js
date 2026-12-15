const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../server');

test('Railway server serves tracking, admin, and scripts without exposing source or secrets', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    for (const route of ['/', '/track.html?t=QT-TEST', '/tracking-details.html?t=QT-TEST', '/admin.html?panel=2', '/admin2', '/support-chat.js', '/chat-attachments.js', '/shipment-editor.js']) {
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      assert((await response.text()).length > 0);
    }
    assert.deepEqual(await (await fetch(base + '/health')).json(), { status: 'ok' });
    assert.equal((await fetch(base, { method: 'HEAD' })).status, 200);
    assert.equal((await fetch(base, { method: 'POST' })).status, 405);
    for (const route of ['/.git/config', '/.env', '/server.js', '/package.json', '/test/ui.test.js', '/%2e%2e%2fserver.js', '/missing']) {
      assert.equal((await fetch(base + route)).status, 404, route);
    }
  } finally { await new Promise(resolve => server.close(resolve)); }
});
