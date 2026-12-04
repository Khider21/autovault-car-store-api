const Car = require('../models/Car');
const User = require('../models/User');
const TestDrive = require('../models/TestDrive');
const asyncHandler = require('../utils/asyncHandler');

exports.getStats = asyncHandler(async (_req, res) => {
  const availableCars = await Car.countDocuments({ isAvailable: true });
  const soldCars = await Car.countDocuments({ isAvailable: false });
  const users = await User.countDocuments({ role: 'user' });
  const pendingTestDrives = await TestDrive.countDocuments({ status: 'Pending' });

  res.json({ success: true, stats: { availableCars, soldCars, users, pendingTestDrives } });
});

exports.getUsers = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const users = await User.find({ role: 'user' })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments({ role: 'user' });

  res.json({ success: true, pagination: { page, limit, total, pages: Math.ceil(total / limit) }, users });
});
