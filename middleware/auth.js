const User = require("../models/user.model");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken")
const authMiddleware = catchAsync(async(req , res , next ) => {
    if (req.headers.authorization){
        const token = req.headers.authorization
        const {id} = await jwt.verify(token , process.env.SECRET_KEY)
        req.user = await User.findById(id)
        next()
    } else {
       return  next(new AppError (400 , " Please Login First"))
    }
})

module.exports = authMiddleware