import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from '../src/app.js';

test('GET /health returns 200 and status ok', async (t) => {
    // Arrange
    const server = app.listen(0);
    t.after(() => server.close());
    await once(server, 'listening');
    const { port } = server.address();
  
    // Act
    const response = await fetch(`http://localhost:${port}/health`);
  
    // Assert
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: 'ok' });
  });