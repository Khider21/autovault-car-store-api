const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, _res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith('Bearer ')) {
    const error = new Error('Authentication token is required'); error.statusCode = 401; throw error;
  }
  let payload;
  try { payload = jwt.verify(authorization.split(' ')[1], process.env.JWT_SECRET); }
  catch { const error = new Error('Invalid or expired token'); error.statusCode = 401; throw error; }
  const user = await User.findById(payload.id);
  if (!user) { const error = new Error('User no longer exists'); error.statusCode = 401; throw error; }
  req.user = user;
  next();
});

const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) {
    const error = new Error('You do not have permission to perform this action'); error.statusCode = 403; return next(error);
  }
  next();
};

module.exports = { protect, authorize };
