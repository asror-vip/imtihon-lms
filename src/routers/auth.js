import express from "express"
import authController from "../controllers/auth.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .post("/login", middleware.login, authController.login)

export default router
