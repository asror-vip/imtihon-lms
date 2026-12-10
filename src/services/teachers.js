import pool from "../config/db.js"
import argon from "argon2"
import { ConflictError, NotFoundError } from "../utils/error.js"

class TeacherService {
    async getAllTeachers() {
        const teachers = await pool.query("select id, fullname, phone, photo, experiences, job, site, description, facebook, telegram, instagram, linkedin, github, created_at, role, status from teachers")

        return {
            status: 200,
            data: teachers.rows
        }
    }

    async myCourses(req) {
        const courses = await pool.query("select * from courses where teacher_id=$1", [req.user.id])

        return {
            status: 200,
            data: courses.rows
        }
    }

    async createTeacher(req, next) {
        const { fullname, phone, password, experiences, job, site, description, facebook, telegram, instagram, github, linkedin } = req.body

        const existTeacher = await pool.query("select * from teachers where phone=$1", [phone])
        const existAdmin = await pool.query("select * from admins where phone=$1", [phone])
        if (existTeacher.rows.length || existAdmin.rows.length) {
            return next(new ConflictError(409, "Teacher already exists with this phone"))
        }

        const hash = await argon.hash(password)

        await pool.query("insert into teachers(fullname, phone, password, experiences, job, site, description, facebook, telegram, instagram, github, linkedin) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)",
            [fullname, phone, hash, experiences, job, site, description, facebook, telegram, instagram, github, linkedin])

        return {
            status: 201,
            message: "Teacher created"
        }
    }

    async updateTeacher(req, next) {
        const { teacherId } = req.params

        const existTeacher = await pool.query("select * from teachers where id=$1", [teacherId])
        if (!existTeacher.rows.length) {
            return next(new NotFoundError(404, "Teacher not found"))
        }

        if (req.body.phone) {
            const existPhone = await pool.query("select * from teachers where phone=$1 and id!=$2", [req.body.phone, teacherId])
            const existAdmin = await pool.query("select * from admins where phone=$1", [req.body.phone])
            if (existPhone.rows.length || existAdmin.rows.length) {
                return next(new ConflictError(409, "Phone already exists"))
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

        await pool.query(`update teachers set ${res} where id=$1`, [teacherId])

        return {
            status: 200,
            message: "Teacher updated"
        }
    }

    async deleteTeacher(req, next) {
        const { teacherId } = req.params

        const existTeacher = await pool.query("select * from teachers where id=$1", [teacherId])
        if (!existTeacher.rows.length) {
            return next(new NotFoundError(404, "Teacher not found"))
        }

        await pool.query("update teachers set status='inactive' where id=$1", [teacherId])

        return {
            status: 200,
            message: "Teacher deleted"
        }
    }
}

const teacherService = new TeacherService()
export default teacherService
