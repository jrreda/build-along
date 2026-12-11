const http = require('node:http');

const PORT = process.env.PORT || 3000;
const notes = [
  { id: 1, text: 'first note' },
];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/notes') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(notes));
    return;
  }

  if (req.method === 'POST' && req.url === '/notes') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    const data = JSON.parse(body || '{}');
    const note = { id: notes.length + 1, text: data.text };
    notes.push(note);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(note));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'not found' }));
});

server.listen(PORT, () => {
  console.log(`listening on http://localhost:${PORT}`);
});
