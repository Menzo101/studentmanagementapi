import express from "express";
import { registerStudent, loginUser, showProfile, logout } from "../controllers/authController.js";
import { authMiddlewares } from "../middlewares/authmiddleware.js";

const router = express.Router();

router.post("/register", registerStudent);
router.post("/login", loginUser)
router.get("/profile", authMiddlewares, showProfile)
router.get("/logout", logout)


export default router;