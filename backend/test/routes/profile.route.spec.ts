import request from 'supertest';
import testUser from '../test-util/test-user.json';
import { app } from '../../src/app';

let authToken: string = '';

const profileTests = () => {
  it('should throw an error when no auth data provided', (done) => {
    request(app)
      .get('/api/profile')
      .expect(401)
      .end(done);
  });

  it('should fetch auth-token data', (done) => {
    request(app)
      .post('/api/account/login')
      .send({
        email: testUser.email,
        password: testUser.password
      })
      .end((err, res) => {
        if (err) return done(err);
        authToken = res.header['auth-token'];
        return done();
      });
  });

  it('should get profile information when auth data provided', (done) => {
    request(app)
      .get('/api/profile')
      .set('auth-token', authToken)
      .expect(200)
      .then(response => {
        const body: any = response.body;
        expect(body.user.name).toEqual(testUser.name);
        expect(body.user.email).toEqual(testUser.email);
        expect(body.user).toHaveProperty('signupDate');

        done();
      });
  });

  it('should reject profile update when no auth data provided', (done) => {
    request(app)
      .put('/api/profile')
      .send({
        name: 'Updated User',
        email: 'updated@user.com'
      })
      .expect(401)
      .end(done);
  });

  it('should reject profile update with invalid data', (done) => {
    request(app)
      .put('/api/profile')
      .set('auth-token', authToken)
      .send({
        name: 'bad',
        email: 'not-an-email'
      })
      .expect(422)
      .expect({
        message: 'Invalid profile data. Check name and email.'
      })
      .end(done);
  });

  it('should update profile for the authenticated user', (done) => {
    const updatedProfile = {
      name: 'Updated User',
      email: 'updated@user.com'
    };

    request(app)
      .put('/api/profile')
      .set('auth-token', authToken)
      .send(updatedProfile)
      .expect(200)
      .then(response => {
        const body: any = response.body;
        expect(body.message).toEqual('Profile updated successfully.');
        expect(body.user.name).toEqual(updatedProfile.name);
        expect(body.user.email).toEqual(updatedProfile.email);
        expect(body.user).toHaveProperty('signupDate');
        done();
      })
      .catch(done);
  });

  it('should return updated profile on subsequent get', (done) => {
    request(app)
      .get('/api/profile')
      .set('auth-token', authToken)
      .expect(200)
      .then(response => {
        const body: any = response.body;
        expect(body.user.name).toEqual('Updated User');
        expect(body.user.email).toEqual('updated@user.com');
        done();
      })
      .catch(done);
  });
};

export { profileTests };
