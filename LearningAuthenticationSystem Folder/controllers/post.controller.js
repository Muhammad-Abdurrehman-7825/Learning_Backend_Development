
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");


async function createPost(req, res) {
    const token = req.cookies.RegisterationToken;
    // console.log("This is a registration token: ", token);

    if (!token) {
        return res.status(401).json({ message: "You are not authorized!" });
    } else {
        try {
            const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
            // console.log("This is the decoded token: ", decodedToken);

            const user = await userModel.findOne({ _id: decodedToken.id });
            // console.log("This user is trying to create a post: ", user);

            console.log("Token verified successfully!");
        } catch (err) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }
        res.send({ message: "Post created successfully!" });
    }
}


module.exports = { createPost };
