const yup = require("yup")

const resetPass = yup.object({
    password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),

})

module.exports = resetPass