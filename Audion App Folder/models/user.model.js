
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String },
    username: { type: String, unique: true, require: true },
    email: { type: String, require: [true, "Email is required!"], unique: true, lowercase: true, trim: true, },
    password: { type: String },
    role: { type: String, enum: ["user", "artist"], default: "user" }
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;

