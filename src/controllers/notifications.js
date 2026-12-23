import notificationService from "../services/notifications.js"

class NotificationController {
    async getNotifications(req, res, next) {
        let resData = await notificationService.getNotifications(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async readNotification(req, res, next) {
        let resData = await notificationService.readNotification(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async readAllNotifications(req, res, next) {
        let resData = await notificationService.readAllNotifications(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteNotification(req, res, next) {
        let resData = await notificationService.deleteNotification(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const notificationController = new NotificationController()
export default notificationController
