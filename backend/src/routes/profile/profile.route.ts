import { Request, Response, NextFunction } from 'express';

import { User } from '../../models/user.model';
import { CustomError } from '../../util/error/custom-error.class';

const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId: string = res.locals.userId;
    const user = await User.findById(userId);

    if (!user) {
      throw new CustomError(404, 'User not found.');
    }

    return res.status(200).send({
      user: {
        name: user.name,
        email: user.email,
        signupDate: user.signupDate
      }
    });
  } catch (error) {
    next(error);
  }
};

export { getProfile };
