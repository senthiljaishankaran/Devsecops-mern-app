import { app, connectDatabase } from './app';
import { assertTokenSecret } from './config/env';

const PORT = 3002;

const start = async () => {
  try {
    assertTokenSecret();
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`App is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server.');
    console.error(error);
    process.exit(1);
  }
};

void start();
