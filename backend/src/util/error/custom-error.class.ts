class CustomError extends Error {
  status: number;

  constructor (status: number, message: string, stack?: string) {
    super(message);
    this.name = 'CustomError';
    this.status = status;
    if (stack) {
      this.stack = stack;
    }
  }
}

export { CustomError };
