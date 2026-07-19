import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';

import { signupValidation } from '../../validation/fields.validation';
import { User } from '../../models/user.model';
import { CustomError } from '../../util/error/custom-error.class';

const isDuplicateKeyError = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  (error as { code: number }).code === 11000;

const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = signupValidation(req.body);

    if (validation.error) {
      throw new CustomError(422, 'Invalid signup data. Check name, email, and password.');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword
    });

    await user.save();
    res.status(200).send({
      message: 'New user was successfully created.'
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return next(new CustomError(422, 'Unable to create account with the provided details.'));
    }

    next(error);
  }
};

export { signup };
