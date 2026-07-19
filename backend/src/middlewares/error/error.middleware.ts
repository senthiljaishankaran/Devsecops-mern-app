import { Request, Response, NextFunction } from 'express';
import { CustomError } from '../../util/error/custom-error.class';

const errorHandlerMiddleware = (error: CustomError | Error, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.stack && !(error instanceof CustomError && error.status < 500)) {
    console.error(error.stack);
  }

  let status = 500;
  let message = 'Internal Server Error';

  if (error instanceof CustomError) {
    status = error.status;
    message = error.message;
  }

  res.status(status).send({
    message
  });
};

export { errorHandlerMiddleware };
