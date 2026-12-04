const TestDrive = require('../models/TestDrive');
const Car = require('../models/Car');
const asyncHandler = require('../utils/asyncHandler');

exports.createTestDrive = asyncHandler(async (req, res) => {
  const { carId, requestedDate, notes } = req.body;

  if (!carId || !requestedDate) {
    const error = new Error('carId and requestedDate are required');
    error.statusCode = 400;
    throw error;
  }

  const date = new Date(requestedDate);

  if (date <= new Date()) {
    const error = new Error('The requested date must be in the future');
    error.statusCode = 400;
    throw error;
  }

  const car = await Car.findById(carId);

  if (!car) {
    const error = new Error('Car not found');
    error.statusCode = 404;
    throw error;
  }

  if (!car.isAvailable) {
    const error = new Error('This car is not available');
    error.statusCode = 400;
    throw error;
  }

  const testDrive = await TestDrive.create({
    userId: req.user._id,
    carId,
    requestedDate: date,
    notes
  });

  res.status(201).json({ success: true, testDrive });
});

exports.getMyTestDrives = asyncHandler(async (req, res) => {
  const testDrives = await TestDrive.find({ userId: req.user._id }).populate('carId', 'brand model year images isAvailable').sort({ createdAt: -1 });
  res.json({ success: true, results: testDrives.length, testDrives });
});

exports.getAllTestDrives = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;

  const testDrives = await TestDrive.find(filter).populate('userId', 'name email phone').populate('carId', 'brand model year price').sort({ createdAt: -1 });
  res.json({ success: true, results: testDrives.length, testDrives });
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const status = req.body.status;
  const allowedStatuses = ['Pending', 'Approved', 'Completed', 'Cancelled'];

  if (!allowedStatuses.includes(status)) {
    const error = new Error('Invalid status');
    error.statusCode = 400;
    throw error;
  }

  const testDrive = await TestDrive.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!testDrive) {
    const error = new Error('Test-drive request not found');
    error.statusCode = 404;
    throw error;
  }

  res.json({ success: true, testDrive });
});
