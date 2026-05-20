const { signup, confirmOTP, login, resetPassword, forgetPassword, getProfile } = require("../controllers/auth.controller")
const authMiddleware = require("../middleware/auth")

const router = require("express").Router()
const validator = require("../middleware/validator")
const resetPass = require("../validations/resetPass")


router.route("/signup").post(signup)
router.route("/login").post(login)
router.route("/confirm-email").post(confirmOTP)
router.route("/forget-password").post(forgetPassword)
router.route("/reset-password/:token").post(validator(resetPass), resetPassword)
router.route("/get-profile").get(authMiddleware, getProfile)


module.exports = router