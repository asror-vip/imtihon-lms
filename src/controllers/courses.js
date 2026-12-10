import courseService from "../services/courses.js"

class CourseController {
    async getAllCourse(req, res, next) {
        let resData = await courseService.getAllCourse(next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async createCourse(req, res, next) {
        let resData = await courseService.createCourse(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateCourse(req, res, next) {
        let resData = await courseService.updateCourse(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteCourse(req, res, next) {
        let resData = await courseService.deleteCourse(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const courseController = new CourseController()
export default courseController
