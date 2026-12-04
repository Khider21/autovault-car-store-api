const mongoose = require('mongoose');

const specificationsSchema = new mongoose.Schema({
  engine: { type: String, trim: true },
  horsepower: { type: Number, min: 0 },
  seats: { type: Number, min: 1, max: 20 }
}, { _id: false });

const carSchema = new mongoose.Schema({
  brand: { type: String, required: true, trim: true, index: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number, required: true, min: 1886, max: new Date().getFullYear() + 1 },
  price: { type: Number, required: true, min: 0, index: true },
  mileage: { type: Number, required: true, min: 0 },
  fuelType: { type: String, required: true, enum: ['Gasoline', 'Diesel', 'Hybrid', 'Electric'] },
  transmission: { type: String, required: true, enum: ['Automatic', 'Manual'] },
  condition: { type: String, required: true, enum: ['New', 'Used'], index: true },
  color: { type: String, required: true, trim: true },
  isAvailable: { type: Boolean, default: true, index: true },
  isFeatured: { type: Boolean, default: false },
  images: [{ type: String, trim: true }],
  description: { type: String, required: true, trim: true },
  specifications: specificationsSchema,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
