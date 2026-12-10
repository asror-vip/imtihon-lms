import express from "express"
import authRouter from "./auth.js"
import adminRouter from "./admins.js"
import teacherRouter from "./teachers.js"
import assistantRouter from "./assistants.js"
import categoryRouter from "./categories.js"
import courseRouter from "./courses.js"
import sectionRouter from "./sections.js"
import lessonRouter from "./lessons.js"

const router = express.Router()

router.use(authRouter)
router.use(adminRouter)
router.use(teacherRouter)
router.use(assistantRouter)
router.use(categoryRouter)
router.use(courseRouter)
router.use(sectionRouter)
router.use(lessonRouter)

export default router
