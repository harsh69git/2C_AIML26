const http = require('node:http');

function createHealthServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', service: '2c-aiml26' }));
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 4000;
  createHealthServer().listen(port, () => console.log(`Health server listening on ${port}`));
}

module.exports = { createHealthServer };
