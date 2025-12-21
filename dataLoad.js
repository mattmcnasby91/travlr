const mongoose = require('mongoose');

// Initialize DB connection & Trip model
require('./app_server/models/db');      // this connects to MongoDB
require('./app_server/models/trip');    // this registers the Trip model

const Trip = mongoose.model('Trip');
const tripsData = require('./app_server/models/trips.json');

const seedTrips = async () => {
  try {
    console.log('Clearing existing trips...');
    await Trip.deleteMany({});

    console.log('Inserting sample trips...');
    await Trip.insertMany(tripsData);

    console.log(`Inserted ${tripsData.length} trips.`);
  } catch (err) {
    console.error('Error seeding trips:', err);
  } finally {
    mongoose.connection.close(() => {
      console.log('MongoDB connection closed.');
    });
  }
};

mongoose.connection.on('connected', () => {
  console.log('MongoDB connected, starting seed...');
  seedTrips();
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});
