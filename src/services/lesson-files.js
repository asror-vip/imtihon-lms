import pool from "../config/db.js"
import { extname, join } from "path"
import { BadRequestError, ForbiddenError, NotFoundError } from "../utils/error.js"

class LessonFileService {
    async getLessonFiles(req, next) {
        const { lessonId } = req.params

        const existLesson = await pool.query("select * from lessons where id=$1", [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const files = await pool.query("select * from lesson_files where lesson_id=$1", [lessonId])

        return {
            status: 200,
            data: files.rows
        }
    }

    async createLessonFile(req, next) {
        if (!req.files || !req.files.file) {
            return next(new BadRequestError(400, "File is required"))
        }

        const { lesson_id, title } = req.body

        const existLesson = await pool.query("select * from lessons where id=$1", [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const permission = await pool.query("select c.teacher_id from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where l.id=$1", [lesson_id])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        let uploaded
        if (Array.isArray(req.files.file)) {
            uploaded = req.files.file
        } else {
            uploaded = [req.files.file]
        }

        for (let i = 0; i < uploaded.length; i++) {
            const file = uploaded[i]
            const filename = Date.now() + "_" + i + extname(file.name)
            await file.mv(join(process.cwd(), "src", "uploads", "files", filename))
            await pool.query("insert into lesson_files(lesson_id,title,file) values($1,$2,$3)", [lesson_id, title, filename])
        }

        return {
            status: 201,
            message: "Lesson file created"
        }
    }

    async updateLessonFile(req, next) {
        const { fileId } = req.params

        const existFile = await pool.query("select * from lesson_files where id=$1", [fileId])
        if (!existFile.rows.length) {
            return next(new NotFoundError(404, "Lesson file not found"))
        }

        const permission = await pool.query("select c.teacher_id from lesson_files lf inner join lessons l on l.id=lf.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where lf.id=$1", [fileId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        if (req.files && req.files.file) {
            let file = req.files.file
            const filename = Date.now() + extname(file.name)
            await file.mv(join(process.cwd(), "src", "uploads", "files", filename))
            req.body.file = filename
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update lesson_files set ${res} where id=$1`, [fileId])

        return {
            status: 200,
            message: "Lesson file updated"
        }
    }

    async deleteLessonFile(req, next) {
        const { fileId } = req.params

        const existFile = await pool.query("select * from lesson_files where id=$1", [fileId])
        if (!existFile.rows.length) {
            return next(new NotFoundError(404, "Lesson file not found"))
        }

        const permission = await pool.query("select c.teacher_id from lesson_files lf inner join lessons l on l.id=lf.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where lf.id=$1", [fileId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("delete from lesson_files where id=$1", [fileId])

        return {
            status: 200,
            message: "Lesson file deleted"
        }
    }
}

const lessonFileService = new LessonFileService()
export default lessonFileService
