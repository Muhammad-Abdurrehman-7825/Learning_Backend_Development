
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const postModel = require('./models/post.model');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

const uploadFile = require("./services/storage.service");




// Create post API
app.post("/create-post", upload.single("image"), async (req, res) => {

    // console.log("Request body:", req.body);
    // console.log("Request file:", req.file);

    const result = await uploadFile(req.file.buffer);
    // console.log(result);

    const newPost = await postModel.create({
        image: result.url,
        caption: req.body.caption,
        createdAt: new Date(),
        updatedAt: new Date()
    });

    res.status(201).json({
        message: "Post created successfully",
        newPost: newPost
    });

});


// Get all posts API
app.get("/posts", async (req, res) => {
    const posts = await postModel.find();

    res.status(200).json({
        message: "Posts fetched successfully",
        posts: posts
    });

});


module.exports = app;
