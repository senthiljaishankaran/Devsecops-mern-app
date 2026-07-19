import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { loginValidation } from '../../validation/fields.validation';
import { User } from '../../models/user.model';
import { CustomError } from '../../util/error/custom-error.class';

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = loginValidation(req.body);

    if (validation.error) {
      throw new CustomError(403, validation.error.details[0].message);
    }

    const user = await User.findOne({
      email: req.body.email
    });

    if (!user) {
      throw new CustomError(403, 'Email or password is wrong.');
    }

    const validPassword = await bcrypt.compare(req.body.password, user.password);

    if (!validPassword) {
      throw new CustomError(403, 'Email or password is wrong.');
    }

    const secret = process.env.TOKEN_SECRET;
    if (!secret) {
      throw new CustomError(500, 'TOKEN_SECRET is not configured');
    }

    const token = jwt.sign({
      _id: user._id
    }, secret, { expiresIn: '15m' });

    res.header('auth-token', token).status(200).send({});
  } catch (error) {
    next(error);
  }
};

export { login };
