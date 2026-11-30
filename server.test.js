const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const server = require('./server');

test('Главная страница возвращает статус 200', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;

  const res = await new Promise((resolve) => {
    http.get(`http://localhost:${port}/`, resolve);
  });

  assert.strictEqual(res.statusCode, 200);
  server.close();
});