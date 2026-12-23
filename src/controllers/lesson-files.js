import lessonFileService from "../services/lesson-files.js"

class LessonFileController {
    async getLessonFiles(req, res, next) {
        let resData = await lessonFileService.getLessonFiles(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async createLessonFile(req, res, next) {
        let resData = await lessonFileService.createLessonFile(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateLessonFile(req, res, next) {
        let resData = await lessonFileService.updateLessonFile(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteLessonFile(req, res, next) {
        let resData = await lessonFileService.deleteLessonFile(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const lessonFileController = new LessonFileController()
export default lessonFileController
