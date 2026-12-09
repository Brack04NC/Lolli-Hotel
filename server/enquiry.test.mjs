import { strict as assert } from 'node:assert';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { handleEnquiry } from './enquiry.mjs';
import { handleEnquiryNode } from '../src/enquiry-server.mjs';

const valid = {
  name: 'Ospite di prova', email: 'guest@example.test', phone: '+39 000 000000',
  arrival: '2099-01-19', departure: '2099-01-20', adults: 2, children: 0,
  message: 'Richiesta tecnica isolata per il collaudo.', privacy: true, language: 'it', website: '',
  requestId: '39297ed7-5f6c-4c7c-8a4c-a06bf02cb2a5',
};
const request = data => new Request('https://hotel.example.test/api/enquiry', {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://hotel.example.test' },
  body: JSON.stringify(data),
});

test('enquiries validate, fail safely and deduplicate accepted retries at the isolated mail receiver', async () => {
  const received = new Map();
  let reject = false;
  const relay = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const mail = JSON.parse(Buffer.concat(chunks).toString());
    assert.deepEqual(mail.to, ['sink@example.test']);
    assert.equal(req.headers.authorization, 'Bearer isolated-test-key');
    assert.equal(mail.reply_to, valid.email);
    if (reject) {
      res.writeHead(500, { 'Content-Type': 'application/json' }).end('{"error":"test"}');
      return;
    }
    const key = req.headers['idempotency-key'];
    if (!received.has(key)) received.set(key, mail);
    res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"id":"isolated-delivery-1"}');
  });
  await new Promise(resolve => relay.listen(0, '127.0.0.1', resolve));
  const env = {
    ENQUIRY_API_KEY: 'isolated-test-key', ENQUIRY_FROM: 'hotel@example.test', ENQUIRY_TO: 'sink@example.test',
    ENQUIRY_TEST_MODE: '1', ENQUIRY_API_URL: `http://127.0.0.1:${relay.address().port}/emails`,
  };
  try {
    assert.equal((await handleEnquiry(request(valid), {})).status, 503);
    for (const [field, value] of [['name', 'X'], ['email', 'invalid'], ['phone', '0'.repeat(41)],
      ['arrival', '2000-01-01'], ['departure', '2099-02-31'], ['departure', valid.arrival],
      ['adults', 0], ['adults', true], ['children', null], ['children', false],
      ['children', undefined], ['children', ''], ['children', []], ['privacy', false], ['language', 'es'], ['website', 'spam'],
      ['message', 'short'], ['requestId', 'invalid']]) {
      const response = await handleEnquiry(request({ ...valid, [field]: value }), env);
      assert.equal(response.status, 422, field);
      assert.ok((await response.json()).fields.includes(field), field);
    }
    assert.equal(received.size, 0);
    assert.equal((await handleEnquiry(request({ ...valid, message: 'x'.repeat(25000) }), env)).status, 413);
    const foreign = request(valid);
    foreign.headers.set('Origin', 'https://other.example.test');
    assert.equal((await handleEnquiry(foreign, env)).status, 403);
    reject = true;
    const failed = await handleEnquiry(request(valid), env);
    assert.equal(failed.status, 502);
    assert.equal((await failed.json()).accepted, false);
    assert.equal(received.size, 0);
    reject = false;
    for (const language of ['it', 'en', 'fr', 'ru']) {
      const response = await handleEnquiry(request({ ...valid, language }), env);
      assert.equal(response.status, 202);
      assert.deepEqual(await response.json(), { accepted: true, id: 'isolated-delivery-1' });
      const retry = await handleEnquiry(request({ ...valid, language }), env);
      assert.equal(retry.status, 202);
    }
    assert.equal(received.size, 4, 'provider receives one accepted message per unique payload');
    assert.equal((await handleEnquiry(request(valid), { ...env, ENQUIRY_TEST_MODE: '' })).status, 503);
    assert.equal((await handleEnquiry(request(valid), { ...env, ENQUIRY_TO: 'real@example.com' })).status, 503);
  } finally {
    await new Promise(resolve => relay.close(resolve));
  }
});


test('Node adapter contains malformed request construction and returns a JSON failure', async () => {
  const request = { method: 'GET', url: '/api/enquiry', headers: { host: '[' } };
  const response = {
    writeHead(status, headers) { this.status = status; this.headers = headers; },
    end(body) { this.body = JSON.parse(body); },
  };
  await handleEnquiryNode(request, response, {});
  assert.equal(response.status, 500);
  assert.deepEqual(response.body, { accepted: false, error: 'server' });
  assert.equal(response.headers['Cache-Control'], 'no-store');
});
