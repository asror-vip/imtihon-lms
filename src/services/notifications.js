import pool from "../config/db.js"
import { NotFoundError } from "../utils/error.js"

class NotificationService {
    async getNotifications(req) {
        const notifications = await pool.query("select * from notifications where user_id=$1 and role=$2 order by created_at desc", [req.user.id, req.user.role])

        return {
            status: 200,
            data: notifications.rows
        }
    }

    async readNotification(req, next) {
        const { notificationId } = req.params

        const exist = await pool.query("select * from notifications where id=$1 and user_id=$2 and role=$3", [notificationId, req.user.id, req.user.role])
        if (!exist.rows.length) {
            return next(new NotFoundError(404, "Notification not found"))
        }

        await pool.query("update notifications set is_read=true where id=$1", [notificationId])

        return {
            status: 200,
            message: "Notification marked as read"
        }
    }

    async readAllNotifications(req) {
        await pool.query("update notifications set is_read=true where user_id=$1 and role=$2", [req.user.id, req.user.role])

        return {
            status: 200,
            message: "All notifications marked as read"
        }
    }

    async deleteNotification(req, next) {
        const { notificationId } = req.params

        const exist = await pool.query("select * from notifications where id=$1 and user_id=$2 and role=$3", [notificationId, req.user.id, req.user.role])
        if (!exist.rows.length) {
            return next(new NotFoundError(404, "Notification not found"))
        }

        await pool.query("delete from notifications where id=$1", [notificationId])

        return {
            status: 200,
            message: "Notification deleted"
        }
    }
}

const notificationService = new NotificationService()
export default notificationService
