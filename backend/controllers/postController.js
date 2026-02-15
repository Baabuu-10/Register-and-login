import Post from "../models/Post.js";

export const createPost = (req, res) => {
    try {

    } catch (err) {
        console.log("error creating post", err)
        res.status(400).send(err.mesage)
    }
}