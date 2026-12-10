import pool from "../config/db.js"
import { extname, join } from "path"
import { BadRequestError, ForbiddenError, NotFoundError, UnSupportedMediaTypeError } from "../utils/error.js"

class CourseService {
    async getAllCourse() {
        const courses = await pool.query("select * from courses")
        return {
            status: 200,
            data: courses.rows
        }
    }

    async createCourse(req, next) {
        if (!req.files || !req.files.banner) {
            return next(new BadRequestError(400, "Banner is required"))
        }

        const { banner, intro_video } = req.files
        const { name, description, level, price, category_id } = req.body
        let teacherId = req.user.id

        let allowedBannerType = [".jpeg", ".jpg", ".png", ".svg"]
        let allowedVideoType = [".avi", ".mov", ".mp4"]

        if (!allowedBannerType.includes(extname(banner.name))) {
            return next(new UnSupportedMediaTypeError(415, "Invalid file type"))
        }

        if (intro_video && !allowedVideoType.includes(extname(intro_video.name))) {
            return next(new UnSupportedMediaTypeError(415, "Invalid file type"))
        }

        const existCategory = await pool.query("select * from categories where id=$1", [category_id])
        if (!existCategory.rows.length) {
            return next(new NotFoundError(404, "Category not found with this id"))
        }

        let banner_name = Date.now() + extname(banner.name)
        await banner.mv(join(process.cwd(), "src", "uploads", "images", banner_name))

        let intro_name = null
        if (intro_video) {
            intro_name = Date.now() + extname(intro_video.name)
            await intro_video.mv(join(process.cwd(), "src", "uploads", "videos", intro_name))
        }

        await pool.query("insert into courses(banner, intro_video, teacher_id, name, description, level, price, category_id) values($1,$2,$3,$4,$5,$6,$7,$8)",
            [banner_name, intro_name, teacherId, name, description, level, price, category_id])

        return {
            status: 201,
            message: "Course created"
        }
    }

    async updateCourse(req, next) {
        const { courseId } = req.params

        const existCourse = await pool.query("select * from courses where id=$1", [courseId])
        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "Course not found"))
        }

        if (req.user.role != "admin" && existCourse.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        if (req.body.category_id) {
            const existCategory = await pool.query("select * from categories where id=$1", [req.body.category_id])
            if (!existCategory.rows.length) {
                return next(new NotFoundError(404, "Category not found with this id"))
            }
        }

        if (req.files && req.files.banner) {
            let banner = req.files.banner
            let banner_name = Date.now() + extname(banner.name)
            await banner.mv(join(process.cwd(), "src", "uploads", "images", banner_name))
            req.body.banner = banner_name
        }

        if (req.files && req.files.intro_video) {
            let intro_video = req.files.intro_video
            let intro_name = Date.now() + extname(intro_video.name)
            await intro_video.mv(join(process.cwd(), "src", "uploads", "videos", intro_name))
            req.body.intro_video = intro_name
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update courses set ${res} where id=$1`, [courseId])

        return {
            status: 200,
            message: "Course updated"
        }
    }

    async deleteCourse(req, next) {
        const { courseId } = req.params

        const existCourse = await pool.query("select * from courses where id=$1", [courseId])
        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "Course not found"))
        }

        if (req.user.role != "admin" && existCourse.rows[0].teacher_id != req.user.id) {
            return next(new ForbiddenError(403, "You don't have permission"))
        }

        await pool.query("update assistants set course_id=null where course_id=$1", [courseId])
        await pool.query("delete from lessons where section_id in (select id from sections where course_id=$1)", [courseId])
        await pool.query("delete from sections where course_id=$1", [courseId])
        await pool.query("delete from courses where id=$1", [courseId])

        return {
            status: 200,
            message: "Course deleted"
        }
    }
}

const courseService = new CourseService()
export default courseService
