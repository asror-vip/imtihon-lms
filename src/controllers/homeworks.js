import homeworkService from "../services/homeworks.js"

class HomeworkController {
    async getHomeworks(req, res, next) {
        let resData = await homeworkService.getHomeworks(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async createHomework(req, res, next) {
        let resData = await homeworkService.createHomework(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateHomework(req, res, next) {
        let resData = await homeworkService.updateHomework(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteHomework(req, res, next) {
        let resData = await homeworkService.deleteHomework(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async getSubmissions(req, res, next) {
        let resData = await homeworkService.getSubmissions(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async submitHomework(req, res, next) {
        let resData = await homeworkService.submitHomework(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async checkSubmission(req, res, next) {
        let resData = await homeworkService.checkSubmission(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const homeworkController = new HomeworkController()
export default homeworkController
