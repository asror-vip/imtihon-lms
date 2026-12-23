import express from "express"
import examController from "../controllers/exams.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/exams/:lessonId", authGuard, roleGuard("admin", "teacher", "assistant", "student"), examController.getExams)
    .post("/exams", authGuard, roleGuard("admin", "teacher"), middleware.createExam, examController.createExam)
    .patch("/exams/:examId", authGuard, roleGuard("admin", "teacher"), middleware.updateExam, examController.updateExam)
    .delete("/exams/:examId", authGuard, roleGuard("admin", "teacher"), examController.deleteExam)
    .post("/exams/:lessonId/submit", authGuard, roleGuard("student"), middleware.submitExam, examController.submitExam)
    .get("/exams/:lessonId/results", authGuard, roleGuard("admin", "teacher", "assistant", "student"), examController.getResults)

export default router
