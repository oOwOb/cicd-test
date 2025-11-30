const http = require('http');
const hostname = '0.0.0.0';
const port = 3000;
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, This is Assignment 2 CI/CD Test! ' + new Date() + '\n');
});
server.listen(port, hostname, () => {
  console.log('Server running...');
});
