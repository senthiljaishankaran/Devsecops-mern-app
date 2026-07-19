import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { CustomError } from '../../util/error/custom-error.class';

interface TokenPayload {
  _id: string;
}

const validateToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('auth-token');

  if (!token) {
    return next(new CustomError(401, 'Unauthorized'));
  }

  const secret = process.env.TOKEN_SECRET;
  if (!secret) {
    return next(new CustomError(500, 'TOKEN_SECRET is not configured'));
  }

  try {
    const decodedToken = jwt.verify(token, secret) as TokenPayload;
    res.locals.userId = decodedToken._id;
    next();
  } catch {
    next(new CustomError(401, 'Unauthorized'));
  }
};

export { validateToken };
