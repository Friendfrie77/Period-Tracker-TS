import user from '../../mongoose-schmea/User.js';
 
const makeUser = () =>
  new user({
    email: 'test@example.com',
    username: 'testuser',
    password: 'secret-hash',
    role: 'User',
  });
 
describe('User toJSON', () => {
  it('never includes the password', () => {
    const json = makeUser().toJSON() as Record<string, unknown>;
 
    expect(json).not.toHaveProperty('password');
  });
 
  it('does not leak the password when serialized with JSON.stringify (what res.json does)', () => {
    const serialized = JSON.stringify({ user: makeUser() });
 
    expect(serialized).not.toContain('secret-hash');
    expect(serialized).not.toContain('password');
  });
 
  it('replaces _id with a string id and removes __v', () => {
    const doc = makeUser();
    const json = doc.toJSON() as Record<string, unknown>;
 
    expect(json).not.toHaveProperty('_id');
    expect(json).not.toHaveProperty('__v');
    expect(json.id).toBe(doc._id.toString());
    expect(typeof json.id).toBe('string');
  });
 
  it('keeps the other fields', () => {
    const json = makeUser().toJSON() as Record<string, unknown>;
 
    expect(json.email).toBe('test@example.com');
    expect(json.username).toBe('testuser');
    expect(json.role).toBe('User');
  });
});
 