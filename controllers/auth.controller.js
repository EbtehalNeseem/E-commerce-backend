const bcrypt = require("bcrypt")
const crypto = require("crypto")
const jwt = require("jsonwebtoken")
const { customAlphabet } = require("nanoid")
const { promisify } = require("util")
const User = require("../models/user.model")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")
const sendEmail = require("../utils/sendEmail")

const jwtSign = promisify(jwt.sign)

exports.signup = catchAsync(async (req, res, next) => {
    const { email, password } = req.body
    const findUser = await User.findOne({ email })
    if (findUser) return next(new AppError(400, "this email is already used"))
    const hashPassword = await bcrypt.hash(password, +process.env.SALT_ROUNDS)
    const OTP = customAlphabet("0123456789", 6)()
    sendEmail(email, "Confirm Email", "", `<h1>your OTP is ${OTP}</h1>`)
    const hashOTP = await bcrypt.hash(OTP, +process.env.SALT_ROUNDS)
    const duration = Date.now() + 10 * 60 * 1000
    const addedUser = await User.create({ ...req.body, OTPduration: duration, password: hashPassword, confirmOTP: hashOTP })
    res.status(200).json({
        success: true,
        message: "User Signed Up succesfully ",
        data: addedUser
    })
})

exports.confirmOTP = catchAsync(async (req, res, next) => {
    const { email, confirmOTP } = req.body
    const findUser = await User.findOne({ email })
    if (!findUser) return next(new AppError(400, "this email is not found"))
    if (findUser.isConfirmed) return next(new AppError(400, "this email is already confirmed"))
    const checkOTP = await bcrypt.compare(confirmOTP, findUser.confirmOTP)
    if (!confirmOTP || !checkOTP || findUser.OTPduration < Date.now() ) next(new AppError(400, "Invalid or Expired OTP"))
    findUser.isConfirmed = true
    findUser.confirmOTP = null
    findUser.OTPduration = null
    findUser.updatedAt = Date.now()
    await findUser.save()
    res.status(200).json({
        success: true,
        message: "Email is confirmed"
    })
})

exports.login = catchAsync(async(req, res, next) => {
    const {email , password} = req.body
    const findUser = await User.findOne({ email })
    if (!findUser) return next(new AppError(400, "Invalid Credential"))
    if (!findUser.isConfirmed) return next(new AppError(400, "confirm this email first "))
    const checkPass = await bcrypt.compare(password, findUser.password)
    if (!checkPass) return next(new AppError(400, "Invalid Credential"))
    const token = await jwtSign({id:findUser._id , role:findUser.role} , process.env.SECRET_KEY , {expiresIn: "7d"})
const newToken = `Bearer ${token}`
    res.status(200).json({
        success: true,
        message: "Login successfully",
        token : newToken
    })
})

exports.forgetPassword = catchAsync(async(req, res, next) => { 
const { email} = req.body
    const findUser = await User.findOne({ email })
    if (!findUser) return next(new AppError(400, "this user is not found"))
    const resetToken = await crypto.randomBytes(32).toString("hex")
    findUser.resetToken = resetToken
    findUser.resetDuration = Date.now() + 10*60*1000
    await findUser.save()
    const link = `http://localhost:8000/auth/reset-password/${resetToken}`
    await sendEmail(email , "Reset Link" , "" , `<h3>${link}</h3>`)
    res.status(200).json({
        success: true,
        message: "Reset Link sent"
    })

})

exports.resetPassword = catchAsync(async(req, res, next) => { 
    const {token} = req.params
    const {password} = req.body
    const findUser = await User.findOne({ resetToken: token , resetDuration :{$gt: Date.now()} })
    if (!findUser) return next(new AppError(400, "Reset Token is invalid or Expired "))
         const hashPassword = await bcrypt.hash(password, +process.env.SALT_ROUNDS)
        findUser.password = hashPassword
findUser.resetToken = null
    findUser.resetDuration = null
        await findUser.save()
        res.status(200).json({
        success: true,
        message: "Password Reset successfully"
    })
})

exports.getProfile = catchAsync(async (req , res , next) =>{
    const user = await User.findById(req.user._id).select("-_id name email role ")
    res.status(200).json({
        success: true,
        data: user
    })
})
