import pool from "../config/db.js"
import { extname, join } from "path"
import { BadRequestError, ForbiddenError, NotFoundError } from "../utils/error.js"

class LessonService {
    async getLessons(req) {
        let lessons
        if (req.user.role == "admin") {
            lessons = await pool.query("select * from lessons")
        } else {
            lessons = await pool.query("select l.* from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where c.teacher_id=$1", [req.user.id])
        }

        return {
            status: 200,
            data: lessons.rows
        }
    }

    async getLessonsBySectionId(req, next) {
        const { sectionId } = req.params

        const existSection = await pool.query("select * from sections where id=$1", [sectionId])
        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Section not found"))
        }

        const permission = await pool.query("select c.teacher_id, s.course_id from sections s inner join courses c on c.id=s.course_id where s.id=$1", [sectionId])

        if (req.user.role == "teacher" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        if (req.user.role == "assistant") {
            const assistant = await pool.query("select course_id from assistants where id=$1", [req.user.id])
            if (!assistant.rows.length || assistant.rows[0].course_id != permission.rows[0].course_id) {
                return next(new ForbiddenError(403, "You don't have permission"))
            }
        }

        const lessons = await pool.query("select * from lessons where section_id=$1", [sectionId])

        return {
            status: 200,
            data: lessons.rows
        }
    }

    async createLesson(req, next) {
        if (!req.files || !req.files.file) {
            return next(new BadRequestError(400, "Lesson file is required"))
        }

        const { file } = req.files
        const { section_id, name, description } = req.body
        const teacherId = req.user.id

        const existSection = await pool.query("select * from sections where id=$1", [section_id])
        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Section not found"))
        }

        const permission = await pool.query("select c.teacher_id from sections s inner join courses c on c.id=s.course_id where s.id=$1", [section_id])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        const filename = Date.now() + extname(file.name)
        await file.mv(join(process.cwd(), "src", "uploads", "videos", filename))

        await pool.query("insert into lessons(section_id,name,description,file) values($1,$2,$3,$4)", [section_id, name, description, filename])

        return {
            status: 201,
            message: "Lesson created"
        }
    }

    async updateLesson(req, next) {
        const { lessonId } = req.params

        const existLesson = await pool.query("select * from lessons where id=$1", [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const permission = await pool.query("select c.teacher_id from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where l.id=$1", [lessonId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        if (req.files && req.files.file) {
            let file = req.files.file
            const filename = Date.now() + extname(file.name)
            await file.mv(join(process.cwd(), "src", "uploads", "videos", filename))
            req.body.file = filename
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update lessons set ${res} where id=$1`, [lessonId])

        return {
            status: 200,
            message: "Lesson updated"
        }
    }

    async deleteLesson(req, next) {
        const { lessonId } = req.params

        const existLesson = await pool.query("select * from lessons where id=$1", [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const permission = await pool.query("select c.teacher_id from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where l.id=$1", [lessonId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("delete from lessons where id=$1", [lessonId])

        return {
            status: 200,
            message: "Lesson deleted"
        }
    }
}

const lessonService = new LessonService()
export default lessonService
