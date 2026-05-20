const app = require("./app.js")
app.set("query parser", "extended")

const port = process.env.PORT
const chalk = require("chalk")
const connectDB = require("./config/connectDB.js")

connectDB()

app.listen(port , ()=> {
    console.log(chalk.bgGreen(`server is running on port ${port}`))
})