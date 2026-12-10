import express from "express"
import sectionController from "../controllers/sections.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/sections/:courseId", authGuard, roleGuard("teacher", "admin"), sectionController.getSectionByCourseId)
    .post("/sections", authGuard, roleGuard("teacher"), middleware.createSection, sectionController.createSection)
    .patch("/sections/:sectionId", authGuard, roleGuard("teacher", "admin"), middleware.updateSection, sectionController.updateSection)
    .delete("/sections/:sectionId", authGuard, roleGuard("teacher", "admin"), sectionController.deleteSection)

export default router
