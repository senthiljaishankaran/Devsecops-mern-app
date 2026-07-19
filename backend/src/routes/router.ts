import express from 'express';

import { getProfile } from './profile/profile.route';
import { login } from './login/login.route';
import { signup } from './signup/signup.route';
import { validateToken } from '../middlewares/validate-token/validate-token.middleware';

const router = express.Router();

router.get('/profile', validateToken, getProfile);
router.post('/account/login', login);
router.post('/account/signup', signup);

export { router };
