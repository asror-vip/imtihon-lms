import studentService from "../services/students.js"

class StudentController {
    async getAllStudents(req, res, next) {
        let resData = await studentService.getAllStudents(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async getStudentById(req, res, next) {
        let resData = await studentService.getStudentById(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async createStudent(req, res, next) {
        let resData = await studentService.createStudent(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateStudent(req, res, next) {
        let resData = await studentService.updateStudent(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteStudent(req, res, next) {
        let resData = await studentService.deleteStudent(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const studentController = new StudentController()
export default studentController
