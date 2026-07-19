import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { loginValidation } from '../../validation/fields.validation';
import { User } from '../../models/user.model';
import { CustomError } from '../../util/error/custom-error.class';
import { assertTokenSecret } from '../../config/env';

// Real bcrypt hash so compare cost matches the invalid-password path.
const DUMMY_PASSWORD_HASH = '$2b$10$KV8M16XeDZ0QEbNDu4elSuZENRaosb.jwW9YDsikS2Kup.aA5bIve';

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = loginValidation(req.body);

    if (validation.error) {
      throw new CustomError(400, 'Invalid email or password.');
    }

    const user = await User.findOne({
      email: req.body.email
    });

    const passwordHash = user?.password ?? DUMMY_PASSWORD_HASH;
    const validPassword = await bcrypt.compare(req.body.password, passwordHash);

    if (!user || !validPassword) {
      throw new CustomError(401, 'Email or password is wrong.');
    }

    const secret = assertTokenSecret();
    const token = jwt.sign({
      _id: user._id
    }, secret, {
      algorithm: 'HS256',
      expiresIn: '15m'
    });

    res.header('auth-token', token).status(200).send({});
  } catch (error) {
    next(error);
  }
};

export { login };
