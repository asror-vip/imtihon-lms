import express from "express"
import lessonFileController from "../controllers/lesson-files.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/lesson-files/:lessonId", authGuard, roleGuard("admin", "teacher", "assistant", "student"), lessonFileController.getLessonFiles)
    .post("/lesson-files", authGuard, roleGuard("admin", "teacher"), middleware.createLessonFile, lessonFileController.createLessonFile)
    .patch("/lesson-files/:fileId", authGuard, roleGuard("admin", "teacher"), middleware.updateLessonFile, lessonFileController.updateLessonFile)
    .delete("/lesson-files/:fileId", authGuard, roleGuard("admin", "teacher"), lessonFileController.deleteLessonFile)

export default router
