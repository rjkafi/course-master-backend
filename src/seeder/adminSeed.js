// src/seeder/adminSeed.js
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
dotenv.config();

const run = async () => {
  try {
    await connectDB();
    const adminEmail = "admin@coursemaster.com";
    const existing = await User.findOne({ email: adminEmail });
    if (existing) {
      console.log("Admin already exists");
      process.exit();
    }
    const hashed = await bcrypt.hash("Admin@123", 10);
    const admin = await User.create({
      name: "CourseMaster Admin",
      email: adminEmail,
      password: hashed,
      role: "admin",
    });
    console.log("Admin created:", adminEmail);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
