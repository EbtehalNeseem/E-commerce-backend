const express = require("express")
const cors = require("cors")
const morgan = require("morgan")
const path = require("path")
require("dotenv").config() //to use .env 
const productRouter = require("./routes/product.routes.js")
const userRouter = require("./routes/user.routes.js")
const authRouter = require("./routes/auth.routes.js")
const globalError = require("./middleware/globalError.js")
const app = express()
const expressLimit = require("express-rate-limit")
const limiter = expressLimit.rateLimit({
    windowMs : 10*60*60,
    limit: 100
})

app.use(limiter)
app.use(morgan("dev"))
app.use(express.json())
app.use(express.static("assets"))
app.use(cors()) //to be able to access from diffrenet ports 

app.use((req, res, next)=>{
    next() //used to stop looping and used in authentication 
})

app.get("/",(req , res)=> {
    res.status(200).json({
        success: true,
        message: "Welcome To server"
    })
})

app.use ("/auth" , authRouter)
app.use ("/products" , productRouter)
app.use ("/users" ,  userRouter)

app.use((req , res)=>{
    res.status(404).sendFile(path.join(__dirname , "views" , "error.html"))
})

app.use(globalError)

module.exports = app