import express from "express"
import lessonController from "../controllers/lessons.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/lessons/all", authGuard, roleGuard("teacher", "admin"), lessonController.getLessons)
    .get("/lessons/:sectionId", authGuard, roleGuard("teacher", "admin", "assistant"), lessonController.getLessonsBySectionId)
    .post("/lessons", authGuard, roleGuard("teacher"), middleware.createLesson, lessonController.createLesson)
    .patch("/lessons/:lessonId", authGuard, roleGuard("teacher"), middleware.updateLesson, lessonController.updateLesson)
    .delete("/lessons/:lessonId", authGuard, roleGuard("teacher", "admin"), lessonController.deleteLesson)

export default router
