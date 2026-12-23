import express from "express"
import notificationController from "../controllers/notifications.js"
import authGuard from "../middlewares/auth.guard.js"

const router = express.Router()

router
    .get("/notifications", authGuard, notificationController.getNotifications)
    .patch("/notifications/read-all", authGuard, notificationController.readAllNotifications)
    .patch("/notifications/:notificationId/read", authGuard, notificationController.readNotification)
    .delete("/notifications/:notificationId", authGuard, notificationController.deleteNotification)

export default router
