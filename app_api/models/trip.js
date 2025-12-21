const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    length: {
      type: String,
      required: true,
      trim: true,
    },
    perPerson: {
      type: Number,
      required: true,
      min: 0,
    },
    start: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    resort: {
      type: String,
      default: '',
    },
  },
  {
    collection: 'trips',
  }
);

module.exports = mongoose.models.Trip || mongoose.model('Trip', tripSchema);