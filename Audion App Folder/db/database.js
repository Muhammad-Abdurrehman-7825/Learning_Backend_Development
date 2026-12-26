
const mongoose = require("mongoose");

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully!");
    } catch (err) {
        console.error("Error connecting to the MongoDB: ", err);
        process.exit(1);
    }

}


module.exports = connectDB;
