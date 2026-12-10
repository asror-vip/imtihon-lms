import pool from "../config/db.js"
import { ConflictError, ForbiddenError, NotFoundError } from "../utils/error.js"

class SectionService {
    async getSectionByCourseId(req, next) {
        const { courseId } = req.params
        const teacherId = req.user.id

        const existCourse = await pool.query("select * from courses where id=$1", [courseId])
        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "Course not found with this id"))
        }

        if (req.user.role != "admin" && existCourse.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        const sections = await pool.query("select * from sections where course_id=$1", [courseId])

        return {
            status: 200,
            data: sections.rows
        }
    }

    async createSection(req, next) {
        const { course_id, name } = req.body
        const teacherId = req.user.id

        const existCourse = await pool.query("select * from courses where id=$1", [course_id])
        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "Course not found with this id"))
        }

        if (existCourse.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "You can't add section this course"))
        }

        const existSection = await pool.query("select * from sections where course_id=$1 and name=$2", [course_id, name])
        if (existSection.rows.length) {
            return next(new ConflictError(409, "Section already exist with this name"))
        }

        await pool.query("insert into sections(course_id,name) values($1,$2)", [course_id, name])

        return {
            status: 201,
            message: "Section created"
        }
    }

    async updateSection(req, next) {
        const { sectionId } = req.params
        const { name, course_id } = req.body

        const existSection = await pool.query("select * from sections where id=$1", [sectionId])
        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Section not found"))
        }

        const permission = await pool.query("select c.teacher_id from sections s inner join courses c on c.id=s.course_id where s.id=$1", [sectionId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        const targetCourseId = course_id || existSection.rows[0].course_id
        if (course_id) {
            const existCourse = await pool.query("select * from courses where id=$1", [course_id])
            if (!existCourse.rows.length) {
                return next(new NotFoundError(404, "Course not found with this id"))
            }
        }

        const duplicate = await pool.query("select * from sections where course_id=$1 and name=$2 and id!=$3", [targetCourseId, name, sectionId])
        if (duplicate.rows.length) {
            return next(new ConflictError(409, "Section already exist with this name"))
        }

        await pool.query("update sections set name=$1, course_id=$2 where id=$3", [name, targetCourseId, sectionId])

        return {
            status: 200,
            message: "Section updated"
        }
    }

    async deleteSection(req, next) {
        const { sectionId } = req.params

        const existSection = await pool.query("select * from sections where id=$1", [sectionId])
        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Section not found"))
        }

        const permission = await pool.query("select c.teacher_id from sections s inner join courses c on c.id=s.course_id where s.id=$1", [sectionId])
        if (req.user.role != "admin" && permission.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("delete from lessons where section_id=$1", [sectionId])
        await pool.query("delete from sections where id=$1", [sectionId])

        return {
            status: 200,
            message: "Section deleted"
        }
    }
}

const sectionService = new SectionService()
export default sectionService
