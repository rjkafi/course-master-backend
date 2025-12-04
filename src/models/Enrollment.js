// src/models/Enrollment.js
import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
    index: true,
  },
  batchName: String,
  progress: { type: Number, default: 0 }, // percent
  completedLessons: [{ type: Number }], // store lesson.order numbers
  enrolledAt: { type: Date, default: Date.now },
});

export default mongoose.model("Enrollment", enrollmentSchema);
