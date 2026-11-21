interface ApiFieldError {
  field: string;
  message: string;
}

class ApiError extends Error {
  statusCode: number;
  isOperational: boolean;
  errors?: ApiFieldError[];

  constructor(
    statusCode: number,
    message: string,
    isOperational = true,
    errors?: ApiFieldError[],
  ) {
    super(message);

    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.errors = errors;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
