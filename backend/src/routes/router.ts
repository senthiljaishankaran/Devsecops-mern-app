import express from 'express';

import { getProfile, updateProfile } from './profile/profile.route';
import { login } from './login/login.route';
import { signup } from './signup/signup.route';
import { validateToken } from '../middlewares/validate-token/validate-token.middleware';
import { authRateLimiter } from '../middlewares/rate-limit/auth-rate-limit.middleware';

const router = express.Router();

// Liveness probe for Docker / load balancers. No auth, no rate limit, no DB call.
router.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

router.get('/profile', validateToken, getProfile);
router.put('/profile', validateToken, updateProfile);
router.post('/account/login', authRateLimiter, login);
router.post('/account/signup', authRateLimiter, signup);

export { router };
