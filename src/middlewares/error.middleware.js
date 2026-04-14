const logger = require('../services/logger/logger');

function errorMiddleware(err, req, res, next) {
  logger.error(
    {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      err
    },
    err.message || 'Unhandled application error'
  );

  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';

  res.status(statusCode).json({
    ok: false,
    error: {
      code,
      message: err.message || 'Internal server error'
    },
    requestId: req.requestId
  });
}

module.exports = errorMiddleware;