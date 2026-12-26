
const mongoose = require("mongoose");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");


async function registerUser(req, res) {
    const { name, username, email, password, role = "user" } = req.body;

    const IsAlreadyExists = await userModel.findOne({ $or: [{ username }, { email }] });
    if (IsAlreadyExists) {
        return res.status(409).json({ message: "User already exists!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        name: name,
        username: username,
        email: email,
        password: hashedPassword,
        role: role
    });

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET);

    res.cookie("registerationToken", token);

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            name: user.name,
            username: user.username,
            email: user.email,
            password: user.password,
            role: user.role
        }

    })
}

async function loginUser(req, res) {

}


module.exports = { registerUser, loginUser }
