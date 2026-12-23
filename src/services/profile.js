import pool from "../config/db.js"
import argon from "argon2"
import { extname, join } from "path"
import { ConflictError, NotFoundError, UnSupportedMediaTypeError } from "../utils/error.js"

const tables = {
    admin: "admins",
    teacher: "teachers",
    assistant: "assistants",
    student: "students"
}

class ProfileService {
    async getProfile(req, next) {
        const table = tables[req.user.role]
        const user = await pool.query(`select * from ${table} where id=$1`, [req.user.id])

        if (!user.rows.length) {
            return next(new NotFoundError(404, "User not found"))
        }

        const data = user.rows[0]
        delete data.password

        return {
            status: 200,
            data: data
        }
    }

    async updateProfile(req, next) {
        const table = tables[req.user.role]
        const userId = req.user.id

        const existUser = await pool.query(`select * from ${table} where id=$1`, [userId])
        if (!existUser.rows.length) {
            return next(new NotFoundError(404, "User not found"))
        }

        if (req.body.phone) {
            for (let role in tables) {
                const t = tables[role]
                let check
                if (role == req.user.role) {
                    check = await pool.query(`select id from ${t} where phone=$1 and id!=$2`, [req.body.phone, userId])
                } else {
                    check = await pool.query(`select id from ${t} where phone=$1`, [req.body.phone])
                }
                if (check.rows.length) {
                    return next(new ConflictError(409, "Phone already exists"))
                }
            }
        }

        if (req.body.password) {
            req.body.password = await argon.hash(req.body.password)
        }

        if (req.files && req.files.photo) {
            const { photo } = req.files
            let allowedTypes = [".jpeg", ".jpg", ".png", ".svg"]
            if (!allowedTypes.includes(extname(photo.name))) {
                return next(new UnSupportedMediaTypeError(415, "Invalid file type"))
            }
            const photoName = Date.now() + extname(photo.name)
            await photo.mv(join(process.cwd(), "src", "uploads", "images", photoName))
            req.body.photo = photoName
        }

        if (req.user.role != "teacher") {
            let allowedFields = ["fullname", "phone", "password", "photo"]
            for (let key in req.body) {
                if (!allowedFields.includes(key)) {
                    delete req.body[key]
                }
            }
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update ${table} set ${res} where id=$1`, [userId])

        return {
            status: 200,
            message: "Profile updated"
        }
    }
}

const profileService = new ProfileService()
export default profileService
