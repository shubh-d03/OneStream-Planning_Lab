import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const types = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}));
const port = Number(process.argv[2] ?? 8000);
const host = '127.0.0.1';
<<<<<<< HEAD
const allowed = /^(?:index\.html|sw\.js|(?:styles|src|content|assets|resources|guides)\/[a-z0-9][a-z0-9./_-]*)$/i;
=======
const allowed = /^(?:index\.html|sw\.js|(?:styles|src|content|assets|resources)\/[a-z0-9][a-z0-9./_-]*)$/i;
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Provide a port from 1 to 65535.');

function reply(response, code, text) {
  response.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end(text);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    reply(response, 405, 'Method not allowed');
    return;
  }
  let path;
  try { path = decodeURIComponent(new URL(request.url, 'http://' + host).pathname).slice(1) || 'index.html'; }
  catch { reply(response, 400, 'Malformed path'); return; }
  const target = resolve(root, path);
  const type = types.get(extname(target));
  if (!allowed.test(path) || !target.startsWith(root + sep) || !type) {
    reply(response, 404, 'Not found');
    return;
  }
  let information;
  try { information = await stat(target); }
  catch { reply(response, 404, 'Not found'); return; }
  if (!information.isFile()) {
    reply(response, 404, 'Not found');
    return;
  }
  response.writeHead(200, {
    'Content-Type': type,
    'Content-Length': information.size,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });
  if (request.method === 'HEAD') response.end();
  else {
    const stream = createReadStream(target);
    stream.on('error', () => response.destroy());
    stream.pipe(response);
  }
});
<<<<<<< HEAD
server.on('error', error => {
  const message = error.code === 'EADDRINUSE'
    ? 'Port ' + port + ' is already in use. Close the other server or run node scripts/serve.mjs 8080.'
    : 'Unable to start the lab server: ' + error.message;
  console.error(message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log('Open the lab at http://' + host + ':' + port + '/'));
=======
server.listen(port, host, () => console.log('Local lab: http://' + host + ':' + port + '/'));
>>>>>>> e42f550808930411bdb66a4df7dfdffab11c5398
