// src/controllers/courseController.js
import Joi from "joi";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";

// create course (admin/instructor)
export const createCourse = async (req, res) => {
  const schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().allow(""),
    instructor: Joi.string().required(),
    price: Joi.number().min(0).required(),
    category: Joi.string().allow(""),
    tags: Joi.array().items(Joi.string()).optional(),
  });
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const course = await Course.create(req.body);
  res.status(201).json(course);
};

// update course
export const updateCourse = async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
};

// get course details (populate minimal)
export const getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
};

// delete course
export const deleteCourse = async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json({ message: "Course deleted" });
};

// list courses with pagination, search, filter, sort
export const listCourses = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || "";
  const category = req.query.category || "";
  const minPrice = parseFloat(req.query.minPrice) || 0;
  const maxPrice = parseFloat(req.query.maxPrice) || Number.MAX_SAFE_INTEGER;
  const sort = req.query.sort || ""; // price_asc, price_desc, newest

  // build query
  let filter = {
    price: { $gte: minPrice, $lte: maxPrice },
  };
  if (category) filter.category = category;
  if (search) filter.$text = { $search: search };

  let query = Course.find(filter);

  // sort
  if (sort === "price_asc") query = query.sort({ price: 1 });
  else if (sort === "price_desc") query = query.sort({ price: -1 });
  else query = query.sort({ createdAt: -1 });

  const total = await Course.countDocuments(filter);
  const courses = await query
    .skip((page - 1) * limit)
    .limit(limit)
    .lean();

  res.json({
    page,
    totalPages: Math.ceil(total / limit),
    total,
    courses,
  });
};

// enroll (student)
export const enroll = async (req, res) => {
  const { courseId, batchName } = req.body;
  const existing = await Enrollment.findOne({
    student: req.user._id,
    course: courseId,
  });
  if (existing) return res.status(400).json({ message: "Already enrolled" });

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: courseId,
    batchName,
  });
  res.status(201).json(enrollment);
};
