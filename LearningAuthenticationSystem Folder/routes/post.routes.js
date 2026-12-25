
const express = require("express");
const jwt = require("jsonwebtoken");
const postController = require("../controllers/post.controller");

const router = express.Router();

router.post("/create-post", postController.createPost);



module.exports = router;
