const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
        unique: true,
        minLength: [3, "min length is 3"],
        maxLength: [30, "max length is 30"]
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "password is required"],
        minLength: [6, "min length is 6"]
    },
    role: {
        type: String,
        enum : ["admin", "user"],
        default: "user"
    },
    isDeleted: {
        type: Boolean,
        select: false,
        default: false
    },
    confirmOTP: {
        type: String,
    }, 
    isConfirmed: {
        type: Boolean,
        default: false
    }
    ,OTPduration: Date  
    ,resetToken : String, 
    resetDuration : Date 
}, {
    versionKey: false,
    timestamps: true
})

const User = mongoose.model("User", userSchema)
module.exports = User