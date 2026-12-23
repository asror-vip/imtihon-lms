import pool from "../config/db.js"
import { ForbiddenError, NotFoundError } from "../utils/error.js"

class ExamService {
    async getExams(req, next) {
        const { lessonId } = req.params

        const existLesson = await pool.query("select * from lessons where id=$1", [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        let exams
        if (req.user.role == "student") {
            exams = await pool.query("select id, lesson_id, question, option_a, option_b, option_c, option_d, created_at from exams where lesson_id=$1", [lessonId])
        } else {
            exams = await pool.query("select * from exams where lesson_id=$1", [lessonId])
        }

        return {
            status: 200,
            data: exams.rows
        }
    }

    async createExam(req, next) {
        const { lesson_id, question, option_a, option_b, option_c, option_d, correct_answer } = req.body

        const existLesson = await pool.query("select * from lessons where id=$1", [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        const permission = await pool.query("select c.teacher_id from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where l.id=$1", [lesson_id])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("insert into exams(lesson_id,question,option_a,option_b,option_c,option_d,correct_answer) values($1,$2,$3,$4,$5,$6,$7)",
            [lesson_id, question, option_a, option_b, option_c, option_d, correct_answer])

        return {
            status: 201,
            message: "Exam created"
        }
    }

    async updateExam(req, next) {
        const { examId } = req.params

        const existExam = await pool.query("select * from exams where id=$1", [examId])
        if (!existExam.rows.length) {
            return next(new NotFoundError(404, "Exam not found"))
        }

        const permission = await pool.query("select c.teacher_id from exams e inner join lessons l on l.id=e.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where e.id=$1", [examId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update exams set ${res} where id=$1`, [examId])

        return {
            status: 200,
            message: "Exam updated"
        }
    }

    async deleteExam(req, next) {
        const { examId } = req.params

        const existExam = await pool.query("select * from exams where id=$1", [examId])
        if (!existExam.rows.length) {
            return next(new NotFoundError(404, "Exam not found"))
        }

        const permission = await pool.query("select c.teacher_id from exams e inner join lessons l on l.id=e.lesson_id inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where e.id=$1", [examId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("delete from exams where id=$1", [examId])

        return {
            status: 200,
            message: "Exam deleted"
        }
    }

    async submitExam(req, next) {
        const { lessonId } = req.params
        const { answers } = req.body

        const exams = await pool.query("select id, correct_answer from exams where lesson_id=$1", [lessonId])
        if (!exams.rows.length) {
            return next(new NotFoundError(404, "Exam not found for this lesson"))
        }

        let correct = 0
        for (let i = 0; i < exams.rows.length; i++) {
            const exam = exams.rows[i]
            for (let j = 0; j < answers.length; j++) {
                if (answers[j].exam_id == exam.id && answers[j].answer == exam.correct_answer) {
                    correct++
                    break
                }
            }
        }

        const total = exams.rows.length
        const score = Number(((correct / total) * 100).toFixed(2))

        await pool.query("insert into exam_results(lesson_id,student_id,total,correct,score) values($1,$2,$3,$4,$5)", [lessonId, req.user.id, total, correct, score])

        return {
            status: 201,
            message: "Exam submitted",
            data: {
                total: total,
                correct: correct,
                score: score
            }
        }
    }

    async getResults(req, next) {
        const { lessonId } = req.params

        const existLesson = await pool.query("select * from lessons where id=$1", [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Lesson not found"))
        }

        let results
        if (req.user.role == "student") {
            results = await pool.query("select * from exam_results where lesson_id=$1 and student_id=$2 order by created_at desc", [lessonId, req.user.id])
        } else {
            const permission = await pool.query("select c.teacher_id, s.course_id from lessons l inner join sections s on s.id=l.section_id inner join courses c on c.id=s.course_id where l.id=$1", [lessonId])
            if (req.user.role == "teacher" && permission.rows[0].teacher_id != req.user.id) {
                return next(new ForbiddenError(403, "You don't have permission"))
            }
            if (req.user.role == "assistant") {
                const assistant = await pool.query("select course_id from assistants where id=$1", [req.user.id])
                if (!assistant.rows.length || assistant.rows[0].course_id != permission.rows[0].course_id) {
                    return next(new ForbiddenError(403, "You don't have permission"))
                }
            }
            results = await pool.query("select er.*, st.fullname, st.phone from exam_results er inner join students st on st.id=er.student_id where er.lesson_id=$1 order by er.created_at desc", [lessonId])
        }

        return {
            status: 200,
            data: results.rows
        }
    }
}

const examService = new ExamService()
export default examService
