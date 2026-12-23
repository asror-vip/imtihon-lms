import express from "express"
import authRouter from "./auth.js"
import adminRouter from "./admins.js"
import teacherRouter from "./teachers.js"
import assistantRouter from "./assistants.js"
import studentRouter from "./students.js"
import profileRouter from "./profile.js"
import notificationRouter from "./notifications.js"
import categoryRouter from "./categories.js"
import courseRouter from "./courses.js"
import sectionRouter from "./sections.js"
import lessonRouter from "./lessons.js"
import lessonFileRouter from "./lesson-files.js"
import homeworkRouter from "./homeworks.js"
import examRouter from "./exams.js"

const router = express.Router()

router.use(authRouter)
router.use(adminRouter)
router.use(teacherRouter)
router.use(assistantRouter)
router.use(studentRouter)
router.use(profileRouter)
router.use(notificationRouter)
router.use(categoryRouter)
router.use(courseRouter)
router.use(sectionRouter)
router.use(lessonRouter)
router.use(lessonFileRouter)
router.use(homeworkRouter)
router.use(examRouter)

export default router
