import pool from "../config/db.js"
import { ConflictError, NotFoundError } from "../utils/error.js"

class CategoryService {
    async getAllCategory() {
        const categories = await pool.query("select * from categories")
        return {
            status: 200,
            data: categories.rows
        }
    }

    async createCategory(req, next) {
        const { name } = req.body

        const existCategory = await pool.query("select * from categories where name=$1", [name])
        if (existCategory.rows.length) {
            return next(new ConflictError(409, "Category already exist"))
        }

        await pool.query("insert into categories(name) values($1)", [name])

        return {
            status: 201,
            message: "Category created"
        }
    }

    async updateCategory(req, next) {
        const { categoryId } = req.params
        const { name } = req.body

        const existCategory = await pool.query("select * from categories where id=$1", [categoryId])
        if (!existCategory.rows.length) {
            return next(new NotFoundError(404, "Category not found"))
        }

        const duplicate = await pool.query("select * from categories where name=$1 and id!=$2", [name, categoryId])
        if (duplicate.rows.length) {
            return next(new ConflictError(409, "Category already exist"))
        }

        await pool.query("update categories set name=$1 where id=$2", [name, categoryId])

        return {
            status: 200,
            message: "Category updated"
        }
    }

    async deleteCategory(req, next) {
        const { categoryId } = req.params

        const existCategory = await pool.query("select * from categories where id=$1", [categoryId])
        if (!existCategory.rows.length) {
            return next(new NotFoundError(404, "Category not found"))
        }

        const existCourse = await pool.query("select * from courses where category_id=$1", [categoryId])
        if (existCourse.rows.length) {
            return next(new ConflictError(409, "Category is used in courses"))
        }

        await pool.query("delete from categories where id=$1", [categoryId])

        return {
            status: 200,
            message: "Category deleted"
        }
    }
}

const categoryService = new CategoryService()
export default categoryService
