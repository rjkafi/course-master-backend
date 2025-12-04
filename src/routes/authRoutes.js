// src/routes/authRoutes.js
import express from "express";
import { getAllUsers, login, register } from "../controllers/authController.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/all-users", getAllUsers);
// Admin-only route
// router.get("/all-users", protect, authorizeRoles("admin"), getAllUsers);

export default router;
