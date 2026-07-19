export function getApiErrorMessage(error, fallback) {
  if (error?.code === 'ECONNABORTED') {
    return 'The request timed out. Please try again.';
  }

  if (!error?.response) {
    return 'Unable to reach the server. Please check that the backend is running.';
  }

  return error.response.data?.message || fallback;
}
