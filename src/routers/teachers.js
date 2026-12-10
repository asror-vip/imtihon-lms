import express from "express"
import teacherController from "../controllers/teachers.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/teachers/all", authGuard, roleGuard("admin"), teacherController.getAllTeachers)
    .get("/teachers/courses/my", authGuard, roleGuard("teacher"), teacherController.myCourses)
    .post("/teachers", authGuard, roleGuard("admin"), middleware.createTeachers, teacherController.createTeacher)
    .patch("/teachers/:teacherId", authGuard, roleGuard("admin"), middleware.updateTeachers, teacherController.updateTeacher)
    .delete("/teachers/:teacherId", authGuard, roleGuard("admin"), teacherController.deleteTeacher)

export default router
