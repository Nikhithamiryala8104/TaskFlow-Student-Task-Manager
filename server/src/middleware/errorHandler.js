export const errorHandler = (error, request, response, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Unexpected server error";

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = "The provided value already exists";
  }

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  }

  response.status(statusCode).json({
    success: false,
    message,
  });
};
