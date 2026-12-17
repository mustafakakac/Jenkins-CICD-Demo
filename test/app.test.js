const test = require("node:test");
const assert = require("node:assert/strict");
const { server, APP_INFO } = require("../app");

test("GET / ve GET /health dogru yanit doner, bilinmeyen adres 404 doner", async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;

  try {
    const homeRes = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(homeRes.status, 200);
    const homeBody = await homeRes.json();
    assert.equal(homeBody.version, APP_INFO.version);

    const healthRes = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(healthRes.status, 200);

    const notFoundRes = await fetch(`http://127.0.0.1:${port}/not-ready`);
    assert.equal(notFoundRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});