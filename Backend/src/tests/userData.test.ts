// src/tests/userController.test.ts
import { jest } from '@jest/globals';
import type { Request, Response } from 'express';
import user from '../../mongoose-schmea/User.js';
import userData from '../../controllers/userData.js';
 
const { updatePeriod, emailNotification, textNotification } = userData;
 
// ---- helpers ----
const mockReq = (body: Record<string, unknown> = {}, userId = 'user123') =>
  ({ userId, body }) as unknown as Request;
 
const mockRes = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as Response & { status: jest.Mock; json: jest.Mock };
};
 
const fakeUser = (overrides: Record<string, unknown> = {}) => ({
  previousPeriod: [],
  emailNotification: false,
  textNotification: false,
  number: null,
  save: jest.fn().mockResolvedValue(undefined as never),
  ...overrides,
});
 
afterEach(() => {
  jest.restoreAllMocks();
});
 
// ---- updatePeriod ----
describe('updatePeriod', () => {
  it('saves the period array and returns 201', async () => {
    const doc = fakeUser();
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const periodArray = ['2026-01-01', '2026-01-29'];
    const res = mockRes();
 
    await updatePeriod(mockReq({ periodArray }), res);
 
    expect(user.findById).toHaveBeenCalledWith('user123');
    expect(doc.previousPeriod).toEqual(periodArray);
    expect(doc.save).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Periods saved!',
      periods: periodArray,
    });
  });
 
  it('returns 500 and does not save when the user is not found', async () => {
    jest.spyOn(user, 'findById').mockResolvedValue(null as never);
    const res = mockRes();
 
    await updatePeriod(mockReq({ periodArray: [] }), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Server has encountered an error',
    });
  });
});
 
// ---- emailNotification ----
describe('emailNotification', () => {
  it('returns 500 when the user is not found', async () => {
    jest.spyOn(user, 'findById').mockResolvedValue(null as never);
    const res = mockRes();
 
    await emailNotification(mockReq({ emailNotifications: true }), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Server has encountered an error' });
  });
 
  it('when emailNotifications is true: saves false and sends the "will now get" message', async () => {
    const doc = fakeUser();
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await emailNotification(mockReq({ emailNotifications: true }), res);
 
    expect(user.findById).toHaveBeenCalledWith('user123');
    expect(doc.emailNotification).toBe(false);
    expect(doc.save).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'You will now get an email when your period is near.',
      emailNotifications: true,
    });
  });
 
  it('when emailNotifications is false: saves true and sends the "no longer" message', async () => {
    const doc = fakeUser();
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await emailNotification(mockReq({ emailNotifications: false }), res);
 
    expect(doc.emailNotification).toBe(true);
    expect(res.json).toHaveBeenCalledWith({
      message: 'You are no longer getting emails when your period is near.',
      emailNotifications: false,
    });
  });
});
 
// ---- textNotification ----
describe('textNotification', () => {
  it('returns 500 when the user is not found', async () => {
    jest.spyOn(user, 'findById').mockResolvedValue(null as never);
    const res = mockRes();
 
    await textNotification(mockReq({ notifications: true, userNumber: '555' }), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Server has encountered an error' });
  });
 
  it('when notifications is true: stores the number and sends the "will now get" message', async () => {
    const doc = fakeUser();
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await textNotification(mockReq({ notifications: true, userNumber: '5551234567' }), res);
 
    expect(doc.textNotification).toBe(false);
    expect(doc.number).toBe('5551234567');
    expect(doc.save).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'You will now get text notifications when your period is near.',
      notifications: true,
    });
  });
 
  it('when notifications is false: clears the number and sends the "no longer" message', async () => {
    const doc = fakeUser({ number: '5551234567' });
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await textNotification(mockReq({ notifications: false, userNumber: '5551234567' }), res);
 
    expect(doc.textNotification).toBe(true);
    expect(doc.number).toBeNull();
    expect(res.json).toHaveBeenCalledWith({
      message: 'You are no longer getting text notifications when your period is near.',
      notifications: false,
    });
  });
});
 