const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const files = new Set([
  'track.html', 'tracking-details.html', 'admin.html', 'admin2.html',
  'support-chat.js', 'chat-attachments.js', 'shipment-editor.js'
]);

function createServer() {
  return http.createServer((req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end();
    }
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400); return res.end(); }
    if (pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      return res.end(req.method === 'HEAD' ? undefined : JSON.stringify({ status: 'ok' }));
    }
    let file = pathname === '/' ? 'track.html' : pathname.slice(1);
    if (['track', 'tracking-details', 'admin', 'admin2'].includes(file)) file += '.html';
    if (!files.has(file)) { res.writeHead(404); return res.end('Not found'); }
    fs.readFile(path.join(__dirname, file), (error, data) => {
      if (error) { res.writeHead(500); return res.end('Unable to load page'); }
      res.writeHead(200, {
        'Content-Type': file.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/javascript; charset=utf-8',
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
}

if (require.main === module) {
  createServer().listen(Number(process.env.PORT) || 3000, '0.0.0.0', () => console.log('QUIN-TRACK frontend ready'));
}
module.exports = { createServer };
