const Car = require('../models/Car');
const TestDrive = require('../models/TestDrive');
const asyncHandler = require('../utils/asyncHandler');

exports.getCars = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.brand) filter.brand = req.query.brand;
  if (req.query.condition) filter.condition = req.query.condition;
  if (req.query.transmission) filter.transmission = req.query.transmission;
  if (req.query.fuelType) filter.fuelType = req.query.fuelType;

  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
  }

  if (req.query.search) {
    filter.$or = [
      { brand: { $regex: req.query.search, $options: 'i' } },
      { model: { $regex: req.query.search, $options: 'i' } }
    ];
  }

  let sort = { createdAt: -1 };
  if (req.query.sort === 'price_asc') sort = { price: 1 };
  if (req.query.sort === 'price_desc') sort = { price: -1 };
  if (req.query.sort === 'year_desc') sort = { year: -1 };

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const cars = await Car.find(filter).sort(sort).skip(skip).limit(limit);
  const total = await Car.countDocuments(filter);

  res.json({
    success: true,
    results: cars.length,
    page,
    totalPages: Math.ceil(total / limit),
    cars
  });
});

exports.getFeaturedCars = asyncHandler(async (_req, res) => {
  const cars = await Car.find({ isFeatured: true, isAvailable: true }).sort({ createdAt: -1 }).limit(12);
  res.json({ success: true, results: cars.length, cars });
});

exports.getCar = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id).populate('createdBy', 'name');
  if (!car) {
    const error = new Error('Car not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, car });
});

exports.createCar = asyncHandler(async (req, res) => {
  req.body.createdBy = req.user._id;
  const car = await Car.create(req.body);
  res.status(201).json({ success: true, car });
});

exports.updateCar = asyncHandler(async (req, res) => {
  delete req.body.createdBy;
  const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!car) {
    const error = new Error('Car not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, car });
});

exports.deleteCar = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id);
  if (!car) { const error = new Error('Car not found'); error.statusCode = 404; throw error; }
  const activeBookings = await TestDrive.findOne({
    carId: car._id,
    status: { $in: ['Pending', 'Approved'] }
  });

  if (activeBookings) {
    const error = new Error('Cannot delete a car with active test-drive requests');
    error.statusCode = 400;
    throw error;
  }
  await car.deleteOne();
  res.json({ success: true, message: 'Car deleted successfully' });
});

exports.updateAvailability = asyncHandler(async (req, res) => {
  if (typeof req.body.isAvailable !== 'boolean') {
    const error = new Error('isAvailable must be true or false');
    error.statusCode = 400;
    throw error;
  }
  const car = await Car.findByIdAndUpdate(req.params.id, { isAvailable: req.body.isAvailable }, { new: true, runValidators: true });
  if (!car) {
    const error = new Error('Car not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, car });
});
