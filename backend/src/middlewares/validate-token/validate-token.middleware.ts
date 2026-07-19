import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { CustomError } from '../../util/error/custom-error.class';
import { assertTokenSecret } from '../../config/env';

interface TokenPayload {
  _id: string;
}

const validateToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('auth-token');

  if (!token) {
    return next(new CustomError(401, 'Unauthorized'));
  }

  try {
    const secret = assertTokenSecret();
    const decodedToken = jwt.verify(token, secret, {
      algorithms: ['HS256']
    }) as TokenPayload;

    res.locals.userId = decodedToken._id;
    next();
  } catch (error) {
    if (error instanceof Error && error.message.includes('TOKEN_SECRET')) {
      return next(new CustomError(500, 'TOKEN_SECRET is not configured'));
    }

    next(new CustomError(401, 'Unauthorized'));
  }
};

export { validateToken };
