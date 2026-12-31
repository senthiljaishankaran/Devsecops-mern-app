import request from 'supertest';
import { app } from '../src/app';
import { dbConnect, dbClose, dbClear } from './test-util/db-handler';
import { loginTests } from './routes/login.route.spec';
import { signupTests } from './routes/signup.route.spec';
import { profileTests } from './routes/profile.route.spec';

beforeAll(async () => {
  await dbConnect();
}, 120000);

afterAll(async () => {
  await dbClear();
  await dbClose();
}, 30000);

describe('/api/account/signup', signupTests);
describe('/api/account/login', loginTests);
describe('/api/profile', profileTests);

describe('/api/health', () => {
  it('should report ok without authentication', async () => {
    await request(app).get('/api/health').expect(200).expect({ status: 'ok' });
  });
});