import mongoose from "mongoose";
import { dbURL } from "./config.js";
import chalk from "chalk";


const connectDB = async () => {
    try {
        await mongoose.connect(dbURL)
        console.log(chalk.bold.green(`Database connected ${dbURL}`))
    } catch (err) {
        console.log(chalk.bold.red(`Connected database ${err}`))
        process.exit(1)
    }
}

export default connectDB