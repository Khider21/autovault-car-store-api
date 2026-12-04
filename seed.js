require('dotenv').config();
const connectDB = require('./src/config/db');
const User = require('./src/models/User');
const Car = require('./src/models/Car');
const TestDrive = require('./src/models/TestDrive');

const cars = [
  { brand: 'BMW', model: 'M4 Competition', year: 2025, price: 89500, mileage: 0, fuelType: 'Gasoline', transmission: 'Automatic', condition: 'New', color: 'Black', isFeatured: true, images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e'], description: 'High-performance luxury coupe.', specifications: { engine: '3.0L Twin-Turbo I6', horsepower: 503, seats: 4 } },
  { brand: 'Porsche', model: 'Taycan', year: 2024, price: 104000, mileage: 3200, fuelType: 'Electric', transmission: 'Automatic', condition: 'Used', color: 'White', isFeatured: true, images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70'], description: 'Electric sports sedan with exceptional handling.', specifications: { engine: 'Dual electric motors', horsepower: 482, seats: 4 } },
  { brand: 'Toyota', model: 'Supra GR', year: 2025, price: 57000, mileage: 0, fuelType: 'Gasoline', transmission: 'Automatic', condition: 'New', color: 'Red', images: ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7'], description: 'Agile modern sports car.', specifications: { engine: '3.0L Turbo I6', horsepower: 382, seats: 2 } }
];

const seed = async () => {
  await connectDB();
  await TestDrive.deleteMany({});
  await Car.deleteMany({});
  const email = process.env.ADMIN_EMAIL || 'admin@autovault.com';
  let admin = await User.findOne({ email });
  if (!admin) admin = await User.create({ name: process.env.ADMIN_NAME || 'AutoVault Admin', email, password: process.env.ADMIN_PASSWORD || 'ChangeMe123!', role: 'admin' });
  await Car.insertMany(cars.map((car) => ({ ...car, createdBy: admin._id })));
  console.log(`Seed completed. Admin: ${email}; cars: ${cars.length}`);
  process.exit(0);
};

seed().catch((error) => { console.error(`Seed failed: ${error.message}`); process.exit(1); });
