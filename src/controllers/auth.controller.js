const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, avatar: user.avatar, createdAt: user.createdAt });

exports.signup = asyncHandler(async (req, res) => {
  const { name, email, password, phone, avatar } = req.body;
  if (!name || !email || !password) { const error = new Error('Name, email and password are required'); error.statusCode = 400; throw error; }
  if (password.length < 8) { const error = new Error('Password must be at least 8 characters'); error.statusCode = 400; throw error; }
  const user = await User.create({ name, email, password, phone, avatar });
  res.status(201).json({ success: true, token: createToken(user._id), user: publicUser(user) });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) { const error = new Error('Email and password are required'); error.statusCode = 400; throw error; }
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) { const error = new Error('Invalid email or password'); error.statusCode = 401; throw error; }
  res.json({ success: true, token: createToken(user._id), user: publicUser(user) });
});

exports.logout = (_req, res) => res.json({ success: true, message: 'Logged out successfully. Remove the token from the client.' });
exports.getProfile = (req, res) => res.json({ success: true, user: publicUser(req.user) });

exports.updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone', 'avatar'];
  allowed.forEach((field) => { if (req.body[field] !== undefined) req.user[field] = req.body[field]; });
  await req.user.save();
  res.json({ success: true, user: publicUser(req.user) });
});
