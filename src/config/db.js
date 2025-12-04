// src/config/db.js
import mongoose from "mongoose";

export const connectDB = async () => {
  // const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.owhyi.mongodb.net/?appName=Cluster0";
  try {
    // course_master
    //XoawLT6CiH9vQ3zY
    const conn = await mongoose.connect(
      `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.owhyi.mongodb.net/?appName=Cluster0`
    );
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.log(err);
  }
};
