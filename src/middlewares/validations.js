import { createAdminSchema, updateAdminSchema, createTeacherSchema, updateTeacherSchema, createAssistantSchema, updateAssistantSchema, createCategorySchema, updateCategorySchema, createCourseSchema, updateCourseSchema, createSectionSchema, updateSectionSchema, createLessonSchema, updateLessonSchema, loginSchema, registerSchema, verifyOtpSchema, resendOtpSchema, forgotPasswordSchema, resetPasswordSchema, refreshTokenSchema, createStudentSchema, updateStudentSchema, updateProfileSchema, createLessonFileSchema, updateLessonFileSchema, createHomeworkSchema, updateHomeworkSchema, submitHomeworkSchema, checkSubmissionSchema, createExamSchema, updateExamSchema, submitExamSchema } from "../utils/validation.js"

export default {
    createAdmin: (req, res, next) => {
        const { error } = createAdminSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateAdmin: (req, res, next) => {
        const { error } = updateAdminSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createTeachers: (req, res, next) => {
        const { error } = createTeacherSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateTeachers: (req, res, next) => {
        const { error } = updateTeacherSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createAssistant: (req, res, next) => {
        const { error } = createAssistantSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateAssistant: (req, res, next) => {
        const { error } = updateAssistantSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createCategory: (req, res, next) => {
        const { error } = createCategorySchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateCategory: (req, res, next) => {
        const { error } = updateCategorySchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createCourse: (req, res, next) => {
        const { error } = createCourseSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateCourse: (req, res, next) => {
        const { error } = updateCourseSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createSection: (req, res, next) => {
        const { error } = createSectionSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateSection: (req, res, next) => {
        const { error } = updateSectionSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createLesson: (req, res, next) => {
        const { error } = createLessonSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateLesson: (req, res, next) => {
        const { error } = updateLessonSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    login: (req, res, next) => {
        const { error } = loginSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    register: (req, res, next) => {
        const { error } = registerSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    verifyOtp: (req, res, next) => {
        const { error } = verifyOtpSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    resendOtp: (req, res, next) => {
        const { error } = resendOtpSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    forgotPassword: (req, res, next) => {
        const { error } = forgotPasswordSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    resetPassword: (req, res, next) => {
        const { error } = resetPasswordSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    refreshToken: (req, res, next) => {
        const { error } = refreshTokenSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createStudent: (req, res, next) => {
        const { error } = createStudentSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateStudent: (req, res, next) => {
        const { error } = updateStudentSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateProfile: (req, res, next) => {
        const { error } = updateProfileSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createLessonFile: (req, res, next) => {
        const { error } = createLessonFileSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateLessonFile: (req, res, next) => {
        const { error } = updateLessonFileSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createHomework: (req, res, next) => {
        const { error } = createHomeworkSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateHomework: (req, res, next) => {
        const { error } = updateHomeworkSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    submitHomework: (req, res, next) => {
        const { error } = submitHomeworkSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    checkSubmission: (req, res, next) => {
        const { error } = checkSubmissionSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createExam: (req, res, next) => {
        const { error } = createExamSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateExam: (req, res, next) => {
        const { error } = updateExamSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    submitExam: (req, res, next) => {
        const { error } = submitExamSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    }
}
