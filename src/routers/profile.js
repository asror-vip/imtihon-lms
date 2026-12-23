import express from "express"
import profileController from "../controllers/profile.js"
import authGuard from "../middlewares/auth.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/profile", authGuard, profileController.getProfile)
    .patch("/profile", authGuard, middleware.updateProfile, profileController.updateProfile)

export default router
