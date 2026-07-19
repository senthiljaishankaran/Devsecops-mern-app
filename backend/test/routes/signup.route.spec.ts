import request from 'supertest';
import testUser from '../test-util/test-user.json';
import { app } from '../../src/app';

const signupTests = () => {
  it('should respond with Status 422 when no data provided', (done) => {
    request(app)
      .post('/api/account/signup')
      .send({})
      .expect(422)
      .expect({
        message: 'Invalid signup data. Check name, email, and password.'
      })
      .end(done);
  });

  it('should throw an error for user with not valid name', (done) => {
    request(app)
      .post('/api/account/signup')
      .send({
        name: '',
        email: 'test@user.com',
        password: 'test1234'
      })
      .expect(422)
      .expect({
        message: 'Invalid signup data. Check name, email, and password.'
      })
      .end(done);
  });

  it('should throw an error for user with not valid email', (done) => {
    request(app)
      .post('/api/account/signup')
      .send({
        name: 'Test User',
        email: '',
        password: 'test1234'
      })
      .expect(422)
      .expect({
        message: 'Invalid signup data. Check name, email, and password.'
      })
      .end(done);
  });

  it('should throw an error for user with not valid password', (done) => {
    request(app)
      .post('/api/account/signup')
      .send({
        name: 'Test User',
        email: 'test@user.com',
        password: ''
      })
      .expect(422)
      .expect({
        message: 'Invalid signup data. Check name, email, and password.'
      })
      .end(done);
  });

  it('should register a user with valid signup data', (done) => {
    request(app)
      .post('/api/account/signup')
      .send(testUser)
      .expect(200)
      .end(done);
  });

  it('should throw an error for user with duplicated email', (done) => {
    request(app)
      .post('/api/account/signup')
      .send(testUser)
      .expect(422)
      .expect({
        message: 'Unable to create account with the provided details.'
      })
      .end(done);
  });
};

export { signupTests };
