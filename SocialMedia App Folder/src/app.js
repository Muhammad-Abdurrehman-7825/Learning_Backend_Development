
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const postModel = require('./models/post.model');

const app = express();
app.use(express.json());


// Create post API
app.post("create-post", async (req, res) => {

    console.log("Request body:", req.body);

});


module.exports = app;
