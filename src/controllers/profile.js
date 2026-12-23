import profileService from "../services/profile.js"

class ProfileController {
    async getProfile(req, res, next) {
        let resData = await profileService.getProfile(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateProfile(req, res, next) {
        let resData = await profileService.updateProfile(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const profileController = new ProfileController()
export default profileController
