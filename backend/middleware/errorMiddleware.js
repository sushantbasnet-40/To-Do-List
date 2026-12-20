
const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  if (res.headersSent) {
    return next(err);
  }

  // Duplicate email or other unique field
  if (err.code === 11000) {
    return res.status(409).json({
      message: "This email is already registered"
    });
  }

  // Mongoose validation errors
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message
    });
  }

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: err.message
    });
  }

  // Other server errors
  res.status(500).json({
    message: "Internal Server Error"
  });
};

module.exports = errorHandler;
