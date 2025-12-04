// src/models/Course.js
import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  order: Number,
  videoUrl: String, // youtube/vimeo links
  content: String,
});

const batchSchema = new mongoose.Schema({
  name: String,
  startDate: Date,
  endDate: Date,
});

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  description: String,
  instructor: { type: String, index: true },
  price: { type: Number, default: 0, index: true },
  category: { type: String, index: true },
  tags: [String],
  lessons: [lessonSchema],
  batches: [batchSchema],
  createdAt: { type: Date, default: Date.now },
});

// add text index for search
courseSchema.index({
  title: "text",
  description: "text",
  instructor: "text",
  tags: "text",
});

export default mongoose.model("Course", courseSchema);
