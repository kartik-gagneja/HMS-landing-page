export function notFoundHandler(req, res) {
  res.status(404).json({ success: false, message: 'API endpoint not found.' });
}

export function errorHandler(error, req, res, next) {
  console.error('API error:', error.message);
  if (res.headersSent) return next(error);
  const status = Number.isInteger(error.status) ? error.status : 500;
  res.status(status).json({
    success: false,
    message: status >= 500 ? 'Something went wrong. Please try again later.' : error.message
  });
}
