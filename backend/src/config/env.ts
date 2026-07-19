const MIN_SECRET_LENGTH = 32;

const getRequiredEnv = (name: string): string => {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} environment variable is not set.`);
  }

  return value;
};

const assertTokenSecret = (): string => {
  const secret = getRequiredEnv('TOKEN_SECRET');

  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `TOKEN_SECRET must be at least ${MIN_SECRET_LENGTH} characters. Generate one with: openssl rand -hex 32`
    );
  }

  return secret;
};

const getCorsOrigins = (): string[] => {
  const configured = process.env.CORS_ORIGIN?.trim();

  if (!configured) {
    return ['http://localhost:3000'];
  }

  return configured.split(',').map((origin) => origin.trim()).filter(Boolean);
};

export { assertTokenSecret, getCorsOrigins, getRequiredEnv, MIN_SECRET_LENGTH };
