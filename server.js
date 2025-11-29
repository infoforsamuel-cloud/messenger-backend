const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.send('OK');
});

server.listen(PORT, () => {
  console.log('Backend läuft auf Port ' + PORT);
});
