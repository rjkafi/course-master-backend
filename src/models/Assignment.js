// src/models/Assignment.js
import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  lessonOrder: Number,
  submission: String, // google drive link or text
  grade: Number,
  feedback: String,
  submittedAt: { type: Date, default: Date.now },
  reviewed: { type: Boolean, default: false },
});

export default mongoose.model("Assignment", assignmentSchema);
