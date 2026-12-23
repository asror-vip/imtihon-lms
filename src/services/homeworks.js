import pool from "../config/db.js"
import { extname, join } from "path"
import { BadRequestError, ForbiddenError, NotFoundError } from "../utils/error.js"

class HomeworkService {
    async getHomeworks(req, next) {
        const { lessonId } = req.params

        const existLesson = await pool.query("select * from lessons where id=$1", [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const homeworks = await pool.query("select * from homeworks where lesson_id=$1", [lessonId])

        return {
            status: 200,
            data: homeworks.rows
        }
    }

    async createHomework(req, next) {
        const { lesson_id, task } = req.body

        const existLesson = await pool.query("select * from lessons where id=$1", [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const permission = await pool.query("select c.teacher_id from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where l.id=$1", [lesson_id])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        let filename = null
        if (req.files && req.files.file) {
            let file = req.files.file
            filename = Date.now() + extname(file.name)
            await file.mv(join(process.cwd(), "src", "uploads", "files", filename))
        }

        await pool.query("insert into homeworks(lesson_id,task,file) values($1,$2,$3)", [lesson_id, task, filename])

        return {
            status: 201,
            message: "Homework created"
        }
    }

    async updateHomework(req, next) {
        const { homeworkId } = req.params

        const existHomework = await pool.query("select * from homeworks where id=$1", [homeworkId])
        if (!existHomework.rows.length) {
            return next(new NotFoundError(404, "Homework not found"))
        }

        const permission = await pool.query("select c.teacher_id from homeworks h inner join lessons l on l.id=h.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where h.id=$1", [homeworkId])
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

        await pool.query(`update homeworks set ${res} where id=$1`, [homeworkId])

        return {
            status: 200,
            message: "Homework updated"
        }
    }

    async deleteHomework(req, next) {
        const { homeworkId } = req.params

        const existHomework = await pool.query("select * from homeworks where id=$1", [homeworkId])
        if (!existHomework.rows.length) {
            return next(new NotFoundError(404, "Homework not found"))
        }

        const permission = await pool.query("select c.teacher_id from homeworks h inner join lessons l on l.id=h.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where h.id=$1", [homeworkId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("delete from homeworks where id=$1", [homeworkId])

        return {
            status: 200,
            message: "Homework deleted"
        }
    }

    async getSubmissions(req, next) {
        const { homeworkId } = req.params

        const existHomework = await pool.query("select * from homeworks where id=$1", [homeworkId])
        if (!existHomework.rows.length) {
            return next(new NotFoundError(404, "Homework not found"))
        }

        const permission = await pool.query("select c.teacher_id, s.course_id from homeworks h inner join lessons l on l.id=h.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where h.id=$1", [homeworkId])

        if (req.user.role == "teacher" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        if (req.user.role == "assistant") {
            const assistant = await pool.query("select course_id from assistants where id=$1", [req.user.id])
            if (!assistant.rows.length || assistant.rows[0].course_id != permission.rows[0].course_id) {
                return next(new ForbiddenError(403, "You don't have permission"))
            }
        }

        const submissions = await pool.query("select hs.*, st.fullname, st.phone from homework_submissions hs inner join students st on st.id=hs.student_id where hs.homework_id=$1 order by hs.created_at desc", [homeworkId])

        return {
            status: 200,
            data: submissions.rows
        }
    }

    async submitHomework(req, next) {
        const { homeworkId } = req.params
        const { text } = req.body

        const existHomework = await pool.query("select * from homeworks where id=$1", [homeworkId])
        if (!existHomework.rows.length) {
            return next(new NotFoundError(404, "Homework not found"))
        }

        if (!text && (!req.files || !req.files.file)) {
            return next(new BadRequestError(400, "Text or file is required"))
        }

        let filename = null
        if (req.files && req.files.file) {
            let file = req.files.file
            filename = Date.now() + extname(file.name)
            await file.mv(join(process.cwd(), "src", "uploads", "files", filename))
        }

        await pool.query("insert into homework_submissions(homework_id,student_id,text,file) values($1,$2,$3,$4)", [homeworkId, req.user.id, text || null, filename])

        return {
            status: 201,
            message: "Homework submitted"
        }
    }

    async checkSubmission(req, next) {
        const { submissionId } = req.params
        const { status, comment, score } = req.body

        const existSubmission = await pool.query("select * from homework_submissions where id=$1", [submissionId])
        if (!existSubmission.rows.length) {
            return next(new NotFoundError(404, "Submission not found"))
        }

        const permission = await pool.query("select c.teacher_id, s.course_id from homework_submissions hs inner join homeworks h on h.id=hs.homework_id inner join lessons l on l.id=h.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where hs.id=$1", [submissionId])

        if (req.user.role == "teacher" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        if (req.user.role == "assistant") {
            const assistant = await pool.query("select course_id from assistants where id=$1", [req.user.id])
            if (!assistant.rows.length || assistant.rows[0].course_id != permission.rows[0].course_id) {
                return next(new ForbiddenError(403, "You don't have permission"))
            }
        }

        let finalScore = null
        if (score !== undefined) {
            finalScore = score
        }

        await pool.query("update homework_submissions set status=$1, comment=$2, score=$3 where id=$4", [status, comment || null, finalScore, submissionId])

        return {
            status: 200,
            message: "Submission checked"
        }
    }
}

const homeworkService = new HomeworkService()
export default homeworkService
