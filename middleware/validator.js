// const catchAsync = require("../utils/catchAsync")

const AppError = require("../utils/AppError")

//ليه هنا مستخدمتش Catchasync
const validator = schema => async (req,res,next) => {
try {
    const check = await  schema.validate(req.body,{abortEarly :false})
    if(check) next()
} catch (error) {
    const err = error.errors.join(", ")
    next(new AppError(400 , err))
}
}

module.exports = validator

 