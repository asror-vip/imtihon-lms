import pool from "../config/db.js"
import argon from "argon2"
import { ConflictError, NotFoundError } from "../utils/error.js"

class StudentService {
    async getAllStudents() {
        const students = await pool.query("select id, fullname, phone, photo, status, is_verified, created_at, role from students")

        return {
            status: 200,
            data: students.rows
        }
    }

    async getStudentById(req, next) {
        const { studentId } = req.params

        const student = await pool.query("select id, fullname, phone, photo, status, is_verified, created_at, role from students where id=$1", [studentId])
        if (!student.rows.length) {
            return next(new NotFoundError(404, "Student not found"))
        }

        return {
            status: 200,
            data: student.rows[0]
        }
    }

    async createStudent(req, next) {
        const { fullname, phone, password } = req.body

        const existStudent = await pool.query("select * from students where phone=$1", [phone])
        const existTeacher = await pool.query("select * from teachers where phone=$1", [phone])
        const existAssistant = await pool.query("select * from assistants where phone=$1", [phone])
        const existAdmin = await pool.query("select * from admins where phone=$1", [phone])
        if (existStudent.rows.length || existTeacher.rows.length || existAssistant.rows.length || existAdmin.rows.length) {
            return next(new ConflictError(409, "Student already exists with this phone"))
        }

        const hash = await argon.hash(password)

        await pool.query("insert into students(fullname,phone,password,is_verified) values($1,$2,$3,true)", [fullname, phone, hash])

        return {
            status: 201,
            message: "Student created"
        }
    }

    async updateStudent(req, next) {
        const { studentId } = req.params

        const existStudent = await pool.query("select * from students where id=$1", [studentId])
        if (!existStudent.rows.length) {
            return next(new NotFoundError(404, "Student not found"))
        }

        if (req.body.phone) {
            const existPhone = await pool.query("select * from students where phone=$1 and id!=$2", [req.body.phone, studentId])
            const existTeacher = await pool.query("select * from teachers where phone=$1", [req.body.phone])
            const existAssistant = await pool.query("select * from assistants where phone=$1", [req.body.phone])
            const existAdmin = await pool.query("select * from admins where phone=$1", [req.body.phone])
            if (existPhone.rows.length || existTeacher.rows.length || existAssistant.rows.length || existAdmin.rows.length) {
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

        await pool.query(`update students set ${res} where id=$1`, [studentId])

        return {
            status: 200,
            message: "Student updated"
        }
    }

    async deleteStudent(req, next) {
        const { studentId } = req.params

        const existStudent = await pool.query("select * from students where id=$1", [studentId])
        if (!existStudent.rows.length) {
            return next(new NotFoundError(404, "Student not found"))
        }

        await pool.query("update students set status='inactive' where id=$1", [studentId])

        return {
            status: 200,
            message: "Student deleted"
        }
    }
}

const studentService = new StudentService()
export default studentService
