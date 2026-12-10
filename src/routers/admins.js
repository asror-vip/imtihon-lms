import express from "express"
import adminController from "../controllers/admins.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/admins/all", authGuard, roleGuard("admin"), adminController.getAllAdmins)
    .post("/admins", middleware.createAdmin, adminController.createAdmin)
    .patch("/admins/:adminId", authGuard, roleGuard("admin"), middleware.updateAdmin, adminController.updateAdmin)
    .delete("/admins/:adminId", authGuard, roleGuard("admin"), adminController.deleteAdmin)

export default router
