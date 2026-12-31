import express from 'express';
import dotenv from 'dotenv';
import cors, { CorsOptions } from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { router } from './routes/router';
import { errorHandlerMiddleware } from './middlewares/error/error.middleware';
import { getCorsOrigins } from './config/env';

dotenv.config();

const app = express();

// Behind a reverse proxy (nginx, later an ALB) every request would appear to come from the proxy's IP,
// so the rate limiter would share one bucket for all users. TRUST_PROXY_HOPS = number of proxies in front.
const trustProxyHops = Number.parseInt(process.env.TRUST_PROXY_HOPS ?? '0', 10);
if (Number.isInteger(trustProxyHops) && trustProxyHops > 0) {
  app.set('trust proxy', trustProxyHops);
}

const corsOptions: CorsOptions = {
  origin: getCorsOrigins(),
  exposedHeaders: ['auth-token']
};

app.use(helmet());
app.use(express.json({ limit: '16kb' }));
app.use(cors(corsOptions));
app.use('/api', router);
app.use(errorHandlerMiddleware);

const connectDatabase = async (): Promise<void> => {
  if (process.env.ENVIRONMENT === 'test') {
    console.log('Using test environment. Database connection is handled by the test suite.');
    return;
  }

  const dbConnect = process.env.DB_CONNECT;

  if (!dbConnect) {
    throw new Error('DB_CONNECT environment variable is not set.');
  }

  await mongoose.connect(dbConnect);
  console.log(`Connected to the ${process.env.ENVIRONMENT ?? 'application'} database.`);
};

export { app, connectDatabase };
