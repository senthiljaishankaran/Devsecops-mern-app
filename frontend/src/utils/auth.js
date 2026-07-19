const AUTH_TOKEN_KEY = 'auth_token';

export const getAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY);

export const setAuthToken = (token) => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const clearAuthToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
};

export const isTokenExpired = (token) => {
  if (!token) {
    return true;
  }

  try {
    const payloadPart = token.split('.')[1];

    if (!payloadPart) {
      return true;
    }

    const payload = JSON.parse(atob(payloadPart));

    if (typeof payload.exp !== 'number') {
      return true;
    }

    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
};

export const hasValidAuthSession = () => {
  const token = getAuthToken();
  return Boolean(token) && !isTokenExpired(token);
};
