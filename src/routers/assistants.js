import express from "express"
import assistantController from "../controllers/assistants.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import middleware from "../middlewares/validations.js"

const router = express.Router()

router
    .get("/assistants/all", authGuard, roleGuard("admin", "teacher"), assistantController.getAllAssistants)
    .post("/assistants", authGuard, roleGuard("admin", "teacher"), middleware.createAssistant, assistantController.createAssistant)
    .patch("/assistants/:assistantId", authGuard, roleGuard("admin", "teacher"), middleware.updateAssistant, assistantController.updateAssistant)
    .delete("/assistants/:assistantId", authGuard, roleGuard("admin", "teacher"), assistantController.deleteAssistant)

export default router
