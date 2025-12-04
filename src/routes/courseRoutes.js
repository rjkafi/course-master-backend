// src/routes/courseRoutes.js
import express from "express";
import {
  createCourse,
  deleteCourse,
  enroll,
  getCourseById,
  listCourses,
  updateCourse,
} from "../controllers/courseController.js";

import { authorizeRoles, protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", listCourses);
router.get("/:id", getCourseById);

router.post("/", createCourse);
// protected
// router.post("/", protect, authorizeRoles("admin", "instructor"), createCourse);
router.put(
  "/:id",
  // protect,
  // authorizeRoles("admin", "instructor"),
  updateCourse
);
router.delete(
  "/:id",
  // protect,
  // authorizeRoles("admin", "instructor"),
  deleteCourse
);

// enroll
router.post("/:id/enroll", protect, authorizeRoles("student"), enroll);

export default router;
