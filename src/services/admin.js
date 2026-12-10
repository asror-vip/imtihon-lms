import pool from "../config/db.js"
import argon from "argon2"
import { ConflictError, NotFoundError } from "../utils/error.js"

class AdminServices {
    async getAllAdmins() {
        const admins = await pool.query("select id, fullname, phone, photo, status, created_at, role from admins")
        return {
            status: 200,
            data: admins.rows
        }
    }

    async createAdmin(req, next) {
        const { fullname, phone, password } = req.body

        const existAdmin = await pool.query("select * from admins where phone=$1", [phone])
        if (existAdmin.rows.length) {
            return next(new ConflictError(409, "Admin already exists with this phone"))
        }

        const hashPassword = await argon.hash(password)

        await pool.query("insert into admins(fullname,phone,password) values($1,$2,$3)", [fullname, phone, hashPassword])

        return {
            status: 201,
            message: "Admin created"
        }
    }

    async updateAdmin(req, next) {
        const { adminId } = req.params

        const existAdmin = await pool.query("select * from admins where id=$1", [adminId])
        if (!existAdmin.rows.length) {
            return next(new NotFoundError(404, "Admin not found"))
        }

        if (req.body.phone) {
            const existPhone = await pool.query("select * from admins where phone=$1 and id!=$2", [req.body.phone, adminId])
            if (existPhone.rows.length) {
                return next(new ConflictError(409, "Admin already exists with this phone"))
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

        await pool.query(`update admins set ${res} where id=$1`, [adminId])

        return {
            status: 200,
            message: "Admin updated"
        }
    }

    async deleteAdmin(req, next) {
        const { adminId } = req.params

        const existAdmin = await pool.query("select * from admins where id=$1", [adminId])
        if (!existAdmin.rows.length) {
            return next(new NotFoundError(404, "Admin not found"))
        }

        await pool.query("update admins set status='inactive' where id=$1", [adminId])

        return {
            status: 200,
            message: "Admin deleted"
        }
    }
}

const adminService = new AdminServices()
export default adminService
