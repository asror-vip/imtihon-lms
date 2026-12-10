import Joi from "joi"

export const createAdminSchema = Joi.object({
    fullname: Joi.string().min(3).max(30).required(),
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
    password: Joi.string().min(6).max(20).required()
})

export const updateAdminSchema = Joi.object({
    fullname: Joi.string().min(3).max(30),
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/),
    password: Joi.string().min(6).max(20),
    status: Joi.string().valid("active", "inactive")
})

export const createTeacherSchema = Joi.object({
    fullname: Joi.string().min(3).max(30).required(),
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
    password: Joi.string().min(6).max(20).required(),
    experiences: Joi.number().positive(),
    job: Joi.string().max(50),
    site: Joi.string().uri(),
    description: Joi.string(),
    facebook: Joi.string().uri(),
    telegram: Joi.string().uri(),
    instagram: Joi.string().uri(),
    linkedin: Joi.string().uri(),
    github: Joi.string().uri()
})

export const updateTeacherSchema = Joi.object({
    fullname: Joi.string().min(3).max(30),
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/),
    password: Joi.string().min(6).max(20),
    experiences: Joi.number().positive(),
    job: Joi.string().max(50),
    site: Joi.string().uri(),
    description: Joi.string(),
    facebook: Joi.string().uri(),
    telegram: Joi.string().uri(),
    instagram: Joi.string().uri(),
    linkedin: Joi.string().uri(),
    github: Joi.string().uri(),
    status: Joi.string().valid("active", "inactive")
})

export const createAssistantSchema = Joi.object({
    fullname: Joi.string().min(3).max(30).required(),
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
    password: Joi.string().min(6).max(20).required(),
    course_id: Joi.number()
})

export const updateAssistantSchema = Joi.object({
    fullname: Joi.string().min(3).max(30),
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/),
    password: Joi.string().min(6).max(20),
    course_id: Joi.number(),
    status: Joi.string().valid("active", "inactive")
})

export const createCategorySchema = Joi.object({
    name: Joi.string().min(2).max(30).required()
})

export const updateCategorySchema = Joi.object({
    name: Joi.string().min(2).max(30).required()
})

export const createCourseSchema = Joi.object({
    name: Joi.string().max(30).required(),
    description: Joi.string(),
    level: Joi.string().valid("beginner", "elementary", "intermediate", "advanced").required(),
    price: Joi.number().required(),
    category_id: Joi.number().required()
})

export const updateCourseSchema = Joi.object({
    name: Joi.string().max(30),
    description: Joi.string(),
    level: Joi.string().valid("beginner", "elementary", "intermediate", "advanced"),
    price: Joi.number(),
    category_id: Joi.number(),
    allowed: Joi.boolean()
})

export const createSectionSchema = Joi.object({
    course_id: Joi.number().required(),
    name: Joi.string().max(30).required()
})

export const updateSectionSchema = Joi.object({
    name: Joi.string().max(30).required(),
    course_id: Joi.number()
})

export const createLessonSchema = Joi.object({
    section_id: Joi.number().required(),
    name: Joi.string().max(256).required(),
    description: Joi.string()
})

export const updateLessonSchema = Joi.object({
    name: Joi.string().max(256),
    description: Joi.string()
})

export const loginSchema = Joi.object({
    phone: Joi.string().pattern(/^(\+)?998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
    password: Joi.string().min(6).max(20).required()
})
