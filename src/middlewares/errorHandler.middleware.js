import {logger} from "../config/logger.js";

export default (err, req, res, next) => {
  logger.error(`${err.status || 500} - ${err.message} - ${req.originalUrl}`);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server error",
  });
};
