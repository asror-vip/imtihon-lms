import { BadRequestError, UnAuthorizationError } from "../utils/error.js"
import JWT from "jsonwebtoken"

export default (req, res, next) => {
    try {
        const { token } = req.headers

        if (!token) {
            return next(new UnAuthorizationError(401, "Unauthorized"))
        }

        const user = JWT.verify(token, process.env.JWT_SECRET)
        req.user = user

        return next()
    } catch (error) {
        if (error.name == "JsonWebTokenError") {
            return next(new BadRequestError(400, error.message))
        }
        if (error.name == "TokenExpiredError") {
            return next(new BadRequestError(400, error.message))
        }
        return next(error)
    }
}
