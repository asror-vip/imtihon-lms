import express from "express"
import homeworkController from "../controllers/homeworks.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/homeworks/:lessonId", authGuard, roleGuard("admin", "teacher", "assistant", "student"), homeworkController.getHomeworks)
    .post("/homeworks", authGuard, roleGuard("admin", "teacher"), middleware.createHomework, homeworkController.createHomework)
    .patch("/homeworks/:homeworkId", authGuard, roleGuard("admin", "teacher"), middleware.updateHomework, homeworkController.updateHomework)
    .delete("/homeworks/:homeworkId", authGuard, roleGuard("admin", "teacher"), homeworkController.deleteHomework)
    .get("/homeworks/:homeworkId/submissions", authGuard, roleGuard("admin", "teacher", "assistant"), homeworkController.getSubmissions)
    .post("/homeworks/:homeworkId/submit", authGuard, roleGuard("student"), middleware.submitHomework, homeworkController.submitHomework)
    .patch("/homeworks/submissions/:submissionId", authGuard, roleGuard("admin", "teacher", "assistant"), middleware.checkSubmission, homeworkController.checkSubmission)

export default router
