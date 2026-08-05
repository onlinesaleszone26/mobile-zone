import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import connectToDatabase from '../lib/mongodb';
import dotenv from 'dotenv';

dotenv.config();

async function seedAdmin() {
  try {
    await connectToDatabase();
    console.log('Connected to database.');

    const adminExists = await User.findOne({ username: 'MOMINULADMIN' });
    if (adminExists) {
      console.log('Admin user already exists.');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('954846', salt);

    const admin = new User({
      username: 'MOMINULADMIN',
      email: 'admin@mobilzone.com',
      password: hashedPassword,
      role: 'admin',
      status: 'active',
    });

    await admin.save();
    console.log('Admin user seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
}

seedAdmin();
