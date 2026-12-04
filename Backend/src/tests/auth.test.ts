// src/tests/authController.test.ts
import { jest } from '@jest/globals';
import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import user from '../../mongoose-schmea/User.js';
import {secret} from '../../utils/checkSecret.js';
import auth from '../../controllers/auth.js';
import { mockRes, printResponses } from './helpers/logResponses.js';

const { login, register, deleteAccount, changePassword } = auth;
 
// ---- helpers ----
const mockReq = (body: Record<string, unknown> = {}, userId = 'user123') =>
  ({ userId, body }) as unknown as Request;
 
// authPassword is callback based: authPassword(password, (err, same) => ...)
const authPasswordResult = (err: Error | null, same: boolean) =>
  jest.fn((_pw: string, cb: (err: Error | null, same: boolean) => void) => cb(err, same));
 
const fakeUser = (overrides: Record<string, unknown> = {}): any => ({
  _id: 'abc123',
  email: 'test@example.com',
  password: 'old-hash',
  authPassword: authPasswordResult(null, true),
  hashNewPass: jest.fn().mockResolvedValue('new-hash' as never),
  save: jest.fn().mockResolvedValue(undefined as never),
  ...overrides,
});
 
// lets un-awaited promise chains inside the controller finish
const flush = () => new Promise((resolve) => setImmediate(resolve));
 
afterEach(() => {
  printResponses();
  jest.restoreAllMocks();
});
 
// ---- login ----
describe('login', () => {
  const body = { email: 'test@example.com', password: 'password123' };
 
  it('returns 404 when no user has that email', async () => {
    jest.spyOn(user, 'findOne').mockResolvedValue(null as never);
    const res = mockRes();
 
    await login(mockReq(body), res);
 
    expect(user.findOne).toHaveBeenCalledWith({ email: body.email });
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'User not found. Is email correct?' });
  });
 
  it('returns 201 with a valid JWT and the user when the password matches', async () => {
    const doc = fakeUser();
    jest.spyOn(user, 'findOne').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await login(mockReq(body), res);
 
    expect(doc.authPassword).toHaveBeenCalledWith(body.password, expect.any(Function));
    expect(res.status).toHaveBeenCalledWith(201);
 
    const payload = (res.json.mock.calls[0] as any[])[0];
    expect(payload.user).toBe(doc);
    const decoded = jwt.verify(payload.accessToken, secret) as jwt.JwtPayload;
    expect(decoded.id).toBe('abc123');
  });
 
  it('returns 500 when password checking errors', async () => {
    const doc = fakeUser({ authPassword: authPasswordResult(new Error('bcrypt failed'), false) });
    jest.spyOn(user, 'findOne').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await login(mockReq(body), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Authentication error' });
  });
 
  it('returns 401 and no token when the password is wrong', async () => {
    const doc = fakeUser({ authPassword: authPasswordResult(null, false) });
    jest.spyOn(user, 'findOne').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await login(mockReq(body), res);
 
    expect(res.status).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Incorrect password' });
  });
});
 
// ---- register ----
describe('register', () => {
  const body = { email: 'new@example.com', username: 'newuser', password: 'password123' };
 
  it('returns 401 when the email already exists', async () => {
    jest.spyOn(user, 'exists').mockResolvedValue({ _id: 'x' } as never);
    const saveSpy = jest.spyOn(user.prototype, 'save').mockResolvedValue(undefined as never);
    const res = mockRes();
 
    await register(mockReq(body), res);
 
    expect(user.exists).toHaveBeenCalledWith({ email: body.email });
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'User already exists' });
    expect(saveSpy).not.toHaveBeenCalled();
  });
 
  it('creates the user, saves it, and returns 201 with a token', async () => {
    jest.spyOn(user, 'exists').mockResolvedValue(null as never);
    const saveSpy = jest.spyOn(user.prototype, 'save').mockResolvedValue(undefined as never);
    const res = mockRes();
 
    await register(mockReq(body), res);
 
    expect(saveSpy).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(201);
 
    const payload = (res.json.mock.calls[0] as any[])[0];
    expect(payload.isNewUser).toBe(true);
    expect(payload.newUser.email).toBe(body.email);
    expect(payload.newUser.username).toBe(body.username);
    expect(payload.newUser.role).toBe('User');
 
    const decoded = jwt.verify(payload.accessToken, secret) as jwt.JwtPayload;
    expect(decoded.id).toBe(String(payload.newUser._id));
  });
 
  it('returns 500 when saving the user fails', async () => {
    jest.spyOn(user, 'exists').mockResolvedValue(null as never);
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(user.prototype, 'save').mockRejectedValue(new Error('db down') as never);
    const res = mockRes();
 
    await register(mockReq(body), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Whoops something went wrong' });
  });
 
  it('returns 500 when something throws while creating the user', async () => {
    jest.spyOn(user, 'exists').mockResolvedValue(null as never);
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(jwt, 'sign').mockImplementation(() => {
      throw new Error('sign failed');
    });
    const res = mockRes();
 
    await register(mockReq(body), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Whoops something went wrong' });
  });
});
 
// ---- deleteAccount ----
describe('deleteAccount', () => {
  it('deletes the user and returns 201', async () => {
    jest.spyOn(user, 'findByIdAndDelete').mockResolvedValue({ _id: 'user123' } as never);
    const res = mockRes();
 
    await deleteAccount(mockReq(), res);
 
    expect(user.findByIdAndDelete).toHaveBeenCalledWith('user123');
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ message: 'User deleted' });
  });
 
  it('returns 404 and sends only one response when the user is not found', async () => {
    jest.spyOn(user, 'findByIdAndDelete').mockResolvedValue(null as never);
    const res = mockRes();
 
    await deleteAccount(mockReq(), res);
 
    expect(res.status).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledTimes(1);
    expect(res.json).toHaveBeenCalledWith({ error: 'User not found' });
  });
 
  it('returns 500 when the database call throws', async () => {
    jest.spyOn(user, 'findByIdAndDelete').mockRejectedValue(new Error('db down') as never);
    const res = mockRes();
 
    await deleteAccount(mockReq(), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Whoops something went wrong!' });
  });
});
 
// ---- changePassword ----
describe('changePassword', () => {
  const body = { oldPassword: 'old-pass', newPassword: 'new-pass' };
 
  it('hashes and saves the new password when the old one is correct', async () => {
    const doc = fakeUser();
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await changePassword(mockReq(body), res);
    await flush();
 
    expect(user.findById).toHaveBeenCalledWith('user123');
    expect(doc.authPassword).toHaveBeenCalledWith('old-pass', expect.any(Function));
    expect(doc.hashNewPass).toHaveBeenCalledWith('new-pass');
    expect(doc.password).toBe('new-hash');
    expect(doc.save).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ message: 'Password Changed!' });
  });
 
  it('does not change the password when the old one is wrong', async () => {
    const doc = fakeUser({ authPassword: authPasswordResult(null, false) });
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await changePassword(mockReq(body), res);
    await flush();
 
    expect(doc.hashNewPass).not.toHaveBeenCalled();
    expect(doc.save).not.toHaveBeenCalled();
    expect(doc.password).toBe('old-hash');
  });
 
  it('returns 500 when the user is not found', async () => {
    jest.spyOn(user, 'findById').mockResolvedValue(null as never);
    const res = mockRes();
 
    await changePassword(mockReq(body), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith('Whoops something went wrong!');
  });
 
  it('returns 500 when password checking errors', async () => {
    const doc = fakeUser({ authPassword: authPasswordResult(new Error('bcrypt failed'), false) });
    jest.spyOn(user, 'findById').mockResolvedValue(doc as never);
    const res = mockRes();
 
    await changePassword(mockReq(body), res);
 
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith('Whoops something went wrong!');
    expect(doc.save).not.toHaveBeenCalled();
  });
 
  // BUG: a wrong old password (err null, same false) never sends a response.
  it.todo('responds 401 when the old password is wrong (currently the request hangs)');
});