import { createAdminSchema, updateAdminSchema, createTeacherSchema, updateTeacherSchema, createAssistantSchema, updateAssistantSchema, createCategorySchema, updateCategorySchema, createCourseSchema, updateCourseSchema, createSectionSchema, updateSectionSchema, createLessonSchema, updateLessonSchema, loginSchema } from "../utils/validation.js"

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
    }
}
