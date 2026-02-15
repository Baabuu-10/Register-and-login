import dotenv from "dotenv";

dotenv.config();


export const dbURL = process.env.MONGO_URL;
export const port = process.env.PORT;
export const JWTSECRET =  process.env.JWT_SECRET; 