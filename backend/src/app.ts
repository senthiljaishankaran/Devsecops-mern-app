import express from 'express';
import dotenv from 'dotenv';
import cors, { CorsOptions } from 'cors';
import mongoose from 'mongoose';
import { router } from './routes/router';
import { errorHandlerMiddleware } from './middlewares/error/error.middleware';

dotenv.config();

const app = express();

const corsOptions: CorsOptions = {
  exposedHeaders: ['auth-token']
};

if (process.env.ENVIRONMENT === 'test') {
  console.log(`Using ${process.env.ENVIRONMENT} environment. Database connection will be automatically handled there.`);
} else {
  const dbConnect = process.env.DB_CONNECT;

  if (!dbConnect) {
    console.error('DB_CONNECT environment variable is not set.');
  } else {
    mongoose.connect(dbConnect)
      .then(() => {
        console.log(`Connected to the ${process.env.ENVIRONMENT} database.`);
      })
      .catch((error) => {
        console.error(`Cannot obtain connection to the ${process.env.ENVIRONMENT} database.`);
        console.error(error);
      });
  }
}

app.use(express.json());
app.use(cors(corsOptions));
app.use('/api', router);
app.use(errorHandlerMiddleware);

export { app };
