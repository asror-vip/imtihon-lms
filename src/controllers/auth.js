import authService from "../services/auth.js"

class AuthController {
    async login(req, res, next) {
        let resData = await authService.login(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async register(req, res, next) {
        let resData = await authService.register(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async verifyOtp(req, res, next) {
        let resData = await authService.verifyOtp(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async resendOtp(req, res, next) {
        let resData = await authService.resendOtp(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async forgotPassword(req, res, next) {
        let resData = await authService.forgotPassword(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async resetPassword(req, res, next) {
        let resData = await authService.resetPassword(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async refreshToken(req, res, next) {
        let resData = await authService.refreshToken(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const authController = new AuthController()
export default authController
