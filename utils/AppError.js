class AppError extends Error {
    constructor(status, message, errors = null) {
        super(message)
        this.statusCode = status
        this.isOperational = true //it means that the recieved errors are not bugs 
        this.errors = errors
    }
}

module.exports = AppError
