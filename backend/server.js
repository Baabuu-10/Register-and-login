import express from "express";
import { port } from "./config/config.js";
import connectDB from "./config/db.js";
import chalk from "chalk";

import userRouter from "./routes/user.js";
import cookieParser from "cookie-parser";
import postRouter from "./routes/post.js";


const app = express();




// parse json
app.use(express.json());
app.use(cookieParser())


//Routes
app.use("/api/user", userRouter)
app.use("/api/post", postRouter)

// Connect Database

connectDB()
app.listen(port, () => {
    console.log(chalk.bold.green(`Server is listening on port ${port}`));
});