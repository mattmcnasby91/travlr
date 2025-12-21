const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

// Basic connect (modern Mongoose – no extra options needed)
mongoose.connect(dbURI);

// Connection events
mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
  console.log('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Close connection cleanly on app termination
process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log('Mongoose disconnected through app termination');
    process.exit(0);
  });
});

// Load models
require('./trips');
