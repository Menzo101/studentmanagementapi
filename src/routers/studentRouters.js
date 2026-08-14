import express from "express";
import { getAllStudent, createStudent, getStudentById, updateStudent, deleteStudent } from "../controllers/studentcontrollers.js";

const router = express.Router();

router.get("/students", getAllStudent);
router.post("/students", createStudent);
router.get("/students/:id", getStudentById);
router.patch("/students/:id", updateStudent)
router.delete("/students/:id", deleteStudent)

export default router; 