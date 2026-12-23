import express from "express"
import studentController from "../controllers/students.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/students/all", authGuard, roleGuard("admin", "teacher"), studentController.getAllStudents)
    .get("/students/:studentId", authGuard, roleGuard("admin", "teacher"), studentController.getStudentById)
    .post("/students", authGuard, roleGuard("admin"), middleware.createStudent, studentController.createStudent)
    .patch("/students/:studentId", authGuard, roleGuard("admin"), middleware.updateStudent, studentController.updateStudent)
    .delete("/students/:studentId", authGuard, roleGuard("admin"), studentController.deleteStudent)

export default router
