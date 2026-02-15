import { JWTSECRET } from "../config/config.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken"


export const registerUser = async (req, res) => {
    try {
       
        const { username, email, password } = req.body;

        const isUserExsists = await User.findOne({
            $or :[
                {email: email.toLowerCase()},
                {username: username.toLowerCase()}
            ]
        })

        if(isUserExsists) {
            return res.status(400).send("email or username already exsists")
        }

        const userInfo = new User({
            username,
            email,
            password
        })

        await userInfo.save()

        userInfo.password = undefined;

        return res.status(201).send(userInfo)

    } catch (err) {
        console.log("error at registerUser" + err.message)
        res.send("somthing went wrong" + err.message)
       
    }
}



export const loginUser = async (req, res) => {
    try{
        const {email, password} = req.body;

        const isUserExsists = await User.findOne({email: email.toLowerCase()}).select("+password");

        if(!isUserExsists) {
            return res.status(400).send("Invalid Email please provide a valid email")
        }

        // password checking
        const isPasswordCorrect = await isUserExsists.comparePassword(password)

        if(!isPasswordCorrect) {
            return res.status(400).send("Incorrect password")
        }


        //  token generation



        const expiresIn =  7 * 24 * 60 * 60; // 7 Days

        const token = jwt.sign({_id: isUserExsists._id}, JWTSECRET, {expiresIn})

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            maxAge: expiresIn * 1000
        })

        isUserExsists.password = undefined;

        res.status(200).send({...isUserExsists.toJSON(), expiresIn})
    } catch (err) {
        console.log("error at loginUser" + err.message)
        res.send("somthing went wrong" + err.message)
    }
}