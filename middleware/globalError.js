const AppError = require("../utils/AppError")

const globalError = (err, req, res, next) => {
    let error = err
    error.statusCode = err.statusCode
    console.log(error.message, error.name)

    // 1. Handle Mongoose CastError (invalid ObjectId)
    if (error.name === "CastError") {
        error = new AppError(400, `${error.value} is not a valid Mongo Id must be 24 char`)
    }

    // 2. Handle duplicate key error
    if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0]
        const value = error.keyValue[field]
        error = new AppError(400, `The field '${field}' its value '${value}' is a duplicate Key`)
    }

    // 3. Handle ValidationError
    if (error.name === "ValidationError") {
        //  for (const field in error.errors) {
        //     const fieldError = error.errors[field]
        //     error = new AppError(400, fieldError.message)            
        //     }

        const errors = Object.values(error.errors).map(err => err.message)
        error = new AppError(400, errors)
    }

    // 4. Handle Token Expired Error
    if (error.name = "TokenExpiredError") new AppError(401, "Token Expired Please Login Again")

        // 5. Handle Invalid Token Error
    if (error.name = "JsonWebTokenError") new AppError(400, "Invalid Token")

    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal Server Error",
        stack: process.env.ENVIRONMENT === "development" ? err.stack : null
    })
}

module.exports = globalError

