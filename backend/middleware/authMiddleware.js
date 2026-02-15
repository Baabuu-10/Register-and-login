import jwt from "jsonwebtoken"
import { JWTSECRET } from "../config/config.js"


export const authenticate = (req, res, next) => {
    const token = req.cookies.token;
    console.log("token", token)

    if(!token) res.status(403).send("Access denied please login")

        try {
            const decoded = jwt.verify(token, JWTSECRET)
            console.log(decoded)

            req.user = decoded;

            next()
        } catch (err) {}
}