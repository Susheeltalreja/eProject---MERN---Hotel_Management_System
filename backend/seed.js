const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Room = require('./models/Room');

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Clear existing
    await User.deleteMany();
    await Room.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@luxurystay.com',
      password: hashedPassword,
      role: 'Admin',
      phone: '1234567890'
    });

    // Create Staff
    await User.create({
        name: 'Jane Reception',
        email: 'reception@luxurystay.com',
        password: hashedPassword,
        role: 'Receptionist'
    });

    // Create Rooms
    await Room.create([
      { roomNumber: '101', type: 'Single', capacity: 1, pricePerNight: 100, status: 'Available', amenities: ['Wi-Fi', 'TV'] },
      { roomNumber: '102', type: 'Double', capacity: 2, pricePerNight: 150, status: 'Available', amenities: ['Wi-Fi', 'TV', 'Mini-bar'] },
      { roomNumber: '201', type: 'Suite', capacity: 4, pricePerNight: 350, status: 'Available', amenities: ['Wi-Fi', 'TV', 'Mini-bar', 'Balcony', 'Jacuzzi'] }
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
