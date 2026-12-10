import pool from "../config/db.js"
import argon from "argon2"
import { ConflictError, NotFoundError } from "../utils/error.js"

class AssistantService {
    async getAllAssistants() {
        const assistants = await pool.query("select id, fullname, phone, photo, course_id, created_at, role, status from assistants")

        return {
            status: 200,
            data: assistants.rows
        }
    }

    async createAssistant(req, next) {
        const { fullname, phone, password, course_id } = req.body

        const existAssistant = await pool.query("select * from assistants where phone=$1", [phone])
        const existTeacher = await pool.query("select * from teachers where phone=$1", [phone])
        const existAdmin = await pool.query("select * from admins where phone=$1", [phone])
        if (existAssistant.rows.length || existTeacher.rows.length || existAdmin.rows.length) {
            return next(new ConflictError(409, "Assistant already exists with this phone"))
        }

        if (course_id) {
            const existCourse = await pool.query("select * from courses where id=$1", [course_id])
            if (!existCourse.rows.length) {
                return next(new NotFoundError(404, "Course not found"))
            }
        }

        const hash = await argon.hash(password)

        await pool.query("insert into assistants(fullname,phone,password,course_id) values($1,$2,$3,$4)", [fullname, phone, hash, course_id])

        return {
            status: 201,
            message: "Assistant created"
        }
    }

    async updateAssistant(req, next) {
        const { assistantId } = req.params

        const existAssistant = await pool.query("select * from assistants where id=$1", [assistantId])
        if (!existAssistant.rows.length) {
            return next(new NotFoundError(404, "Assistant not found"))
        }

        if (req.body.phone) {
            const existPhone = await pool.query("select * from assistants where phone=$1 and id!=$2", [req.body.phone, assistantId])
            const existTeacher = await pool.query("select * from teachers where phone=$1", [req.body.phone])
            const existAdmin = await pool.query("select * from admins where phone=$1", [req.body.phone])
            if (existPhone.rows.length || existTeacher.rows.length || existAdmin.rows.length) {
                return next(new ConflictError(409, "Phone already exists"))
            }
        }

        if (req.body.course_id) {
            const existCourse = await pool.query("select * from courses where id=$1", [req.body.course_id])
            if (!existCourse.rows.length) {
                return next(new NotFoundError(404, "Course not found"))
            }
        }

        if (req.body.password) {
            req.body.password = await argon.hash(req.body.password)
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update assistants set ${res} where id=$1`, [assistantId])

        return {
            status: 200,
            message: "Assistant updated"
        }
    }

    async deleteAssistant(req, next) {
        const { assistantId } = req.params

        const existAssistant = await pool.query("select * from assistants where id=$1", [assistantId])
        if (!existAssistant.rows.length) {
            return next(new NotFoundError(404, "Assistant not found"))
        }

        await pool.query("update assistants set status='inactive' where id=$1", [assistantId])

        return {
            status: 200,
            message: "Assistant deleted"
        }
    }
}

const assistantService = new AssistantService()
export default assistantService
