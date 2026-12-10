import express from "express"
import courseController from "../controllers/courses.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/courses/all", authGuard, roleGuard("admin"), courseController.getAllCourse)
    .post("/courses", authGuard, roleGuard("teacher"), middleware.createCourse, courseController.createCourse)
    .patch("/courses/:courseId", authGuard, roleGuard("teacher", "admin"), middleware.updateCourse, courseController.updateCourse)
    .delete("/courses/:courseId", authGuard, roleGuard("teacher", "admin"), courseController.deleteCourse)

export default router
