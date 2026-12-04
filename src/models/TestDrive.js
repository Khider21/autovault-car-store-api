const mongoose = require('mongoose');

const testDriveSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true, index: true },
  requestedDate: { type: Date, required: true, index: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Completed', 'Cancelled'], default: 'Pending', index: true },
  notes: { type: String, trim: true, maxlength: 1000 }
}, { timestamps: true });

module.exports = mongoose.model('TestDrive', testDriveSchema);
