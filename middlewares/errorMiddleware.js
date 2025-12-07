const errorResponse = require("../utils/errorResponse");

const errorHandler = (err, req, res, next) => {
  console.log("Error Handler:", err);

  let message = err.message || "Server Error";
  let statusCode = err.statusCode || 500;

  // Mongoose Bad ObjectId Error
  if (err.name === "CastError") {
    message = "Resource not found";
    statusCode = 404;
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    message = "Duplicate field value entered";
    statusCode = 400;
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    message = Object.values(err.errors).map((val) => val.message).join(", ");
    statusCode = 400;
  }

  return res.status(statusCode).json({
    success: false,
    error: message,
  });
};

module.exports = errorHandler;
