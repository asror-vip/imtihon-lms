import express from "express"
import categoryController from "../controllers/categories.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/categories/all", categoryController.getAllCategory)
    .post("/categories", authGuard, roleGuard("admin"), middleware.createCategory, categoryController.createCategory)
    .patch("/categories/:categoryId", authGuard, roleGuard("admin"), middleware.updateCategory, categoryController.updateCategory)
    .delete("/categories/:categoryId", authGuard, roleGuard("admin"), categoryController.deleteCategory)

export default router
