import { Request, Response, NextFunction } from 'express';

import { User } from '../../models/user.model';
import { CustomError } from '../../util/error/custom-error.class';
import { updateProfileValidation } from '../../validation/fields.validation';

const isDuplicateKeyError = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  (error as { code: number }).code === 11000;

const toProfileResponse = (user: {
  name: string;
  email: string;
  signupDate?: Date;
}) => ({
  name: user.name,
  email: user.email,
  signupDate: user.signupDate
});

const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId: string = res.locals.userId;
    const user = await User.findById(userId);

    if (!user) {
      throw new CustomError(404, 'User not found.');
    }

    return res.status(200).send({
      user: toProfileResponse(user)
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = updateProfileValidation(req.body);

    if (validation.error) {
      throw new CustomError(422, 'Invalid profile data. Check name and email.');
    }

    const userId: string = res.locals.userId;
    const user = await User.findById(userId);

    if (!user) {
      throw new CustomError(404, 'User not found.');
    }

    user.name = req.body.name.trim();
    user.email = req.body.email.trim();

    await user.save();

    return res.status(200).send({
      message: 'Profile updated successfully.',
      user: toProfileResponse(user)
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return next(new CustomError(422, 'Unable to update profile with the provided details.'));
    }

    next(error);
  }
};

export { getProfile, updateProfile };
