import { AppError } from "../utils/appError.js";

export const errorHandler = (error, req, res, next) => {
  console.error(`Error Occurred on PATH: ${req.path}`, error);

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: error.success,
      message: error.message,
      errors: error.errors,
      timestamp: error.timestamp,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    errors: null,
    timestamp: new Date().toISOString(),

    stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
  });
};

export const notFoundHandler = (req, res, next) => {
  next(
    new AppError({
      message: `Route ${req.originalUrl} not found`,
      statusCode: 404,
    }),
  );
};
