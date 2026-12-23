import express from "express"
import authController from "../controllers/auth.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .post("/login", middleware.login, authController.login)
    .post("/register", middleware.register, authController.register)
    .post("/otp/verify", middleware.verifyOtp, authController.verifyOtp)
    .post("/otp/resend", middleware.resendOtp, authController.resendOtp)
    .post("/password/forgot", middleware.forgotPassword, authController.forgotPassword)
    .post("/password/reset", middleware.resetPassword, authController.resetPassword)
    .post("/token/refresh", middleware.refreshToken, authController.refreshToken)

export default router
