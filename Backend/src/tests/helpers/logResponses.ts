// src/tests/helpers/logResponses.ts
import { jest } from '@jest/globals';
import type { Response } from 'express';
 
// Set LOG_RESPONSES=false to silence the output.
const LOG_RESPONSES = process.env.LOG_RESPONSES !== 'false';
 
const created: any[] = [];
 
// Fake Express response that remembers what the controller sent.
export const mockRes = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  created.push(res);
  return res as Response & { status: jest.Mock; json: jest.Mock };
};
 
// Call in afterEach (before restoreAllMocks). Prints status + body for the test that just ran.
export const printResponses = () => {
  if (LOG_RESPONSES) {
    const name = expect.getState().currentTestName;
    for (const res of created) {
      const statuses = res.status.mock.calls.map((c: any[]) => c[0]);
      const bodies = res.json.mock.calls.map((c: any[]) => c[0]);
      const body = bodies.length === 1 ? bodies[0] : bodies;
      process.stdout.write(
        `\n▶ ${name}\n   status: ${statuses.join(', ') || '(none)'}\n   body:   ${JSON.stringify(body, null, 2)?.replace(/\n/g, '\n   ')}\n`,
      );
    }
  }
  created.length = 0;
};
 