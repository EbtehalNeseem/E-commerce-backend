const mongoose = require("mongoose")
const chalk = require("chalk")
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.DATABASE_URL)
        console.log(chalk.bgYellow(`✅ MongoDB Connected: ${connect.connection.host}`));
        console.log(chalk.bgBlue(`📊 Database Name: ${connect.connection.name}`));
    } catch (error) {
        console.error(`❌ Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
}

module.exports = connectDB