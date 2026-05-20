const User = require("../models/user.model");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

const restrictedTo = (authRoles) => catchAsync(async(req , res , next ) => {
    const {email} = req.body
    const user = await User.findOne({email})
    if(!user) next (new AppError(404 , "No user Found "))
      const {role} = user
     if (authRoles.includes(role)){
        next()
     }else {
        next (new AppError(403 , "this route is Protected "))
     }
})

module.exports = restrictedTo