import argon from "argon2"
import pool from "../config/db.js"
import { BadRequestError, ConflictError, NotFoundError } from "../utils/error.js"
import JWT from "jsonwebtoken"

class AuthService {
    async login(req, next) {
        const { phone, password } = req.body

        let existUser = await pool.query("select * from admins where phone=$1", [phone])
        if (!existUser.rows.length) {
            existUser = await pool.query("select * from teachers where phone=$1", [phone])
        }
        if (!existUser.rows.length) {
            existUser = await pool.query("select * from assistants where phone=$1", [phone])
        }
        if (!existUser.rows.length) {
            existUser = await pool.query("select * from students where phone=$1", [phone])
        }

        if (!existUser.rows.length) {
            return next(new NotFoundError(404, "User NotFound with this phone or password"))
        }

        if (!await argon.verify(existUser.rows[0].password, password)) {
            return next(new NotFoundError(404, "User NotFound with this phone or password"))
        }

        let user = existUser.rows[0]

        if (user.status == "inactive") {
            return next(new BadRequestError(400, "Account is inactive"))
        }

        return {
            status: 201,
            message: "You are login!",
            role: user.role,
            accessToken: JWT.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30m" }),
            refreshToken: JWT.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: "24h" })
        }
    }

    async register(req, next) {
        const { fullname, phone, password } = req.body

        const existStudent = await pool.query("select * from students where phone=$1", [phone])
        const existTeacher = await pool.query("select * from teachers where phone=$1", [phone])
        const existAssistant = await pool.query("select * from assistants where phone=$1", [phone])
        const existAdmin = await pool.query("select * from admins where phone=$1", [phone])
        if (existStudent.rows.length || existTeacher.rows.length || existAssistant.rows.length || existAdmin.rows.length) {
            return next(new ConflictError(409, "User already exists with this phone"))
        }

        const hash = await argon.hash(password)

        await pool.query("insert into students(fullname,phone,password) values($1,$2,$3)", [fullname, phone, hash])

        const code = String(Math.floor(100000 + Math.random() * 900000))
        await pool.query("delete from otps where phone=$1 and type='register'", [phone])
        await pool.query("insert into otps(phone,code,type,expires_at) values($1,$2,'register',NOW() + INTERVAL '2 minutes')", [phone, code])

        return {
            status: 201,
            message: "OTP sent",
            code: code
        }
    }

    async verifyOtp(req, next) {
        const { phone, code, type } = req.body

        const existOtp = await pool.query("select * from otps where phone=$1 and code=$2 and type=$3", [phone, code, type])
        if (!existOtp.rows.length) {
            return next(new BadRequestError(400, "Invalid OTP code"))
        }

        if (new Date(existOtp.rows[0].expires_at) < new Date()) {
            return next(new BadRequestError(400, "OTP code expired"))
        }

        if (type == "register") {
            const student = await pool.query("update students set is_verified=true where phone=$1 returning id, phone, role", [phone])
            if (!student.rows.length) {
                return next(new NotFoundError(404, "Student not found"))
            }
            await pool.query("delete from otps where phone=$1 and type='register'", [phone])

            let user = student.rows[0]

            return {
                status: 200,
                message: "Account verified",
                role: user.role,
                accessToken: JWT.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30m" }),
                refreshToken: JWT.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: "24h" })
            }
        }

        return {
            status: 200,
            message: "OTP verified"
        }
    }

    async resendOtp(req, next) {
        const { phone, type } = req.body

        let existUser = await pool.query("select * from students where phone=$1", [phone])
        if (type == "reset" && !existUser.rows.length) {
            existUser = await pool.query("select * from admins where phone=$1", [phone])
        }
        if (type == "reset" && !existUser.rows.length) {
            existUser = await pool.query("select * from teachers where phone=$1", [phone])
        }
        if (type == "reset" && !existUser.rows.length) {
            existUser = await pool.query("select * from assistants where phone=$1", [phone])
        }

        if (!existUser.rows.length) {
            return next(new NotFoundError(404, "User not found"))
        }

        const code = String(Math.floor(100000 + Math.random() * 900000))
        await pool.query("delete from otps where phone=$1 and type=$2", [phone, type])
        await pool.query("insert into otps(phone,code,type,expires_at) values($1,$2,$3,NOW() + INTERVAL '2 minutes')", [phone, code, type])

        return {
            status: 200,
            message: "OTP resent",
            code: code
        }
    }

    async forgotPassword(req, next) {
        const { phone } = req.body

        let existUser = await pool.query("select * from admins where phone=$1", [phone])
        if (!existUser.rows.length) {
            existUser = await pool.query("select * from teachers where phone=$1", [phone])
        }
        if (!existUser.rows.length) {
            existUser = await pool.query("select * from assistants where phone=$1", [phone])
        }
        if (!existUser.rows.length) {
            existUser = await pool.query("select * from students where phone=$1", [phone])
        }

        if (!existUser.rows.length) {
            return next(new NotFoundError(404, "User not found with this phone"))
        }

        const code = String(Math.floor(100000 + Math.random() * 900000))
        await pool.query("delete from otps where phone=$1 and type='reset'", [phone])
        await pool.query("insert into otps(phone,code,type,expires_at) values($1,$2,'reset',NOW() + INTERVAL '2 minutes')", [phone, code])

        return {
            status: 200,
            message: "OTP sent",
            code: code
        }
    }

    async resetPassword(req, next) {
        const { phone, code, password } = req.body

        const existOtp = await pool.query("select * from otps where phone=$1 and code=$2 and type='reset'", [phone, code])
        if (!existOtp.rows.length) {
            return next(new BadRequestError(400, "Invalid OTP code"))
        }

        if (new Date(existOtp.rows[0].expires_at) < new Date()) {
            return next(new BadRequestError(400, "OTP code expired"))
        }

        let table = null
        let existUser = await pool.query("select id from admins where phone=$1", [phone])
        if (existUser.rows.length) {
            table = "admins"
        }
        if (!table) {
            existUser = await pool.query("select id from teachers where phone=$1", [phone])
            if (existUser.rows.length) {
                table = "teachers"
            }
        }
        if (!table) {
            existUser = await pool.query("select id from assistants where phone=$1", [phone])
            if (existUser.rows.length) {
                table = "assistants"
            }
        }
        if (!table) {
            existUser = await pool.query("select id from students where phone=$1", [phone])
            if (existUser.rows.length) {
                table = "students"
            }
        }

        if (!table) {
            return next(new NotFoundError(404, "User not found"))
        }

        const hash = await argon.hash(password)
        await pool.query(`update ${table} set password=$1 where phone=$2`, [hash, phone])
        await pool.query("delete from otps where phone=$1 and type='reset'", [phone])

        return {
            status: 200,
            message: "Password updated"
        }
    }

    async refreshToken(req, next) {
        const { refreshToken } = req.body

        try {
            const user = JWT.verify(refreshToken, process.env.JWT_SECRET)

            return {
                status: 200,
                accessToken: JWT.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30m" }),
                refreshToken: JWT.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: "24h" })
            }
        } catch (error) {
            return next(new BadRequestError(400, error.message))
        }
    }
}

const authService = new AuthService()
export default authService
