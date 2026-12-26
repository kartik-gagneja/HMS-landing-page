import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { enquiryHandler } from './enquiries.mjs';

test('enquiry API validates before saving', async (t) => {
  const server = createServer(enquiryHandler(':memory:'));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const valid = {
    hotelName: 'Test Resort',
    email: 'desk+demo@example.com',
    phone: '+91 98765 43210',
    type: 'Request a demo',
    message: 'Please arrange a demo.',
  };

  function post(body) {
    return fetch('http://127.0.0.1:' + server.address().port, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  const missing = await post({});
  assert.equal(missing.status, 422);
  assert.deepEqual(Object.keys((await missing.json()).errors), Object.keys(valid));

  for (const [field, value] of [
    ['hotelName', '   '], ['email', 'a..b@example.com'], ['email', 'a@-host.com'],
    ['phone', null], ['phone', '123'], ['phone', '1111111111'], ['phone', '+91abc9999999'],
    ['type', 'Unknown'], ['message', 'short'], ['message', 'x'.repeat(3001)],
  ]) {
    const response = await post({ ...valid, [field]: value });
    assert.equal(response.status, 422);
    assert.deepEqual(Object.keys((await response.json()).errors), [field]);
  }

  const saved = await post(valid);
  assert.equal(saved.status, 201);
  assert.ok((await saved.json()).id);
});
